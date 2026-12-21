# RushX architecture (repository-grounded snapshot)

Reviewed: 2026-11-06 against selected files on `repair-mvp`. This is a partial architecture map; inspect source and operational configuration before changes.

## Logical flow
`React frontend (frontend/)` -> `FastAPI application (backend/server.py)` -> `MongoDB (Motor async client, DB_NAME environment setting)`.

Authentication is implemented in `backend/auth_service.py`, with Google OIDC-related production bootstrap documented in `backend/PRODUCTION_BOOTSTRAP.md`. Do not assume all operator provisioning or production migration steps have been executed.

WhatsApp: `backend/services/whatsapp_service.py` contains provider configuration, template catalog loading, webhook/outbox functionality. Catalog path: `backend/templates/whatsapp_utility_catalog.json`. Audit event-to-template mapping, workers and Meta Graph API environment configuration before implementation. Repair handlers should enqueue durable jobs, not send directly over the network.

Frontend public storytelling lives under `frontend/src/pages/public/storytelling/`; assets under `frontend/public/assets/visual-storytelling/`.

The public repair-lifecycle explainer is presentation-only. `lifecycleData.js`
provides eight fictional, crawlable stage records to `LifecycleRing.jsx`; the
component has no API, authentication, payment, repair mutation or WhatsApp provider
hook. CSS/SVG supplies the visual ring and ambient motion, while React owns stage
selection and independent pause reasons. Homepage and How-it-works reuse this one
contract so public explanations cannot drift.

## Operational boundaries
Oracle production has independently selected frontend and backend releases. Use the read-only check in `AGENTS.md` to verify the active frontend release directory, backend working directory and service PID. See `docs/ORACLE_PRODUCTION_DEPLOYMENT.md` for the dated hosting snapshot. Production database bootstrap, index checks and admin provisioning require operator-approved runbooks.

On the Oracle staging VM, Nginx serves the frontend through `/var/www/rushx-staging/staging` and proxies the API to `rushx-staging.service`. The separate staging SSH check in `AGENTS.md` resolves the frontend release and reports the backend service state and working directory.

Staging CD is active as verified on 2026-11-18. The `deploy-staging` job follows passing mainline CI and deploys both components from its artifact through the installed staging-only SSH helper. The dedicated deployment account and GitHub staging secrets are configured. See `docs/STAGING_CD.md` for the successful run and rollback evidence.

## Before architecture changes
Trace actual call paths, data schemas, async workers, auth boundaries, failure/retry semantics, migrations and monitoring. Update this file with verified facts, diagrams and source links as they become known. Clearly mark assumptions and planned systems.

## Proposed frontend delivery (not active)

A manually dispatched GitHub Actions workflow on a `release_*` branch will build and test the React frontend on GitHub-hosted runners, require approval via a protected `production` environment, and deploy static files via non-root SSH to the Oracle Nginx frontend webroot. See `docs/ORACLE_FRONTEND_CICD.md` for prerequisites, rollback limitations and verification. No production configuration was changed by this proposal.

## Growth Studio blog and pages (added 2026-11-12, not yet deployed)

Blog posts and Studio pages are rendered on the server by FastAPI (`backend/services/studio_cms.py`), not by React: `/blog`, `/blog/<slug>`, `/sitemap.xml`, `POST /api/revalidate`, and a catch-all that serves Studio pages at any address, the React `index.html` (200) for the app's own routes, and a real 404 otherwise. Activation needs the Nginx routing and the `CMS_REVALIDATE_SECRET` backend variable described in `docs/STUDIO_CMS.md`. New React routes must also be added to `SPA_EXACT`/`SPA_PREFIXES` (a test enforces this). `/api/revalidate` is exempt from the browser-Origin guard; it authenticates with the shared secret.

## Customer profile implementation (2026-11-18, feature branch)

`backend/customer_profile.py` implements customer-scoped profile and saved-address APIs. MongoDB `customer_profiles` uses the existing user ID as `_id`, with an address array, independent default references and revision-conditional atomic writes. Existing MongoDB `_id` uniqueness handles document creation races, so this feature adds no secondary index or existing-data migration.

Authenticated linking operations in `auth_service.py` and `google_oidc.py` bind verification to purpose, initiating session and user. Existing unique phone and Google-subject indexes reject conflicting ownership. Mobile replacement atomically stores the new phone, incremented account auth epoch and initiating session ID/retention epoch in the same user document. Authentication admits only that retained, live, unexpired session across the epoch change. A later epoch increment invalidates retention, and logout still deletes the required session record. No second session-document write or MongoDB transaction is needed. Normal login and linking consume distinct challenge purposes.

Repair creation accepts optional pickup/delivery address IDs, resolves them against the customer profile and embeds location snapshots. Existing idempotent retries return the original repair before resolving mutable saved addresses. Repair-response redaction also applies to the new location fields.

Repair `charger_info` accepts optional positive `weight_kg` and `length_cm` measurements (bounded at 500 in their respective units) for backward compatibility with existing API clients and records. The customer booking UI requires both measurements for new submissions and sends them for registered and unregistered chargers; customer and admin repair detail views display stored values.

`/app/profile` uses CustomerShell and shared profile/address/verification components. The repair form adds optional selectors and an inline address dialog to retain its draft. Profile data is held in memory, not local storage. See `specs/customer-profile/validation.md` for evidence and remaining staging acceptance. This describes feature-branch code, not verified deployment.

## WhatsApp lifecycle source audit (2026-11-19)

Existing code already wires eight lifecycle transitions and a separate verified PAYMENT_RECEIVED event into the embedded outbox and standalone worker, with signed receipts, retries, guarded replay and aggregate metrics. Source review does not establish active delivery or current Meta template approval. The repair form hardcodes opt-out and automatically advances to AWAITING_SHIPMENT; staging API validation forbids lifecycle sending, while the worker does not invoke that shared staging validator. Phone-replacement consent, acceptance-before-shipping, freshness/backlog handling and a scoped staging test path require approved design. See `specs/whatsapp-lifecycle-updates/design.md`. This is a specification audit, not new implementation or live verification.

WhatsApp lifecycle detailed design proposed 2026-11-20: explicit admin intake acceptance; verified-phone generation and repair-specific consent; versioned activation-bound snapshots; dispatch ordering/freshness; API+worker staging isolation; and independent supervised worker readiness. These are unimplemented proposals awaiting owner review, not current runtime behavior. See `specs/whatsapp-lifecycle-updates/design.md`.

Owner-approved lifecycle messaging scope amended 2026-11-20: eight customer milestones, replacing standalone completion/payment-pending notices with one REPAIR_RESULT event after completion and verified balance. Two proposed template variants cover positive and verified-zero balances; estimate approval and payment receipt remain separate WhatsApp messages. Existing nine-entry catalog is unchanged source evidence, not the new active mapping. Design/task documents specify the reservation, CAS and freshness changes; no runtime implementation or live template approval is claimed.

## WhatsApp lifecycle implementation (2026-11-20, feature branch)

The prior audit/proposal paragraphs above describe the pre-implementation source. Feature branch `feature/whatsapp-lifecycle-updates` now implements eight logical milestones with nine active variants in `backend/templates/whatsapp_lifecycle_catalog.json`; the old catalog remains historical compatibility coverage. `lifecycle_policy.py` owns verified-phone/session-bound consent, activation/instruction manifests and freshness checks. Explicit admin intake acceptance replaces automatic customer shipping advancement. Payment balance CAS reserves one combined completion notice. The worker validates activation, consent, current identity, freshness and per-repair dispatch fences; old jobs are quarantined rather than reconstructed. Phone changes increment a generation without changing existing session-retention policy.

`lifecycle_readiness.py` is read-only; `lifecycle_control.py` provides explicit operator pause/activate/resume actions. API and worker share default-off staging isolation. The proposed systemd service is not installed. Local mocked-provider tests do not establish Meta approval or live delivery. See `specs/whatsapp-lifecycle-updates/validation.md` and `backend/LIFECYCLE_OPERATIONS.md`.

PR #74 review corrections: effective consent availability is derived consistently for creation/retry/list/detail responses; activation control retains used UUID history; transient scope reads defer rather than permanently quarantine unsent work. Index readiness preserves the existing sparse outbox definition. Payment notification construction cannot abort a verified balance or receipt commit; eligible failures persist an immutable repair-local intent for bounded recovery through normal dispatch checks. Consent additionally binds its originating sender/environment/database scope. The detail view resets repair-local state on navigation.

Authorized staging acceptance on 2026-11-21 exposed that the pre-existing blanket financial middleware also blocked lifecycle payment reconciliation. The follow-up boundary permits only `/api/repairs/<id>/payment` mutations for a consented, allowlisted repair while its staging lifecycle activation and worker heartbeat are current. It does not open wallet/top-up routes, unrelated repairs, paused/expired activations or production.

Live Meta audit 2026-11-20 found source/runtime contract mismatches: approved English templates use en, and REQUESTED has two parameters. feature/whatsapp-live-template-contracts aligns the active v3 catalog/serializer to those exact contracts while retaining legacy locale/payload tests; staging-only validation uses its explicit sender binding without an unrelated Meta test-number prerequisite. Operator-approved staging indexes and an inactive worker unit are installed; all send gates remain off. All nine active variants, including four owner-approved new submissions, were subsequently verified Meta-approved. Public privacy and data-deletion URLs are now available on staging; Meta app publication, webhook subscription and lifecycle activation remain separate operational gates. See specs/whatsapp-lifecycle-updates/staging-acceptance.md.

## Public privacy and data deletion (2026-11-20)

The active React public shell owns `/privacy-policy` and `/data-deletion`, their canonical metadata and footer links. Both paths are login-free and registered in the backend SPA route contract and static sitemap. Policy content is version-controlled in `frontend/src/pages/public/PolicyPages.jsx`; it describes the implemented account, repair, WhatsApp and manual deletion-request behavior without adding a deletion API. The unused Emergent/PostHog browser loaders were removed from `frontend/public/index.html`; Google Fonts, session behavior, theme storage and unrelated build-time visual-editing tooling remain. PR #76 merged at `c8f4fcc` and staging run 507 deployed both components at that SHA; production remains unchanged. See `specs/privacy-and-data-deletion/`.

## WhatsApp estimate decisions and payment QR (2026-11-21, feature branch)

Staging continuous operation remains separately gated from production. An operator
must explicitly enable `STAGING_LIFECYCLE_CONTINUOUS_ENABLED` and activate the scope
with `--continuous-staging`; the existing staging sender/recipient isolation and
heartbeat checks still apply. A reviewed staging QR is accepted only from the exact
staging `/payment-assets/` HTTPS origin while the independent QR-message gate is on.

Estimate quick replies use the compact `rx2` action token: fixed-width repair,
estimate and recipient digests plus decision and expiry, authenticated with a
truncated 128-bit HMAC tag. Canonical URL-safe Base64 encoding keeps the complete
button payload below Meta's 128-character limit and rejects alternate textual encodings.

`whatsapp_service.py` adds default-off actionable estimate templates, compact HMAC-bound quick-reply payloads, a signed-webhook `whatsapp_action_inbox`, and worker-side revision-fenced approval/decline transitions. The worker revalidates the originating outbound message, current consent/phone, estimate fingerprint, expiry and repair state before changing the repair. Web and WhatsApp decisions share an audit shape. A separate default-off gate selects a reviewed HTTPS merchant-QR image-header template only for a verified positive balance; the existing text template remains the fallback. New indexes are declared in the read-only lifecycle readiness plan. This branch does not submit Meta templates, change runtime configuration, send messages or deploy.

Phone replacement and WhatsApp decision commit share a short user-document identity lease. The worker acquires and refreshes the lease only for the current phone generation before the repair CAS; phone-link completion requires that no live decision lease exists. This storage fence prevents an old-phone action from committing across a concurrent phone replacement without requiring a cross-document transaction. An expired lease is recoverable after a worker interruption.


2026-12-01 local normal-bundle artifact candidate: seven public HTML documents and
separate empty app shell generated outside frontend/build. Normal startup now
validates explicit public route markers before hydration; unmarked builds retain
createRoot. Manifest inventory/checksums, metadata/reference checks and negative
tests implemented. SVG manifest loader fixes invalid logo URL caught by validator.
21 frontend suites/225 tests, normal build and8 artifact tests pass. Normal hashed
bundle browser check passed synthetic account resolution, logo load, theme toggle
and public navigation without captured errors/warnings. Local candidate records
dirty source state; release mode rejects it. CI/CD/Nginx activation and coordinated
rollback remain open. No live change or merge. See SEO validation and proof README.


2026-12-01 CI public-HTML gate prepared: existing Tests workflow now generates an
isolated candidate after the normal build, requires clean checkout/exact GITHUB_SHA,
runs artifact regressions and disposable loopback Nginx routing checks, then uploads
a separate review tarball. Staging packaging still copies ordinary frontend/build;
no candidate activation or installed helper/config change. Routing fixture covers
seven public pages, queries, slash redirects, empty private shells, static files,
URI-preserving API/Studio proxy and unknown404. It is an isolated proposed contract,
not the current live Nginx configuration. Local candidate regeneration and8 artifact
tests pass; syntax/diff checks pass. Mac has no Nginx and Docker daemon is unavailable,
so actual Nginx execution is delegated to disposable CI and remains pending.
Next: inspect exact-head CI, reconcile proposed route fixture with current staging
configuration, prepare paired config/artifact rollback and obtain activation review.


2026-12-01 staging activation packet preparation: previous PR head4bf0a9c passed
push CI46681350896 and PR CI46681372662 (PR archive uses synthetic merge SHA).
Fresh read-only staging check finds frontend/backend8646215, backend active PID166406;
no release/config change. Offline preparer validates clean CI artifact/source,
patches only known public/app routing and writes fingerprinted before/proposed
configs to OS temporary storage. Actual4bf0a9c push artifact and fresh snapshot
rehearsal passed; seven configuration regressions pass. Shared public-location
builder now canonicalises encoded public URLs without rejecting encoded Studio
paths globally. Updated isolated Nginx tests await new exact-head CI.

Existing STAGING_CD runbook now specifies paired release/config/fallback rollback,
existing deployment lock, drift checks and failure acceptance. Critical activation
prerequisite: existing CD packaging/helper must enforce the compatible public HTML
contract for future deployments, and FastAPI FRONTEND_INDEX_HTML must select the
generic shell. Review archives are not deployment releases. Full Nginx include/
backend/live rollback rehearsal and owner configuration approval remain required.


2026-12-01 compatible staging package/helper implementation (not installed):
existing mainline packaging retains the normal CSR frontend root and adds the
validated candidate at frontend/public-html. Updated existing Python helper
checks contract/source/clean flag/routes/inventory/checksums before installation
or switching. Successful compatible releases persist public_html_required in
existing active.json; future missing/legacy components are rejected. Failed
candidate recovery preserves the previous release and guard; no new lock/service.
Activation preview now selects the nested root with parent release.json exception,
and nested generic shell for FastAPI fallback. Earlier direct-root proposal is
superseded; standalone review archives are still not deployment releases.
Local7 deployment tests (including7 negative subcases) and19 Node artifact/config/
packaging tests pass; historical clean4bf0a9c CI artifact packaged and accepted by
VM validator locally. Updated CI includes nested Nginx/VM validator interoperability.
Exact-head CI pending; helper installation, actual full config checks, paired live
failure rehearsal and owner activation approval remain. No live config/deploy.


## 2026-12-02 — staging rendering activated

Owner explicitly authorised activation. Tested c18469a/run719 remains the frontend/
backend source. Reviewed helper installed; Nginx and FastAPI select nested rendered
pages/generic app shell, with compatible-package guard enabled. Actual configuration
restoration rehearsal and reactivation passed. Seven raw document/asset checks,
HTTP/API/private/Studio checks and selected live browser/mobile checks passed.
See SEO validation and STAGING_CD for fingerprints and restricted backup location.
Next: owner staging acceptance; production selection/promotion requires separate
approval. No production changes or ranking gains claimed.


## 2026-12-02 — production rendering1.4.4 verified

Owner authorised PR99 merge and production promotion with rollback. PR99 merged
at9c3f923. Production frontend now c18469a (release_20261202_version1.4.4);
backend remains0d82d7a, active PID173834 without restart/environment change.
Exact existing frontend artifact passed production-backend compatibility CI46836113783.
Seven public pages and17 assets verified; production hydration/navigation/login
checks passed. Previous frontend8646215 plus matching Nginx config and root-only
rollback script retained. Full evidence/recovery procedure: SEO validation and
ORACLE_PRODUCTION_DEPLOYMENT checkpoint below. Next: owner production acceptance,
then read-only crawl/acquisition monitoring; no ranking improvement claimed.


## Guest repair enquiries (2026-12-13, implementation branch)

`/repairs/new` now offers anonymous intake while retaining RepairNew for signed-in
customers. `backend/guest_repairs.py` inserts REQUESTED into existing repair_requests
with unverified guest_contact and no user creation, lifecycle consent or outbox send.
Admin queue/detail uses guest contact fallback. Existing auth_limits provides
persistent quotas and separate 24-hour claim capabilities; existing Mongo primary
key deduplicates guest submissions without a schema/index migration. Optional
explicit claim requires capability plus matching currently verified customer phone
and conditionally transfers the same repair to that account. Existing repair
authorization applies afterwards. Guest contact is admin-only in API responses.
Specs and verification: `specs/guest-repair-enquiries/`. This paragraph describes
source implementation; merge/staging evidence must be checked in its tasks.md.


## Nexon charger landing (2026-12-21, implementation branch)

`/nexon-ev-charger-repair` composes PublicPage, StoryImage, LifecycleRing, FAQ and
existing guest/auth request routes. Shared metadata/pre-render contract has eight
public routes; backend Studio static routing/sitemap/llms and three related article
links follow that contract. Bounded allowlisted campaign parameters survive only
the landing-to-request URL transition; no conversion tags or persistence added.
The staging
helper source accepts exactly seven legacy or eight new public routes for rollback.
Installed helper/Nginx upgrade is a pre-merge gate, not performed by this feature.
Canonical scope, evidence and rollout: `specs/nexon-ev-charger-repair/`.


2026-12-21 Nexon runtime checkpoint: owner approved and operator applied the
compatible staging helper and exact Nginx route/slash pair. PR110 merged86e5ed4;
mainline50782419162/run780 passed CI/CD. Both staging components use86e5ed4,
with active backend/process cwd and live route/browser checks verified. Staging
noindex remains. Retained seven-route rollback artifacts pass the installed helper.
See the feature validation/rollout for fingerprints and recovery; production is
unchanged. This supersedes the earlier pre-merge gate's unresolved status only.


## Approved Nexon charging-image amendment (2026-12-21, feature branch)

NexonChargingVisual composes StoryImage and canonical Logo with an owner-selected
Tata-supplied image, responsive local WebP derivatives and a decorative cable SVG.
Its image-space geometry is recorded as a reviewed exception; layout/palette/motion
roles use canonical tokens. CSS animation is initially paused in server/first-client
markup, then follows explicit pause, viewport and tab visibility; reduced motion
keeps the original image static. No JS frame timer or live telemetry. Asset source,
original/derivative hashes and attribution are in the existing visual-storytelling
manifest. Requirements/design/tasks/validation stay in the existing Nexon spec.
No backend, route, request/tracking, CMS or deployment-configuration change. Existing
eight-route staging prerequisite was already activated for PR110 (PR111 handoff).


2026-12-21 PR112 runtime: original local Nexon image, canonical-logo overlay,
pausable image-area animation and Home/Services/public-footer entry paths are now
verified on staging atd84b294/run793 for both components. Mainline50803470236 passed
CI/CD; backend active and actual cwd verified. No further host configuration change;
noindex and previous86e5ed4 pair preserved. Current evidence: Nexon validation final
checkpoint. Production is unchanged; pending production-selection controls still apply.


2026-12-21 Nexon production checkpoint: frontend d84b294 (exact staging artifact),
backend1b0a657 (prior production4fb6cbb plus only Nexon Studio delta), selected release
release_20261221_version1.6.0. Exact-pair CI50810067471 and live checks passed; backend
active PID324755/process cwd verified. Production Nginx now serves eight pre-rendered
public routes, adding only Nexon exact/slash locations. Existing generic app shell,
private/API/Studio controls and production environment remain. Retained0d82d7a .venv
still supplies the backend runtime. Canonical evidence and guarded paired rollback:
Nexon validation.md/rollout.md; automatic production deployment remains disabled.
