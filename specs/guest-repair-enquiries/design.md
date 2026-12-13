# Guest enquiry design

Prepared after requirements, reviewed against existing source on 2026-12-13.
Implementation direction is within the owner's approved guest-booking scope.

## Reuse and boundaries

Keep /repairs/new (already routed through the generic application shell); select
GuestRepairEnquiry when signed out and RepairNew when signed in. A pending claim
shows the claim confirmation instead of silently creating a second repair.
Reuse api client, auth/OTP/profile verification, design-system controls, existing
repair_requests, numbering, admin queue, status workflow and auth_limits TTL store.
No separate enquiry CRM, account store, memory framework or migration.

POST /api/guest-repairs validates a strict bounded schema. A UUID v4 submission key
forms an atomic unique primary key; SHA256 payload fingerprint rejects mismatched
retries. Generate a deterministic HMAC claim capability using the existing server
secret and submission key; store only its digest. Keep this out of responses from
all existing repair list/detail routes. Return reference, internal ID and claim
capability only to the originating submission. No anonymous read endpoint.

Guest records have a synthetic, unowned user_id, guest_contact marked unverified,
REQUESTED status/history, normal empty diagnosis/shipment/estimate fields, empty
outbox and no WhatsApp consent. Admin alone sees guest contact details. No implicit
user or wallet creation. Existing admin intake can continue the existing workflow.

POST /api/guest-repairs/claim accepts ID/capability, authenticates normally and
reloads the current account. Require customer role, verified matching phone and
constant-time capability comparison. Conditional update of unclaimed guest owner
is atomic; repeats by the same user are idempotent, other accounts cannot take it.
Retain provenance/contact snapshot; existing sanitization redacts secrets and
removes guest contact for non-admin responses.

## Abuse, privacy and recovery

Reuse AuthService.limit for per-client IP (20/hour create, 30/hour claim), phone
(5 new submissions/hour) and account claim limits. Use request.client as existing
OTP policy does; never trust arbitrary forwarded headers. Proxy aggregation may
limit multiple users together; monitor 429s before tuning trusted proxy policy.
Limit applies before dedup lookup; phone quota applies only to new submissions.
An atomic Mongo primary-key insert rejects concurrent duplicate creates. Honeypot
is secondary protection, not a substitute for throttling. No uploads at intake.

Retain frozen payload/key in memory for ambiguous retries. Store only ID/token/
expiry (24 hours) in sessionStorage, never contact details. Account sign-in returns
to /repairs/new via existing destination allowlist. Google-only users are guided
to link/verify the supplied phone in /app/profile, then return to claim. A claim
requires explicit user action. No token in URL, logs, referrer or localStorage.
Browser-storage failure still leaves enquiry submitted and displays support route;
never label successful submission as failed because storage is unavailable.

## Release and rollback

No new environment variables/indexes/data migrations. Existing CI auto-deploys
passing repair-mvp to staging. Roll back both application components through the
existing staging mechanism if needed; retain submitted records. Old application
must not leak newly introduced secret fields on rollback: claim hashes are stored
outside repair documents in the existing auth_limits store with TTL, not in normal
repair API serialization. Capability expires server-side after 24 hours. Existing
records remain admin-visible; account claim requires this version.


Post-merge concurrency correction: AuthService.limit retries the same bounded
non-upsert increment after DuplicateKeyError. This distinguishes a first-bucket
insert collision from actual quota exhaustion without allowing an increment past
maximum. No counters are reset, no test-only quota bypass and no quota increases.


Owner amendment2026-12-13: guest intake removes city/vehicle controls and payload
keys. API accepts them only as optional legacy fields so already-open forms and
retries keep working. New minimal enquiries have no stored city and no reported
vehicle category; admin guest label handles absent city. Existing records unchanged.
