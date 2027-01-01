"""Private repair alert outbox. Only the standalone worker connects to Gmail."""
import logging
import os
import re
import smtplib
import ssl
import time
from contextlib import suppress
from datetime import datetime, timedelta, timezone
from email.message import EmailMessage
from html import escape
from uuid import uuid4

from pymongo import MongoClient, ReturnDocument

from pymongo.errors import PyMongoError

INBOX = 'rushx779@gmail.com'
BACKOFF = (60, 300, 1800)
LOG = logging.getLogger(__name__)


def enabled():
    return (os.getenv('APP_ENV') == 'production'
            and os.getenv('ADMIN_REPAIR_EMAIL_ENABLED') == 'true')


def queue_alert(record):
    # Part of the original insert. Replays return the existing repair unchanged.
    if enabled():
        record['admin_email'] = {'state': 'pending', 'due': time.time(), 'attempts': 0}


def clean(value, limit=150):
    return ' '.join(str(value or '').split())[:limit] or 'Not provided'


def message_for(repair, contact):
    number, rid = repair['repair_request_number'], repair['id']
    if not re.fullmatch(r'REP-[0-9]+', number) or not re.fullmatch(r'rep_[a-f0-9]{12}', rid):
        raise ValueError('Unexpected repair identifier')
    url = f'https://evchargerrepair.in/repairs/{rid}'
    created = datetime.fromisoformat(repair['created_at']).astimezone(timezone(timedelta(hours=5, minutes=30)))
    info = repair.get('charger_info') or {}
    phone = contact.get('phone') or ''
    valid = bool(re.fullmatch(r'\+[1-9][0-9]{7,14}', phone))
    rows = {
        'Request': number,
        'Received': created.strftime('%d %b %Y, %H:%M IST'),
        'Submitted by': 'Guest' if 'guest_contact' in repair else 'Signed-in customer',
        'Name': clean(contact.get('name')),
        'Phone': phone if valid else 'Not available',
        'Charger': clean(' '.join(dict.fromkeys(str(info[k]) for k in ('brand', 'model') if info.get(k)))),
        'Reported issue': clean(repair.get('problem_description'), 500),
    }
    msg = EmailMessage()
    msg['From'] = msg['To'] = INBOX
    msg['Subject'] = f'RushX | New repair enquiry | {number}'
    msg['Message-ID'] = f'<new-{rid}@evchargerrepair.in>'
    actions = {'View repair (sign-in required)': url}
    if valid:
        actions.update({'Call customer': 'tel:' + phone, 'Open WhatsApp': 'https://wa.me/' + phone[1:]})
    msg.set_content('\n'.join(f'{k}: {v}' for k, v in {**rows, **actions}.items()))
    details = ''.join(f'<p><strong>{k}</strong><br>{escape(v)}</p>' for k, v in rows.items())
    links = ''.join(f'<p><a href="{href}">{label}</a></p>' for label, href in actions.items())
    msg.add_alternative('<div style="font:16px sans-serif;overflow-wrap:anywhere">'
                        f'<h2>New repair enquiry</h2>{details}{links}</div>', subtype='html')
    return msg


def deliver(msg, password):
    client = smtplib.SMTP_SSL('smtp.gmail.com', 465, timeout=20, context=ssl.create_default_context())
    try:
        client.login(INBOX, password)
        try:
            client.send_message(msg, from_addr=INBOX, to_addrs=[INBOX])
        except smtplib.SMTPRecipientsRefused as exc:
            return 'retry' if exc.recipients[INBOX][0] // 100 == 4 else 'failed'
        except smtplib.SMTPResponseException as exc:
            return 'retry' if exc.smtp_code // 100 == 4 else 'failed'
        except OSError:
            # Gmail may have accepted DATA before the socket disconnected.
            return 'uncertain'
        return 'sent'
    finally:
        with suppress(OSError):
            client.close()


def process_one(db, password):
    if not enabled() or not password:
        return False
    jobs = db.repair_requests
    now = time.time()
    # Never resend an abandoned claim automatically: delivery may have succeeded.
    jobs.update_many({'admin_email.state': 'sending', 'admin_email.due': {'$lte': now}},
                     {'$set': {'admin_email.state': 'uncertain'}})
    claim = uuid4().hex
    record = jobs.find_one_and_update(
        {'admin_email.state': 'pending', 'admin_email.due': {'$lte': now}},
        {'$set': {'admin_email.state': 'sending', 'admin_email.claim': claim,
                  'admin_email.due': now + 300}, '$inc': {'admin_email.attempts': 1}},
        sort=[('admin_email.due', 1)], return_document=ReturnDocument.AFTER)
    if record is None:
        return False
    attempts = record['admin_email']['attempts']
    try:
        contact = record.get('guest_contact')
        if contact is None:
            contact = db.users.find_one({'user_id': record['user_id']}, {'name': 1, 'phone': 1}) or {}
        msg = message_for(record, contact)
        state = deliver(msg, password)
    except smtplib.SMTPAuthenticationError:
        LOG.error('Gmail authentication failed; check worker credentials')
        state = 'retry'
    except (OSError, PyMongoError):
        state = 'retry'
    except (ValueError, KeyError, TypeError):
        state = 'failed'
    result = {'state': state, 'attempts': attempts, 'updated': time.time()}
    if state == 'retry':
        result['state'] = 'failed'
        if attempts <= len(BACKOFF):
            result.update(state='pending', due=time.time() + BACKOFF[attempts - 1])
    jobs.update_one({'_id': record['_id'], 'admin_email.claim': claim},
                    {'$set': {'admin_email': result}})
    if result['state'] != 'sent':
        LOG.warning('Admin repair alert state=%s attempt=%s', result['state'], attempts)
    return True


def main():
    password = os.getenv('RUSHX_GMAIL_APP_PASSWORD', '').replace(' ', '')
    if not enabled() or not password:
        raise SystemExit('Production admin alerts disabled or missing worker credential')
    with MongoClient(os.environ['MONGO_URL']) as client:
        db = client[os.environ['DB_NAME']]
        db.repair_requests.create_index([('admin_email.state', 1), ('admin_email.due', 1)],
                                        name='admin_email_due', sparse=True)
        while True:
            try:
                busy = process_one(db, password)
            except Exception:
                LOG.error('Admin email worker error; check queue health')
                busy = False
            time.sleep(1 if busy else 15)


if __name__ == '__main__':
    main()
