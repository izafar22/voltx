# Guest repair enquiries

Owner scope approval: 2026-12-13, this chat. Implement guest submission, optional
account access afterwards, PR against repair-mvp, merge after checks and automatic
staging deployment. Production promotion is outside this authorization.

## Requirements and acceptance

- R1: Anonymous visitors reaching /repairs/new can submit without registration,
  OTP or login. Existing authenticated booking remains available unchanged.
- R2: Collect name, Indian mobile number and problem description; charger
  brand/model optional. Explain assessment precedes
  acceptance/quotation and no dispatch before team instructions. Require permission
  to contact about this enquiry; this is not WhatsApp lifecycle/marketing consent.
- R3: Persist REQUESTED in the existing repair_requests collection and admin queue,
  with an unverified-contact label. Never create an authenticated user implicitly.
- R4: Confirm receipt/reference, offer optional sign-in for progress. Secure claim
  requires the submission's private claim token AND an account with the same
  verified phone. Reference, phone or Google login alone cannot grant access.
- R5: Bounded fields, strict server validation, existing Origin enforcement,
  shared persistent IP/phone throttling, honeypot, atomic retry deduplication and
  explicit loading/error/retry states. No public repair lookup or PII response.
- R6: Preserve existing repair authorization, lifecycle/payment gates and consent.
  Guest submissions enqueue no messages. Do not add analytics or live provider calls.
- R7: Support keyboard, mobile and existing theme/token conventions. No contact PII
  in browser storage; only a short-lived claim capability may use sessionStorage.
- R8: Security regression tests, frontend tests/build and repository CI must pass
  before authorized merge. Verify staging CD/revisions afterwards. No live customer
  submissions, production deployment or production data changes for verification.

Limitations: unverified phone entries can be mistyped or spam; team must confirm
contact before accepting. Claim recovery after browser-session loss is manual
support, not a phone-only automated attachment. No conversion improvement claimed.

Owner amendment 2026-12-13: remove city and vehicle fields from the guest form.
Neither is required by the API. Accept valid legacy optional values for older
open browser tabs/retries, preserving existing records. Collect additional
assessment/logistics information through subsequent team contact as needed.
