"""Customer lifecycle and shared owner/admin sessions; no SMS delivery is simulated in provider mode."""
import hashlib
import hmac
import os
import re
import secrets
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone
from typing import Protocol

import jwt
from fastapi import APIRouter, Depends, HTTPException, Request, Response
from pydantic import BaseModel, ConfigDict, Field
from pymongo import ReturnDocument
from pymongo.errors import DuplicateKeyError, OperationFailure


def normalize_phone(value):
    if not isinstance(value, str) or not re.fullmatch(r"\+?[0-9\s()-]+", value.strip()):
        raise HTTPException(422, "Enter a valid Indian mobile number")
    digits = re.sub(r"[\s()-]", "", value.strip()).removeprefix("+")
    if len(digits) == 12 and digits.startswith("91"):
        digits = digits[2:]
    if not re.fullmatch(r"[6-9][0-9]{9}", digits):
        raise HTTPException(422, "Enter a valid Indian mobile number")
    return "+91" + digits


def utcnow():
    return datetime.now(timezone.utc)


def safe_user(user):
    profile = {key: user.get(key, default) for key, default in {
        "user_id": "", "name": "", "phone": "", "email": "", "role": "customer",
        "status": "active", "onboarding_completed": True,
    }.items()}
    profile['google_linked'] = bool(user.get('auth_provider') == 'google' and user.get('auth_subject') and user.get('google_verified_email'))
    profile['phone_verified'] = bool(user.get('phone') and user.get('phone_verified_at'))
    profile['email'] = user.get('google_verified_email', '') if profile['google_linked'] else ''
    return profile


@dataclass(frozen=True)
class AuthSettings:
    secret: str
    environment: str = "production"
    otp_mode: str = "provider"
    expose_demo: bool = False
    origins: tuple = ("http://localhost:3000",)
    session_seconds: int = 86400

    @classmethod
    def from_env(cls):
        environment = os.getenv("APP_ENV", "production")
        origins = tuple(x.strip().rstrip("/") for x in os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",") if x.strip())
        return cls(os.environ["JWT_SECRET"], environment, os.getenv("OTP_MODE", "provider"),
                   os.getenv("EXPOSE_DEMO_OTP", "false").lower() == "true", origins)

    def validate(self):
        if self.environment not in ("production", "staging", "development", "test"):
            raise RuntimeError("APP_ENV must be production, staging, development, or test")
        if self.otp_mode not in ("demo", "provider"):
            raise RuntimeError("OTP_MODE must be demo or provider")
        if not self.origins or any(not re.fullmatch(r"https?://[^/]+", origin) or "*" in origin for origin in self.origins):
            raise RuntimeError("Configure explicit CORS_ORIGINS without wildcards")
        if self.environment in ("production", "staging"):
            if self.otp_mode == "demo" or self.expose_demo:
                raise RuntimeError("Demo OTP is forbidden in production and staging")
            if len(self.secret) < 32 or any(not origin.startswith("https://") for origin in self.origins):
                raise RuntimeError("Production and staging require a strong JWT_SECRET and HTTPS frontend origins")


class OtpProvider(Protocol):
    async def send_otp(self, phone: str, code: str): ...


class DemoOtpProvider:
    async def send_otp(self, phone, code):
        # Deliberately no logs, network calls, or claims of SMS delivery.
        return None


class UnconfiguredOtpProvider:
    async def send_otp(self, phone, code):
        raise HTTPException(503, "OTP delivery is not configured")


class PhoneRequest(BaseModel):
    phone: str = Field(max_length=40)


class VerifyRequest(PhoneRequest):
    challenge_id: str = Field(min_length=1, max_length=100)
    otp: str = Field(pattern=r"^[0-9]{6}$")


class RegistrationRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    name: str = Field(min_length=2, max_length=100)
    email: str = Field(default="", max_length=254)


class AuthService:
    def __init__(self, db, settings, provider=None, clock=utcnow):
        self.db, self.settings, self.clock = db, settings, clock
        settings.validate()
        try:
            from .google_oidc import GoogleOIDC
        except ImportError:
            from google_oidc import GoogleOIDC
        self.google = GoogleOIDC(self)
        if provider is not None:
            self.provider = provider
        elif settings.otp_mode == "demo":
            self.provider = DemoOtpProvider()
        elif os.getenv("OTP_DELIVERY_PROVIDER", "").lower() == "whatsapp":
            try:
                from .whatsapp_otp_provider import WhatsAppOtpProvider
            except ImportError:
                from whatsapp_otp_provider import WhatsAppOtpProvider
            self.provider = WhatsAppOtpProvider()
        else:
            self.provider = UnconfiguredOtpProvider()

    def digest(self, value):
        return hmac.new(self.settings.secret.encode(), value.encode(), hashlib.sha256).hexdigest()

    async def initialize(self, migrate_legacy=True):
        try:
            from .services.index_contract import AUTH_INDEXES, ensure_index
        except ImportError:
            from services.index_contract import AUTH_INDEXES, ensure_index
        # Audit all normalized identities BEFORE changing any existing phone values.
        seen, changes = {}, []
        async for user in self.db.users.find({}, {"phone": 1, "user_id": 1}):
            try:
                normalized = normalize_phone(user.get("phone"))
            except HTTPException:
                # Preserve malformed historical fixtures for explicit operator repair.
                continue
            if normalized in seen:
                raise RuntimeError("Phone normalization collision: resolve duplicate users before auth startup; no accounts were merged")
            seen[normalized] = user["_id"]
            if normalized != user["phone"]:
                changes.append((user["_id"], user["phone"], normalized))
        if changes and not migrate_legacy:
            raise RuntimeError("Legacy phone normalization required; bootstrap will not modify user records")
        try:
            # Startup retains the previously reviewed legacy-phone migration. The
            # operator bootstrap explicitly disables both normalization and drops.
            collection, keys, options = AUTH_INDEXES[0]
            await ensure_index(self.db, collection, keys, options, allow_legacy_phone=migrate_legacy)
            if migrate_legacy:
                indexes = await self.db.users.index_information()
                for name, spec in indexes.items():
                    if spec.get("key") == [("phone", 1)] and spec.get("unique") and not spec.get("partialFilterExpression"):
                        await self.db.users.drop_index(name)
            for collection, keys, options in AUTH_INDEXES[1:]:
                await ensure_index(self.db, collection, keys, options)
            for uid, old, phone in changes:
                await self.db.users.update_one({"_id": uid, "phone": old}, {"$set": {"phone": phone}})

        except OperationFailure:
            raise RuntimeError("Auth index initialization failed; audit existing duplicate/index conflicts without deleting customer data") from None

    async def limit(self, key, maximum, seconds):
        now = self.clock()
        bucket = int(now.timestamp()) // seconds
        identity = self.digest(f"{key}:{bucket}")
        try:
            await self.db.auth_limits.update_one({"_id": identity, "count": {"$lt": maximum}},
                {"$inc": {"count": 1}, "$setOnInsert": {"expires_at": now + timedelta(seconds=seconds * 2)}}, upsert=True)
        except DuplicateKeyError:
            # Concurrent first use can race the upsert of this unique bucket.
            # Retry only the bounded increment, never another insert or an
            # unconditional increment: an exhausted quota must remain exhausted.
            result = await self.db.auth_limits.update_one(
                {"_id": identity, "count": {"$lt": maximum}}, {"$inc": {"count": 1}})
            if not result.modified_count:
                raise HTTPException(429, "Too many requests. Try again later.", headers={"Retry-After": str(seconds)}) from None

    async def request_otp(self, phone: str, ip: str | None, binding=None):
        ip = ip or "unknown"
        phone = normalize_phone(phone)

        # Reject non-test recipients before writing challenges or consuming rate limits.
        # The staging preflight independently validates this allowlist at startup.
        if self.settings.environment == "staging" and isinstance(self.provider, UnconfiguredOtpProvider) is False:
            if os.getenv("OTP_DELIVERY_PROVIDER", "none").lower() == "whatsapp":
                allowed = {p.strip() for p in os.getenv("STAGING_OTP_ALLOWED_PHONES", "").split(",")}
                if phone not in allowed:
                    raise HTTPException(403, "OTP is restricted to approved staging test accounts")

        if isinstance(self.provider, UnconfiguredOtpProvider):
            raise HTTPException(503, "SMS delivery is not configured")

        now = self.clock()

        # Production and staging retain the reviewed 30/hour IP ceiling. The
        # disposable test API runs the integration suite through one loopback
        # address, so it needs enough headroom to exercise independent users;
        # phone cooldown and per-phone limits remain unchanged in every mode.
        ip_maximum = 100 if self.settings.environment == "test" else 30
        await self.limit("ip:" + ip, ip_maximum, 3600)

        # Maximum 5 OTP requests per phone number per hour
        await self.limit("phone:" + phone, 5, 3600)

        try:
            await self.db.auth_limits.update_one(
                {
                    "_id": self.digest("cooldown:" + phone),
                    "next_at": {"$lte": now},
                },
                {
                    "$set": {
                        "next_at": now + timedelta(seconds=60),
                        "expires_at": now + timedelta(hours=1),
                    }
                },
                upsert=True,
            )
        except DuplicateKeyError:
            raise HTTPException(
                429,
                "Please wait before requesting another code.",
                headers={"Retry-After": "60"},
            ) from None

        cid = secrets.token_urlsafe(24)

        code = (
            "123456"
            if self.settings.otp_mode == "demo"
            else f"{secrets.randbelow(1000000):06d}"
        )

        await self.db.auth_challenges.update_many(
            {
                "phone": phone,
                "consumed": False,
            },
            {
                "$set": {
                    "consumed": True
                }
            },
        )

        await self.db.auth_challenges.insert_one(
            {
                "_id": cid,
                "phone": phone,
                "otp_hash": self.digest(f"{cid}:{phone}:{code}"),
                "created_at": now,
                "expires_at": now + timedelta(minutes=10),
                "attempts": 0,
                "consumed": False,
                "delivered": False,
                "purpose": "link_phone" if binding else "login",
                **(binding or {}),
            }
        )

        try:
            await self.provider.send_otp(phone, code)
        except Exception:
            await self.db.auth_challenges.update_one(
                {"_id": cid},
                {"$set": {"consumed": True}},
            )

            raise HTTPException(
                503,
                "Unable to deliver code. Please try again later.",
            ) from None

        await self.db.auth_challenges.update_one(
            {"_id": cid},
            {"$set": {"delivered": True}},
        )

        result = {
            "ok": True,
            "challenge_id": cid,
            "expires_in": 600,
            "resend_after": 60,
        }

        if self.settings.otp_mode == "demo" and self.settings.expose_demo:
            result["demo_otp"] = code

        return result

    async def consume_challenge(self, cid, phone, code, binding=None):
        phone, now = normalize_phone(phone), self.clock()
        scope = {"_id": cid, "phone": phone, "purpose": "link_phone" if binding else {"$in": [None, "login"]}, **(binding or {})}
        challenge = await self.db.auth_challenges.find_one_and_update({**scope,
            "consumed": False, "delivered": True, "expires_at": {"$gt": now}, "attempts": {"$lt": 5}},
            {"$inc": {"attempts": 1}}, return_document=ReturnDocument.BEFORE)
        if not challenge:
            old = await self.db.auth_challenges.find_one(scope)
            if old and old.get("attempts", 0) >= 5:
                raise HTTPException(429, "Too many attempts. Request a new code.")
            raise HTTPException(400, "Code expired or already used. Request a new code.")
        if not hmac.compare_digest(challenge["otp_hash"], self.digest(f"{cid}:{phone}:{code}")):
            if challenge["attempts"] >= 4:
                raise HTTPException(429, "Too many attempts. Request a new code.")
            raise HTTPException(400, "Incorrect code. Please try again.")
        consumed = await self.db.auth_challenges.update_one({"_id": cid, "consumed": False, "expires_at": {"$gt": now}}, {"$set": {"consumed": True}})
        if not consumed.modified_count:
            raise HTTPException(400, "Code expired or already used. Request a new code.")
        return challenge

    async def verify(self, cid, phone, code):
        await self.consume_challenge(cid, phone, code)
        phone, now = normalize_phone(phone), self.clock()
        user = await self.db.users.find_one({"phone": phone})
        if user:
            self.ensure_active(user)
            await self.db.users.update_one({'user_id': user['user_id'], 'phone': phone}, {'$set': {'phone_verified_at': now.isoformat()}})
            return {**user, 'phone_verified_at': now.isoformat()}, None
        rid = secrets.token_urlsafe(24)
        expires = now + timedelta(minutes=10)
        await self.db.auth_registrations.insert_one({"_id": rid, "phone": phone, "expires_at": expires})
        return None, jwt.encode({"sub": phone, "jti": rid, "purpose": "registration", "exp": expires}, self.settings.secret, algorithm="HS256")

    @staticmethod
    def ensure_active(user):
        if user.get("status", "active") != "active":
            raise HTTPException(403, "This account is unavailable. Contact support.")

    def decode(self, token, purpose):
        try:
            data = jwt.decode(token, self.settings.secret, algorithms=["HS256"], options={"require": ["exp", "sub", "jti", "purpose"]})
            if data["purpose"] != purpose:
                raise jwt.InvalidTokenError()
            return data
        except jwt.InvalidTokenError:
            raise HTTPException(401, "Your verification or session expired. Please sign in again.") from None

    async def register(self, token, name, email):
        data = self.decode(token, "registration")
        name, email = name.strip(), email.strip()
        if not 2 <= len(name) <= 100 or any(ord(c) < 32 for c in name):
            raise HTTPException(422, "Enter your full name (2–100 characters).")
        if email:
            raise HTTPException(422, "Connect Google from your profile to add a verified email.")
        grant = await self.db.auth_registrations.find_one({"_id": data["jti"], "phone": data["sub"], "expires_at": {"$gt": self.clock()}})
        if not grant:
            raise HTTPException(401, "Phone verification expired. Please sign in again.")
        # Deterministic identity for concurrent requests using the same grant. A phone
        # unique index also handles two independently issued registration grants.
        user_id = "user_" + self.digest("registration:" + data["jti"])[:24]
        now = self.clock().isoformat()
        document = {"user_id": user_id, "phone": data["sub"], "role": "customer", "name": name,
            "email": "", "phone_verified_at": now, "status": "active", "onboarding_completed": True, "created_at": now, "updated_at": now}
        try:
            await self.db.users.update_one({"phone": data["sub"]}, {"$setOnInsert": document}, upsert=True)
        except DuplicateKeyError:
            pass
        user = await self.db.users.find_one({"phone": data["sub"]})
        # Never turn a raced owner/admin account into a customer or authenticate it
        # with an old registration grant.
        if user["user_id"] != user_id or user["role"] != "customer":
            raise HTTPException(409, "An account already exists. Please sign in.")
        self.ensure_active(user)
        await self.db.wallets.update_one({"user_id": user_id}, {"$setOnInsert": {"balance": 0.0}}, upsert=True)
        used = await self.db.auth_registrations.delete_one({"_id": data["jti"]})
        if not used.deleted_count:
            raise HTTPException(409, "Registration already completed. Please sign in.")
        return user

    async def authenticate(self, request):
        # Legacy stateless bearer tokens deliberately expire at migration. No role is
        # trusted from the browser: every request checks the stored user and session.
        token = request.cookies.get("access_token")
        if not token:
            raise HTTPException(401, "Not authenticated")
        data = self.decode(token, "session")
        session = await self.db.auth_sessions.find_one({"_id": data["jti"], "user_id": data["sub"], "expires_at": {"$gt": self.clock()}})
        if not session:
            raise HTTPException(401, "Session expired. Please sign in again.")
        user = await self.db.users.find_one({"user_id": data["sub"]})
        if not user:
            raise HTTPException(401, "Not authenticated")
        self.ensure_active(user)
        if (session.get("auth_epoch", 0) != user.get("auth_epoch", 0)
                and not (session["_id"] == user.get("retained_session_id")
                         and user.get("retained_session_epoch") == user.get("auth_epoch", 0))):
            raise HTTPException(401, "Session expired. Please sign in again.")
        return user

    async def login_response(self, user, response, request):
        self.ensure_active(user)
        await self.revoke(request)
        sid = secrets.token_urlsafe(24)
        expires = self.clock() + timedelta(seconds=self.settings.session_seconds)
        await self.db.auth_sessions.insert_one({"_id": sid, "user_id": user["user_id"], "auth_epoch": user.get("auth_epoch", 0), "expires_at": expires})
        token = jwt.encode({"sub": user["user_id"], "role": user["role"], "jti": sid, "purpose": "session", "exp": expires}, self.settings.secret, algorithm="HS256")
        response.set_cookie("access_token", token, max_age=self.settings.session_seconds, httponly=True,
            secure=self.settings.environment == "production", samesite="lax", path="/")
        response.headers["Cache-Control"] = "no-store"
        return {"authenticated": True, "registration_required": False, "user": safe_user(user)}

    def session_id(self, request):
        return self.decode(request.cookies.get('access_token', ''), 'session')['jti']

    async def link_customer(self, request):
        user = await self.authenticate(request)
        if user.get('role') != 'customer':
            raise HTTPException(403, 'Customer profile access is required.')
        return user

    def phone_binding(self, request, user):
        return {'user_id': user['user_id'], 'session_id': self.session_id(request),
                'original_phone': user.get('phone'), 'auth_epoch': user.get('auth_epoch', 0)}

    async def request_phone_link(self, request, phone):
        user = await self.link_customer(request)
        await self.limit('link-phone:' + user['user_id'], 10, 3600)
        return await self.request_otp(phone, request.client.host if request.client else None, self.phone_binding(request, user))

    async def verify_phone_link(self, request, response, body):
        user = await self.link_customer(request)
        binding = self.phone_binding(request, user)
        phone = normalize_phone(body.phone)
        await self.consume_challenge(body.challenge_id, phone, body.otp, binding)
        changed_at = self.clock()
        now = changed_at.isoformat()
        replacing = bool(user.get('phone') and user['phone'] != phone)
        changes = {'phone': phone, 'phone_verified_at': now, 'updated_at': now}
        epoch = user.get('auth_epoch', 0)
        if user.get('phone') != phone:
            changes['phone_generation'] = user.get('phone_generation', 0) + 1
        if replacing:
            changes['auth_epoch'] = epoch + 1
            changes['retained_session_id'] = binding['session_id']
            changes['retained_session_epoch'] = epoch + 1
        try:
            result = await self.db.users.update_one({'user_id': user['user_id'], 'phone': user.get('phone'),
                'auth_epoch': {'$in': [None, 0]} if epoch == 0 else epoch, 'status': {'$in': [None, 'active']},
                '$or': [{'whatsapp_decision_lease.until': {'$lte': changed_at}},
                        {'whatsapp_decision_lease': {'$exists': False}}]}, {'$set': changes})
        except DuplicateKeyError:
            raise HTTPException(409, {'code': 'identity_conflict', 'message': 'This mobile number is already linked to another RushX account. Use a different number.'}) from None
        if not result.matched_count:
            raise HTTPException(409, {'code': 'identity_changed', 'message': 'Your account changed. Reload and try again.'})
        # Phone, epoch and the sole retained session ID commit in the same user write.
        # Authentication still requires that session's live, unexpired database record.
        response.headers['Cache-Control'] = 'no-store'
        return {'user': safe_user({**user, **changes})}

    async def revoke(self, request):
        token = request.cookies.get("access_token")
        if token:
            try:
                data = self.decode(token, "session")
                await self.db.auth_sessions.delete_one({"_id": data["jti"]})
            except HTTPException:
                pass


def auth_router(service):
    router = APIRouter(prefix="/auth")

    @router.get("/google/login")
    async def google_login(request: Request):
        return await service.google.login(request)

    @router.get("/google/callback")
    async def google_callback(request: Request):
        return await service.google.callback(request)

    @router.post("/request-otp")
    async def request_otp(body: PhoneRequest, request: Request):
        client_ip = (
            request.client.host
            if request.client and request.client.host
            else "unknown"
        )

        return await service.request_otp(body.phone, client_ip)

    @router.post("/verify-otp")
    async def verify(body: VerifyRequest, request: Request, response: Response):
        user, token = await service.verify(body.challenge_id, body.phone, body.otp)
        if user:
            return await service.login_response(user, response, request)
        response.headers["Cache-Control"] = "no-store"
        return {"authenticated": False, "registration_required": True, "registration_token": token}

    @router.post("/register-customer")
    async def register(body: RegistrationRequest, request: Request, response: Response):
        authorization = request.headers.get("Authorization", "")
        if not authorization.startswith("Bearer "):
            raise HTTPException(401, "Phone verification is required.")
        user = await service.register(authorization[7:], body.name, body.email)
        return await service.login_response(user, response, request)

    @router.post('/link/google/start')
    async def google_link(request: Request):
        user = await service.link_customer(request)
        response = await service.google.login(request, user)
        # Return a destination for a top-level navigation, retaining the HttpOnly binding cookie.
        destination = response.headers['location']
        response.status_code = 200
        from fastapi.responses import JSONResponse
        result = JSONResponse({'url': destination})
        result.raw_headers.extend((k, v) for k, v in response.raw_headers if k.lower() == b'set-cookie')
        result.headers['Cache-Control'] = 'no-store'
        return result

    @router.post('/link/phone/request')
    async def phone_link_request(body: PhoneRequest, request: Request):
        return await service.request_phone_link(request, body.phone)

    @router.post('/link/phone/verify')
    async def phone_link_verify(body: VerifyRequest, request: Request, response: Response):
        return await service.verify_phone_link(request, response, body)

    @router.get("/me")
    async def me(request: Request, response: Response):
        response.headers["Cache-Control"] = "no-store"
        return safe_user(await service.authenticate(request))

    @router.post("/logout")
    async def logout(request: Request, response: Response):
        await service.revoke(request)
        response.delete_cookie("access_token", path="/", httponly=True, secure=service.settings.environment == "production", samesite="lax")
        return {"ok": True}

    return router
