import smtplib
from unittest.mock import MagicMock, patch

import pytest
from mongomock import MongoClient

from services import admin_email as alerts
from tests.test_customer_profile import run, sign_in
from tests.test_guest_repairs import payload


@pytest.fixture(autouse=True)
def smtp(monkeypatch):
    mock = MagicMock()
    monkeypatch.setattr(smtplib, 'SMTP_SSL', mock)
    return mock


def test_intake_and_replay(smtp):
    async def scenario(auth, db, browser, clock):
        with patch.object(alerts, 'enabled', return_value=True):
            for path, body in [
                ('/api/guest-repairs', payload()),
                ('/api/repairs', dict(idempotency_key='test-retry', charger_info={'brand': 'Test'},
                                      problem_description='Not charging')),
            ]:
                if path == '/api/repairs':
                    await sign_in(auth, db, browser)
                first = await browser.post(path, json=body)
                assert first.status_code == 200, first.text
                assert 'admin_email' not in first.text
                record = await db.repair_requests.find_one({'id': first.json()['id']})
                assert record['admin_email']['state'] == 'pending'
                alerts.message_for(record, {})
                await db.repair_requests.update_one({'id': record['id']}, {'$set': {'admin_email.state': 'sent'}})
                replay = await browser.post(path, json=body)
                assert replay.json()['id'] == record['id'] and 'admin_email' not in replay.text
            assert await db.repair_requests.count_documents({'admin_email.state': 'sent'}) == 2
            for url in ['/api/repairs', '/api/repairs/' + record['id']]:
                response = await browser.get(url)
                assert response.status_code == 200 and 'admin_email' not in response.text
            smtp.assert_not_called()
    run(scenario)


@pytest.fixture
def db(monkeypatch):
    monkeypatch.setenv('APP_ENV', 'production')
    monkeypatch.setenv('ADMIN_REPAIR_EMAIL_ENABLED', 'true')
    database = MongoClient().isolated
    record = dict(id='rep_abcdef123456', repair_request_number='REP-10001',
                  created_at='2026-12-01T00:00:00+00:00', user_id='test',
                  guest_contact=dict(name='<script>', phone='+919000000001', email='test@example.invalid'),
                  problem_description='Fault\r\nBcc: other@example.invalid')
    alerts.queue_alert(record)
    database.repair_requests.insert_one(record)
    return database


def test_fixed_recipient_and_claim(db, smtp):
    client = smtp.return_value
    client.send_message.side_effect = lambda *a, **kw: not alerts.process_one(db, 'dummy')
    client.close.side_effect = OSError()
    assert alerts.process_one(db, 'dummy')
    assert not alerts.process_one(db, 'dummy')
    assert db.repair_requests.find_one()['admin_email']['state'] == 'sent'
    client.login.assert_called_once_with(alerts.INBOX, 'dummy')
    msg = client.send_message.call_args.args[0]
    client.send_message.assert_called_once_with(msg, from_addr=alerts.INBOX, to_addrs=[alerts.INBOX])
    assert msg['To'] == msg['From'] == 'rushx779@gmail.com'
    assert not msg['Bcc'] and not msg['Cc']
    html = msg.get_body(('html',)).get_content()
    assert '&lt;script&gt;' in html and '05:30 IST' in html and 'wa.me/919000000001' in html


def test_account_contact(db, smtp):
    db.repair_requests.update_one({}, {'$unset': {'guest_contact': ''}})
    db.users.insert_one(dict(user_id='test', name='Test owner', phone='invalid'))
    alerts.process_one(db, 'dummy')
    text = smtp.return_value.send_message.call_args.args[0].get_body(('plain',)).get_content()
    assert 'Test owner' in text and 'wa.me' not in text and 'tel:' not in text


@pytest.mark.parametrize('error,state,count', [
    (smtplib.SMTPDataError(451, b'busy'), 'failed', 4),
    (smtplib.SMTPDataError(550, b'rejected'), 'failed', 1),
    (smtplib.SMTPServerDisconnected(), 'uncertain', 1),
])
def test_delivery_errors(db, smtp, error, state, count):
    smtp.return_value.send_message.side_effect = error
    for _ in range(count):
        db.repair_requests.update_one({}, {'$set': {'admin_email.due': 0}})
        assert alerts.process_one(db, 'dummy')
        assert not alerts.process_one(db, 'dummy')
    assert db.repair_requests.find_one()['admin_email']['state'] == state


def test_guards_and_expired_claim(db, smtp, monkeypatch):
    assert not alerts.process_one(db, '')
    db.repair_requests.update_one({}, {'$set': {'admin_email.state': 'sending', 'admin_email.due': 0}})
    assert not alerts.process_one(db, 'dummy')
    assert db.repair_requests.find_one()['admin_email']['state'] == 'uncertain'
    for env, flag in [('staging', 'true'), ('production', '')]:
        monkeypatch.setenv('APP_ENV', env)
        monkeypatch.setenv('ADMIN_REPAIR_EMAIL_ENABLED', flag)
        record = {}
        alerts.queue_alert(record)
        assert not record and not alerts.process_one(db, 'dummy')
    smtp.assert_not_called()
