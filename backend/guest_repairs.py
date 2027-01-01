"""Anonymous intake into the existing repair queue; no anonymous repair reads."""
import hashlib
import hmac
import json
from datetime import timedelta
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Request, Response
from pydantic import BaseModel, ConfigDict, Field, StrictBool, field_validator
from pymongo.errors import DuplicateKeyError
from typing import Literal

try:
    from .auth_service import normalize_phone
except ImportError:
    from auth_service import normalize_phone


class GuestEnquiry(BaseModel):
    model_config = ConfigDict(extra='forbid', str_strip_whitespace=True)
    submission_key: str = Field(min_length=36, max_length=36)
    name: str = Field(min_length=2, max_length=100)
    phone: str = Field(min_length=10, max_length=16)
    city: Literal['Delhi', 'Noida', 'Greater Noida', 'Faridabad', 'Gurugram', 'Ghaziabad'] | None = None
    vehicle: Literal['Electric scooter', 'E-rickshaw', 'Electric car', 'Other EV'] | None = None
    brand_model: str = Field(default='', max_length=150)
    problem_description: str = Field(min_length=10, max_length=2000)
    contact_permission: StrictBool
    website: str = Field(default='', max_length=200)

    @field_validator('submission_key')
    @classmethod
    def uuid_key(cls, value):
        parsed = UUID(value)
        if parsed.version != 4 or str(parsed) != value:
            raise ValueError('A UUID v4 submission key is required')
        return value

    @field_validator('phone')
    @classmethod
    def phone_number(cls, value):
        phone = normalize_phone(value)
        if not phone.startswith('+91'):
            raise ValueError('An Indian mobile number is required')
        return phone

    @field_validator('contact_permission')
    @classmethod
    def permission(cls, value):
        if not value:
            raise ValueError('Permission to contact you about this enquiry is required')
        return value


class Claim(BaseModel):
    model_config = ConfigDict(extra='forbid')
    id: str = Field(min_length=1, max_length=100)
    token: str = Field(min_length=64, max_length=64, pattern='^[a-f0-9]+$')


def guest_router(runtime):
    """Runtime callback keeps database/auth dependencies aligned with server/tests."""
    router = APIRouter(prefix='/guest-repairs')

    async def current_user(request: Request):
        return await runtime().auth_service.authenticate(request)

    @router.post('')
    async def submit(body: GuestEnquiry, request: Request, response: Response):
        s = runtime()
        response.headers['Cache-Control'] = 'no-store'
        ip = request.client.host if request.client else 'unknown'
        await s.auth_service.limit('guest-create-ip:' + ip, 20, 3600)
        if body.website:
            raise HTTPException(400, 'Unable to submit this enquiry')
        identity = 'guest:' + hashlib.sha256(body.submission_key.encode()).hexdigest()
        fingerprint = hashlib.sha256(json.dumps(body.model_dump(exclude={'submission_key'}), sort_keys=True).encode()).hexdigest()
        token = hmac.new(s.JWT_SECRET.encode(), ('guest-claim:' + body.submission_key).encode(), hashlib.sha256).hexdigest()
        existing = await s.db.repair_requests.find_one({'_id': identity})
        if existing and existing.get('creation_fingerprint') != fingerprint:
            raise HTTPException(409, 'Submission key reused with different details')
        if not existing:
            await s.auth_service.limit('guest-create-phone:' + body.phone, 5, 3600)
            now = s.iso()
            record = {
                '_id': identity, 'id': s.nid('rep'), 'repair_request_number': await s.next_repair_number(),
                'user_id': s.nid('guest'), 'customer_type': 'RETAIL', 'charger_id': None,
                'charger_info': {'brand': body.brand_model or 'Not provided'},
                'problem_description': body.problem_description, 'reported_category': body.vehicle,
                'photos': [], 'status': 'REQUESTED', 'revision': 0,
                'status_history': [{'event_id': s.nid('evt'), 'status': 'REQUESTED', 'by': 'guest', 'at': now, 'note': None}],
                'diagnosis': None, 'estimate': None, 'incoming_shipment': None, 'return_shipment': None,
                'created_at': now, 'updated_at': now, 'whatsapp_outbox': [],
                'guest_contact': {'name': body.name, 'phone': body.phone,
                                  **({'city': body.city} if body.city else {}),
                                  'verified': False, 'contact_permission_at': now},
                'guest_claimed_by': None, 'creation_key': identity, 'creation_fingerprint': fingerprint,
            }
            s.queue_alert(record)
            try:
                await s.db.repair_requests.insert_one(dict(record))
                existing = record
            except DuplicateKeyError:
                existing = await s.db.repair_requests.find_one({'_id': identity})
                if not existing or existing.get('creation_fingerprint') != fingerprint:
                    raise HTTPException(409, 'Conflicting enquiry submission') from None
        # Separate expiring capability: old repair serializers cannot expose it.
        expires = s.parse_dt(existing['created_at']) + timedelta(hours=24)
        await s.db.auth_limits.update_one({'_id': 'guest-claim:' + existing['id']}, {'$setOnInsert': {
            'token_digest': hashlib.sha256(token.encode()).hexdigest(), 'expires_at': expires}}, upsert=True)
        return {'id': existing['id'], 'repair_request_number': existing['repair_request_number'],
                'claim_token': token, 'claim_expires_at': expires.isoformat()}

    @router.post('/claim')
    async def claim(body: Claim, request: Request, response: Response, user=Depends(current_user)):
        s = runtime()
        response.headers['Cache-Control'] = 'no-store'
        ip = request.client.host if request.client else 'unknown'
        await s.auth_service.limit('guest-claim-ip:' + ip, 30, 3600)
        await s.auth_service.limit('guest-claim-user:' + user['user_id'], 20, 3600)
        current = await s.db.users.find_one({'user_id': user['user_id']})
        if not current or current.get('role') != 'customer' or not current.get('phone_verified_at'):
            raise HTTPException(403, 'Verify the enquiry phone number in your account before linking')
        capability = await s.db.auth_limits.find_one({'_id': 'guest-claim:' + body.id})
        record = await s.db.repair_requests.find_one({'id': body.id})
        if (not capability or s.parse_dt(capability['expires_at']) <= s.now_utc()
                or not hmac.compare_digest(capability['token_digest'], hashlib.sha256(body.token.encode()).hexdigest())
                or not record or record.get('guest_contact', {}).get('phone') != current.get('phone')):
            raise HTTPException(403, 'Unable to link this enquiry. Check the phone number or contact RushX')
        result = await s.db.repair_requests.update_one(
            {'id': body.id, 'guest_claimed_by': None, 'user_id': record['user_id']},
            {'$set': {'user_id': current['user_id'], 'guest_claimed_by': current['user_id'],
                      'guest_claimed_at': s.iso(), 'updated_at': s.iso()}, '$inc': {'revision': 1}})
        if not result.modified_count and record.get('guest_claimed_by') != current['user_id']:
            latest = await s.db.repair_requests.find_one({'id': body.id})
            if latest.get('guest_claimed_by') != current['user_id']:
                raise HTTPException(409, 'Enquiry is already linked')
        return {'id': body.id}

    return router
