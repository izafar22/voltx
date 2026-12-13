"""Guest intake and ownership boundaries on disposable isolated databases."""
import asyncio
import pytest
from unittest.mock import patch
from types import SimpleNamespace
from fastapi import HTTPException
from pymongo.errors import DuplicateKeyError
from datetime import timedelta
from uuid import uuid4

from tests.test_customer_profile import run, sign_in


def payload(**changes):
    return dict(submission_key=str(uuid4()), name='Synthetic Customer', phone='+919876543210',
                brand_model='',
                problem_description='Synthetic charger not powering on', contact_permission=True, **changes)


def test_guest_create_retry_admin_and_claim_boundaries():
    async def scenario(auth, db, browser, clock):
        body = payload()
        response = await browser.post('/api/guest-repairs', json=body)
        assert response.status_code == 200, response.text
        assert response.headers['cache-control'] == 'no-store'
        receipt = response.json()
        assert set(receipt) == {'id', 'repair_request_number', 'claim_token', 'claim_expires_at'}
        assert (await browser.post('/api/guest-repairs', json=body)).json() == receipt
        assert await db.repair_requests.count_documents({}) == 1
        assert await db.users.count_documents({}) == 0
        record = await db.repair_requests.find_one({'id': receipt['id']})
        assert record['status'] == 'REQUESTED' and record['whatsapp_outbox'] == []
        assert 'city' not in record['guest_contact'] and record['reported_category'] is None
        assert not record.get('whatsapp_consent') and not record.get('claim_token')
        assert (await browser.post('/api/guest-repairs', json={**body, 'name': 'Changed'})).status_code == 409
        claim = {'id': receipt['id'], 'token': receipt['claim_token']}
        assert (await browser.post('/api/guest-repairs/claim', json=claim)).status_code == 401
        await sign_in(auth, db, browser, uid='wrong', phone='+919876543211')
        assert (await browser.post('/api/guest-repairs/claim', json=claim)).status_code == 403
        assert (await browser.get('/api/repairs/' + receipt['id'])).status_code == 403
        await sign_in(auth, db, browser, uid='google-only', phone=None)
        assert (await browser.post('/api/guest-repairs/claim', json=claim)).status_code == 403
        await sign_in(auth, db, browser, uid='right')
        await db.users.update_one({'user_id': 'right'}, {'$unset': {'phone_verified_at': ''}})
        assert (await browser.post('/api/guest-repairs/claim', json=claim)).status_code == 403
        await db.users.update_one({'user_id': 'right'}, {'$set': {'phone_verified_at': clock[0].isoformat()}})
        assert (await browser.post('/api/guest-repairs/claim', json={**claim, 'token': '0' * 64})).status_code == 403
        assert (await browser.post('/api/guest-repairs/claim', json=claim)).status_code == 200
        assert (await browser.post('/api/guest-repairs/claim', json=claim)).status_code == 200
        own = (await browser.get('/api/repairs/' + receipt['id'])).json()
        assert own['user_id'] == 'right' and 'guest_contact' not in own
        assert receipt['claim_token'] not in str(own)
        await sign_in(auth, db, browser, uid='admin', phone='+919876543212', role='admin')
        admin = (await browser.get('/api/repairs/' + receipt['id'])).json()
        assert admin['guest_contact']['phone'] == body['phone']
        assert receipt['claim_token'] not in str(admin)
    run(scenario)


def test_guest_validation_origin_expiry_and_throttling():
    async def scenario(auth, db, browser, clock):
        for changes in ({'contact_permission': False}, {'phone': 'bad'}, {'name': ' '},
                        {'city': 'Unsupported'}, {'vehicle': 'invalid'}, {'problem_description': 'short'},
                        {'submission_key': 'x' * 36}, {'whatsapp_opt_in': True}, {'user_id': 'victim'}):
            assert (await browser.post('/api/guest-repairs', json={**payload(), **changes})).status_code == 422
        assert (await browser.post('/api/guest-repairs', json=payload(), headers={'Origin': 'https://evil.example'})).status_code == 403
        assert (await browser.post('/api/guest-repairs', json={**payload(), 'website': 'bot'})).status_code == 400
        receipt = (await browser.post('/api/guest-repairs', json=payload())).json()
        await sign_in(auth, db, browser)
        await db.auth_limits.update_one({'_id': 'guest-claim:' + receipt['id']}, {'$set': {'expires_at': clock[0] - timedelta(seconds=1)}})
        assert (await browser.post('/api/guest-repairs/claim', json={'id': receipt['id'], 'token': receipt['claim_token']})).status_code == 403
        for _ in range(4):
            assert (await browser.post('/api/guest-repairs', json=payload())).status_code == 200
        limited = await browser.post('/api/guest-repairs', json=payload())
        assert limited.status_code == 429 and limited.headers.get('retry-after')
    run(scenario)


@pytest.mark.parametrize("real", [False, True], ids=["mock", "real_mongo"])
@pytest.mark.parametrize("attempt", range(5))
def test_guest_concurrent_retries_and_single_owner(real, attempt):
    async def scenario(auth, db, browser, clock):
        body = payload()
        responses = await asyncio.gather(*[browser.post('/api/guest-repairs', json=body) for _ in range(3)])
        assert all(r.status_code == 200 for r in responses), [(r.status_code, r.text) for r in responses]
        assert len({r.json()['id'] for r in responses}) == 1
        assert await db.repair_requests.count_documents({}) == 1
        receipt = responses[0].json()
        await sign_in(auth, db, browser)
        claim = {'id': receipt['id'], 'token': receipt['claim_token']}
        responses = await asyncio.gather(*[browser.post('/api/guest-repairs/claim', json=claim) for _ in range(3)])
        assert all(r.status_code == 200 for r in responses), [(r.status_code, r.text) for r in responses]
        assert (await db.repair_requests.find_one({'id': receipt['id']}))['revision'] == 1
        # A later holder of the same number cannot steal a linked enquiry.
        await db.users.update_one({'user_id': 'customer'}, {'$unset': {'phone': '', 'phone_verified_at': ''}})
        await sign_in(auth, db, browser, uid='later-holder')
        assert (await browser.post('/api/guest-repairs/claim', json=claim)).status_code == 409
    run(scenario, real=real)


def test_guest_ip_quota_is_persistent_and_blocks_new_submissions():
    async def scenario(auth, db, browser, clock):
        body = payload()
        assert (await browser.post('/api/guest-repairs', json=body)).status_code == 200
        for _ in range(19):
            assert (await browser.post('/api/guest-repairs', json=body)).status_code == 200
        assert (await browser.post('/api/guest-repairs', json=payload())).status_code == 429
        assert await db.repair_requests.count_documents({}) == 1
    run(scenario)


def test_shared_quota_first_bucket_race_preserves_exhaustion():
    async def scenario(auth, db, browser, clock):
        original = db.auth_limits.update_one
        collided = False

        async def race(query, update, **options):
            nonlocal collided
            if options.get('upsert') and not collided:
                collided = True
                # Another caller wins creation before our upsert commits.
                await original({'_id': query['_id']}, {'$set': {'count': 1, 'expires_at': clock[0] + timedelta(hours=2)}}, upsert=True)
                raise DuplicateKeyError('Synthetic first-bucket insert race')
            return await original(query, update, **options)

        with patch.object(auth, 'db', SimpleNamespace(auth_limits=SimpleNamespace(update_one=race))):
            await auth.limit('synthetic-guest-quota', 2, 3600)
            for _ in range(3):
                with pytest.raises(HTTPException) as failure:
                    await auth.limit('synthetic-guest-quota', 2, 3600)
                assert failure.value.status_code == 429
        record = await db.auth_limits.find_one({'count': 2})
        assert collided and record
        assert await db.auth_limits.count_documents({}) == 1
    run(scenario)


def test_legacy_guest_fields_remain_accepted_without_being_required():
    async def scenario(auth, db, browser, clock):
        body = {**payload(), 'city': 'Noida', 'vehicle': 'Electric scooter'}
        receipt = await browser.post('/api/guest-repairs', json=body)
        assert receipt.status_code == 200
        repeated = await browser.post('/api/guest-repairs', json=body)
        assert repeated.json() == receipt.json()
        record = await db.repair_requests.find_one({'id': receipt.json()['id']})
        assert record['guest_contact']['city'] == 'Noida'
        assert record['reported_category'] == 'Electric scooter'
    run(scenario)
