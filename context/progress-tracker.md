# RushX progress tracker

Deployment policy agreed 2026-11-18 is recorded in `docs/DEPLOYMENT_REQUIREMENTS.md`. Staging CD is active; selected production promotion remains implementation work.

Deployment policy reviewed: 2026-11-18. Other work items retain their dated evidence. Statuses: DONE / IN_PROGRESS / PLANNED / PARKED / BLOCKED. A status describes available evidence, not a claim of production deployment.

| Status | Work item | Evidence / next action |
|---|---|---|
| IN_PROGRESS | SEO initial public baseline | Owner accepted initial public tranche on 2026-11-29. [Tasks](../specs/seo-digital-marketing/tasks.md): T001–T003 scoped completion; T004 owner-fact intake now complete: daily shop opening, free Delhi NCR pickup, address/visits, website availability and reviewer nomination confirmed. Downstream claim/profile verification and task-specific limits remain separate. GSC/GBP owner access reported; T005 IN_PROGRESS: owner sign-in enabled authenticated domain-property inspection, sampled index/canonical evidence recorded; private numeric baseline stays outside Git pending safe-retention decisions. T006 IN_PROGRESS: public PSI home/services samples recorded, independent three-run median outstanding after repeated-capture recheck; homepage field LCP 3.5 s and services field data unavailable. Canonical facts are in the strategy. [Baseline](../specs/seo-digital-marketing/baseline-audit.md): 15 sitemap URLs/20 public HTTP observations, rendered sample and signed-out enquiry boundary. [Findings](../specs/seo-digital-marketing/technical-findings.md) include broader location-copy discrepancy; no fix deployed. Private-source/outcome metrics remain unavailable; M17/M18 disabled. T007 scoped DONE: 16 unapproved candidate queries and five public provider reviews in canonical keyword register/competitor analysis; controlled ranks/volumes unknown. T008 scoped DONE: claims classified; cases/images deferred. T009/T010 IN_PROGRESS: protocol/cohort and draft page map pending approval. T012 IN_PROGRESS: owner approved serviceable-enquiry qualification; design/source feasibility recorded, organic lead attribution unavailable pending D04/D05. Exact home/services copy and mapping review packet prepared in design section 14; owner accepted copy/primary mapping and authorised implementation/merge/staging; T018 copy tranche and selected T022 staging verification DONE at 8ed7643 via run 46276960074; public frontend SHA/rendered copy verified, backend independent SSH check unavailable. Owner accepted staging visually. T015 IN_PROGRESS: authenticated GBP inspection found verified Jamia Nagar profile plus another unverified rushx entry; hours/service area absent and phone/chat edits pending. Owner confirms same-business entries and daily 08:00–22:00 staffed reception. Signage continuity, duplicate handling and pending contact review remain unresolved; hours change proposed only. Batched next steps: duplicate no-posts preflight/all-locations Ads link recorded; support/area proposals, three editorial briefs and initial report prepared. Ads targeting owner-reported Delhi NCR; read-only asset check found account All locations source with shop plus unmatched RUSH–India asset; sampled EV Charger Repair campaign shows shop only. Match second asset before duplicate cleanup; no Ads settings changed. Owner-authorised production frontend promotion DONE: release_20261129_version1.4.1 at 8689b3b, tested integration artifact/run 46288438471; live manifest and home/services verified. Backend remains active at 0d82d7a; rollback retained. Further profile changes and SEO outcomes remain separate. PR #89 merge and later scope gates remain separate. |
| IN_PROGRESS | Customer profile, linked sign-in and saved addresses | Spec recorded in PR #68. Implementation authorized 2026-11-18 on `feature/customer-profile`: profile/address APIs, Google/WhatsApp linking, session policy, customer UI and repair snapshots implemented; local validation passed: 398 backend tests, 173 frontend tests, 116 app browser checks and 151 Storybook checks; PR/CI review underway. PR #69 review fixes address atomic session retention, guarded asynchronous saves, stale drafts/defaults, navigation matching and stable repair retries. Staging acceptance follows separate merge approval. See `specs/customer-profile/tasks.md` and `specs/customer-profile/validation.md`. |
| IN_PROGRESS | Staging Google login configuration | Verified 2026-11-18. Existing staging client now includes current callback; missing settings installed securely on Oracle. Real Google login, reload, preserved repair destination, and cancellation checks pass. Next complete a fresh Google sign-in and verify callback completion and the repair destination after automatic staging deployment. See `docs/STAGING_GOOGLE_LOGIN_SPEC.md` |
| DONE | Automatic staging CD | Verified 2026-11-18. PR #65 merged; dedicated VM account and GitHub staging secrets configured. Run 44178531783 initially failed frontend checks due to Nginx traversal permissions and verified paired rollback. After installing the corrected helper, retry passed. Read-only SSH confirmed frontend and backend at 49acf600cddc29cf2caadd0d81cf25813b897b13; backend active. PR #66 records the corrected /var/www frontend path. See `docs/STAGING_CD.md` |
| PLANNED | Selected production promotion | Requirements agreed 2026-11-18 in `docs/DEPLOYMENT_REQUIREMENTS.md`; implementation pending |
| DONE | Homepage workshop hero | PR #27 merged to `repair-mvp`; deployment not independently verified |
| IN_PROGRESS | Repair workflow transparency | PR #85 restored the exact pre-PR homepage closing story and complete five-step `/how-it-works` journey; CI and automatic staging deployment passed at merge SHA `b211780c44c8978e609466fec74678786e61b1a6`. Staging review then clarified that the lifecycle belongs only after the five-step `/how-it-works` content, not on the homepage. `codex/remove-home-lifecycle` removes that duplicate homepage presentation while preserving the original closing story and adds regression coverage for the placement boundary. Review, CI and staging reevaluation remain; production is unchanged. See `specs/repair-workflow-transparency/validation.md`. |
| DONE | WhatsApp OTP integration code | PR #26 merged to `repair-mvp`; check production runtime separately |
| IN_PROGRESS | WhatsApp lifecycle Utility templates | User configured eight production templates; screenshot showed six active and two in review on 2026-11-06. Recheck Meta status and exact template names/languages/parameters before integration |
| IN_PROGRESS | WhatsApp lifecycle updates | PRs #74 and #75 are merged and deployed to staging. Owner-authorized acceptance on 2026-11-21 recorded all eight positive-balance jobs delivered on first attempt, then paused the activation, stopped the worker and restored the default-off gates. Acceptance exposed the blanket staging financial middleware blocking the two repair-payment UI mutations; a narrow activation-, heartbeat-, consent- and recipient-bound hotfix is in progress. Fresh UI-only staging acceptance is required after its CI/merge/deploy. Production remains unchanged and separately gated. See `specs/whatsapp-lifecycle-updates/validation.md`. |
| IN_PROGRESS | WhatsApp estimate decisions and merchant QR | All three Utility templates were approved and both independent gates activated on staging on 2026-11-22. Live diagnosis found Meta rejecting the original 210-character quick-reply payload with error 132005; the compact authenticated `rx2` token fixes the provider limit and passes focused regressions. Next: review/merge/deploy the fix and repeat one real estimate-button acceptance. See `specs/whatsapp-estimate-decisions/` and `specs/whatsapp-lifecycle-updates/staging-acceptance.md`. |
| IN_PROGRESS | Public privacy and data-deletion pages | PR #76 merged at `c8f4fcc`; run 507 passed and deployed both staging components at that SHA. Both login-free pages render on staging, the sitemap contains their canonical production URLs and unused Emergent/PostHog runtime tracking is absent. Production and Meta app configuration remain unchanged. See `specs/privacy-and-data-deletion/`. |
| PLANNED | Release branching transition | Audit deployed SHA, `main`, `repair-mvp`, `development`, CI, Render, rollback; do not change deploy branch yet |
| PLANNED | Parked feature inventory | Trace historical branches/commits and record dependencies, ownership, restoration strategy |
| PARKED | Legacy non-repair MVP functionality | Preserve historic code; no automatic promotion into production |

| IN_PROGRESS | RX-001 / RX-002 frontend changes | Draft PR #36 from `repair-mvp`: Book Repair CTA via design-system variant and optional charger Model. Static diff checked; frontend tests, Storybook build and CI still require execution before merge. |

| IN_PROGRESS | Public WhatsApp click-to-chat link | Feature branch `feature/whatsapp-chat-link`: public pages link to business WhatsApp number +91 8528077908 with prefilled repair enquiry. Added component test; CI/browser behavior and production deployment not yet verified. This is separate from WhatsApp Cloud API/outbox. |

## Update rules
Each meaningful PR updates affected rows, evidence links, verification date, and next action. Never mark DONE solely because a task was requested or code was drafted. Record release tag and deployed SHA only after deployment is verified. Do not include customer data or credentials.

| IN_PROGRESS | Floating WhatsApp button visual refresh | `feature/whatsapp-button-visual-final`: 56px icon-only control, classic green background, white 32px icon, fixed 24px from bottom/right. CI pending; not deployed. |

| IN_PROGRESS | Exact WhatsApp brand green correction | `feature/whatsapp-exact-brand-green` from PR #44 merge: RGB token channels `37 211 102` mapped through Tailwind to exact `#25D366`. Playwright checks computed colour in both themes at all four configured widths, plus approved geometry, icon, shadow and hover. CI verification pending; production deployment held. Previous uncorrected 1.0.2 artifact must not be deployed. |

CI first run: exact colour and geometry assertions passed; all eight new cases caught computed `box-shadow: none` from the ambiguous arbitrary shadow class. Map the unchanged shadow token through a named Tailwind shadow utility and rerun all checks. Production remains on hold.

CI second run: shadow assertions passed; icon assertions exposed `.rx-public a { color: inherit }` overriding the link foreground. Apply the existing white semantic colour directly as SVG fill, preserving the approved icon colour across themes. Rerun full CI; deployment remains held.

| IN_PROGRESS | Approval-gated Oracle frontend CI/CD | `feature/oracle-frontend-cicd-approval`: manual release-branch workflow, GitHub production environment gate, non-root SSH deployment, staged build and backup/rollback. Requires review, CI, environment protection and VM account setup; no deployment performed. |

| IN_PROGRESS | Growth Studio blog, robots.txt, llms.txt, sitemap | `feature/growth-studio-seo` from `repair-mvp`: server-rendered `/blog`, posts, Studio pages at any address, `/sitemap.xml`, `/llms.txt`, `POST /api/revalidate`, static `robots.txt`. Studio publishes reach the sitemap and llms.txt through the update route. Verified 2026-11-12: `backend/tests/test_studio_cms.py` and `test_seo_files.py` pass locally (Python 3.12); evidence and CodeRabbit resolutions in PR #51 (https://github.com/izafar22/voltx/pull/51); CI pending. Not deployed: needs frontend + backend release, `CMS_REVALIDATE_SECRET` and the Nginx change in `docs/STUDIO_CMS.md`, then Studio's Check my website. |

| IN_PROGRESS | WhatsApp repair form layout hotfix (post-1.0.4) | `hotfix/whatsapp-consent-grid-layout` restores the prior two-column grid for the disabled Coming Soon checkbox/label after the 1.0.4 production screenshot showed severe text wrapping. Preserves `whatsapp_opt_in: false`. JSX regression assertion updated; unit tests/build and rendered layout intentionally not run at preparation time. PR review and release approval pending. |

| IN_PROGRESS | RushX 1.0.6 checkbox alignment hotfix | `hotfix/whatsapp-checkbox-alignment-1.0.6`: screenshot after 1.0.5 showed disabled WhatsApp checkbox lower than label. Remove `mt-1` and apply `self-start`; keep grid and consent opt-out. DOM regression assertion added; tests, CI and browser rendering not yet verified. Merge/release/deploy require separate approval. |
## 2026-11-22 — continuous staging WhatsApp follow-up

- Prepared an explicit continuous-staging lifecycle gate; the existing bounded
  1–120 minute acceptance window remains the default.
- Added a fail-closed exception for an operator-reviewed sole-proprietor merchant QR
  hosted under the isolated staging payment-asset path. Production behavior is unchanged.
- Submitted the actionable estimate, estimate-declined and balance-due QR Utility
  templates to Meta; all three were pending at the time of submission.

## 2026-11-23 — repair booking physical details

- IN_PROGRESS: `feature/charger-physical-details` adds required charger weight (kg)
  and longest-side length (cm) fields to the booking form. The API fields remain
  optional for existing clients and records. Focused frontend validation/payload
  tests (14) and backend persistence/bounds test (1) pass; the production frontend
  build also succeeds. PR review and staging acceptance remain; not deployed.

## 2026-11-28 — owner-approved branching policy provenance

The owner explicitly approved the permanent cross-workstream branching policy in this chat, effective 2026-11-28. Its sole normative wording is in [the canonical workflow rules](ai-workflow-rules.md#2-branch-discipline), referenced by AGENTS.md. This documentation change does not alter merge, CI/CD, branch-protection or deployment controls.


## 2026-11-30 — SEO recovery checkpoint

Selected copy is production-verified; see SEO validation and current tasks
checkpoint. PR #91 checks passed after rerun; the intermittent existing limiter
issue is disclosed, not fixed. Owner city-search observations remain unverified
rank evidence. Next review: existing SEO design section 15 proposes RushX site-name
metadata and canonical-mark favicon; implementation/publication not yet activated.

## 2026-11-30 — owner-selected favicon

T017 favicon-only tranche: canonical square RushX symbol converted to 96×96 PNG
and linked from frontend static head on feature/rushx-favicon. No site-name schema
or Studio backend change selected. Validation and PR evidence in existing SEO
spec; not yet merged or deployed.


## 2026-11-30 — NCR visibility research

PRs #91/#92 merged; favicon integrated, production promotion not performed.
City research shows varying sampled results; location is Bhagalpur, so controlled
NCR ranks remain unavailable. Existing SEO design section 16 proposes named-city
pickup copy and /services secondary mapping for owner review. Evidence distinguishes
RushX from similar .in.net domain; no city pages or profile changes implemented.


2026-11-30: owner expanded SEO acquisition objective to Delhi/NCR, Noida, Greater
Noida, Faridabad, Gurugram and near-me. Canonical primary-v2 register updated;
new mapping/copy proposals are SEO design section 17. Owner screenshot confirms
Noida page-2 appearance with personalisation/location limits. No rankings
guaranteed and no website/account changes performed in this planning update.


2026-11-30 NCR copy implementation: owner approved SEO design section 17 and
/services mapping. Existing services pickup copy/coverage FAQ and internal link
implemented in PR #93; frontend 20 suites/209 tests and production build pass.
Exact-head CI/review pending; no merge or release performed. Fixed-city ranks
and organic lead attribution remain incomplete; no ranking gain claimed.


2026-11-30: PR #93 merged at f3bff3f; Tests/deploy-staging run 46363226747
passed. SSH confirms both staging components at that revision, backend active.
Deployed services/FAQ, mobile 375px overflow, link, metadata, login boundary and
canonical-derived favicon checks passed. See SEO validation checkpoint. Selected
NCR copy/icon staging verification complete; production not promoted in this task.


2026-11-30 production: owner-authorised frontend release_20261130_version1.4.2
at f3bff3f now serves approved NCR copy/FAQ/link and RushX favicon. Exact tested
artifact/manifest/icon and public pages verified; backend remains active at
0d82d7a/PID143931. Rollback frontend 8689b3b retained. Existing SEO validation
contains evidence; no Google recrawl or ranking gains inferred.


2026-11-30 GSC follow-up: indexed home/services self-canonicals verified, but
latest production asset ingestion not established. Performance chart ends 28 Nov,
so release impact unavailable. Current rank protocol reflects ten primary-v2
targets; city-specific configuration remains unresolved. No index request or
account/website change; private counts remain outside Git.


2026-11-30: owner-approved GSC indexing requests for home and /services accepted
into priority crawl queue. This does not establish refreshed content or better
rankings. Existing SEO validation/tasks preserve evidence; next read-only check
will compare stored crawl/asset freshness without repeatedly submitting URLs.


2026-11-30 process-led homepage preview: owner approved exact title/snippet,
compact process summary and visible-address snippet exclusion. Implementation
prepared on feature/rushx-process-search-preview; 210 frontend tests/build and
local mobile/metadata/link checks pass. See SEO design section 18/validation.
No new production or GBP change; Google display/recrawl not guaranteed.


## 2026-11-30 — process-led homepage production checkpoint

PR #96 merged at 86462158127987fd7b58155bdbaef7b25d9bb119. Owner accepted
staging and explicitly authorised production promotion. Frontend
release_20261130_version1.4.3 now serves that exact CI artifact; public asset
identity and rendered homepage/process link verified. Backend remains active at
0d82d7a53c07b2fb3dcde4b2943dd2fcc205e9c1, PID 143931. Previous frontend
f3bff3f retained for rollback. See existing SEO validation/tasks checkpoint.
Google recrawl/snippet selection and acquisition outcomes remain unverified.

## 2026-11-30 — visit contacts and legitimate link evaluation

Owner selected public call/WhatsApp links in the existing visit section.
feature/visit-contact-links reuses the existing chat URL and public number,
retaining data-nosnippet and process-led metadata. SEO-T016 initial legitimate
link/citation evaluation is in the existing SEO spec's backlink-strategy.md;
actual backlink inventory and placements remain unverified. No outreach,
submissions, paid tools, merge or deployment authorised in this tranche.


## 2026-12-01 — three-city acquisition checkpoint

Owner reaffirmed Noida/Faridabad/Gurugram organic objective. Existing SEO design
section 20 sequences measurement, listing/contact verification, genuine link
opportunities and approved content. GSC Links report inspected read-only; no
external-link inventory available in displayed sections. No city ranks inferred.
Services/FAQ already covers actual pickup cities; no cloned city pages added.
PR #98 contact-link CI passed before documentation follow-up; no merge/deploy.


2026-12-01 owner-selected address display: shorten the full public address in
the visit section and matching FAQ to “C-29/184, behind Zakir Nagar Post Office,
New Delhi Delhi 110025.” Preserve data-nosnippet and existing contacts/hours. This is
website display wording, not a shop relocation or Business Profile edit.
Implemented within PR #98; merge/deployment remain separately gated.


2026-12-01 subsequent owner override: remove data-nosnippet from visit/contact
section, making its content eligible for Google snippets again. Corrected full
address: C-29/184, behind Zakir Nagar Post Office, New Delhi Delhi 110025.
This supersedes earlier exclusion acceptance for this section; process-led
metadata remains. Google selects final wording. No Business Profile edit.


## 2026-12-01 — local acquisition execution packet

Fresh GBP read-only check confirms delayed phone/chat and empty service areas;
saved daily hours correct. Existing SEO local-seo.md contains exact five-city
proposal and support-preparation gates. Rank protocol has a reproducible manual
pilot proposal and unactivated tool candidate; local observer/provider validation
needed. Existing backlink strategy adds two named EV editorial candidates and
unsent pitch; EB01 is next technical-review draft. Directory existence unverified
after inconclusive/blocked lookups. No new live changes or completed city ranks.


2026-12-01 authorised support attempt: Google troubleshooter reports phone
Rejected while manager still shows Pending. India phone appeal prepared, not
submitted; prior-review history required and profile compliance not certified
because Care Services signage remains. Exact continuation in SEO local-seo and
validation. No contact approval or support-case creation claimed.


2026-12-01 AEO/GEO audit: existing public crawler endpoints reachable; wildcard
robots policy allows public content. Main SPA initial HTML lacks service answers,
while blog is server-rendered. Potential non-JS retrieval limitation, not proof
of Google rendering failure. Existing SEO technical-findings/design section 21
records audit and ordered rendering/content/identity/reference/measurement work.
No code, crawler policy, live account, new metric automation or deployment change.


2026-12-01 readable-public-HTML design: existing SEO design section 22 recommends
a local build-time /services rendering proof reusing React components, deterministic
hydration and separate generic app shell. Live Nginx public-route fallback inspected
read-only; configuration/rollback dependency explicitly included. No renderer,
startup, application, server configuration or release change implemented. T011
design prepared; T017 local proof awaits exact scope acceptance. Documentation
diff check passed; unchanged application tests not rerun for this design.


2026-12-01 owner-authorised local rendering proof: /services body generates
readable HTML from ServicesStory and shared metadata; HTTP checks and local
browser hydration complete without captured errors. Existing 210 frontend tests
and normal build pass. Prototype isolated outside deployment pipeline; full public
shell/theme/auth and cross-page parity remain open (not deployment-ready).
See existing SEO validation and frontend/scripts/public-html-proof/README.md.
No hosting/backend/startup change or production deployment.


2026-12-01 full local public-shell proof: seven routes now share actual PublicPage
and providers, with synthetic loopback auth only. Anonymous HTML, delayed account
transition, theme restoration/toggle, mobile menu/FAQ and direct lifecycle controls
verified locally; 211 frontend tests/build pass. Optional deterministic theme
initialisation added, normal startup unchanged. Existing SEO validation records
remaining protected-route, routing/artifact and deployment gates. No live change.


2026-12-01 real-app local integration: shared AppFrame preserves actual providers/
Toaster; proof client mounts real App. Public hydration, signed-out booking/login,
client-only shell reload, synthetic customer form entry and503 retry boundary
verified. 211 frontend tests/normal build and proof HTTP checks pass. Prototype
compiler env error fixed locally; no secrets inherited. SEO design section23
contains artifact/routing/coordinated rollback plan. Normal pipeline still CSR;
no live routing/environment/deploy change. Release activation implementation open.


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


2026-12-01 CI evidence: run46633147151 passed for implementation head
93faff3b93b638f61fbae8d018d80459e4dafac7. Frontend21 suites/225 tests,
8 artifact regressions, normal build, isolated Nginx routing and existing backend,
public browser and Storybook gates passed. Review archive uploaded separately;
deploy-staging skipped. No live activation. This evidence identifies the tested
implementation SHA; later documentation-only commits have their own CI status.
https://github.com/izafar22/voltx/actions/runs/46633147151

Read-only current staging site inspection confirms root
/var/www/rushx-staging/staging, public regex fallback to index.html, API prefix
proxy preserved, blog/sitemap/llms backend ownership and generic named backend
fallback. Preserve existing global X-Robots-Tag noindex/nofollow/noarchive, isolated
payment asset alias, blocked docs prefix and proxy snippets during any activation.
The isolated routing fixture is a proposed subset, not a drop-in live configuration
or proof of actual FastAPI/Studio/auth behavior. No system configuration changed.
Next: prepare paired artifact/config activation and rollback against this snapshot;
review/explicit staging configuration approval still required before live switch.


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


2026-12-01 packet verification complete: push CI46684451465 passed implementation
SHAe1ffdeca069c0e391e59423a25cc7a705996b088, including225 frontend tests,
15 artifact/config checks, shared public-location Nginx checks, backend, public
browser and Storybook gates. Review archive uploaded; deployment skipped.
https://github.com/izafar22/voltx/actions/runs/46684451465
Read-only running-process lookup confirms current backend FRONTEND_INDEX_HTML is
/var/www/rushx-staging/staging/index.html (only that variable inspected/output).
Paired rollback must restore that selection as well as config and release link.
No live mutations. Next engineering task: compatible staging-release packaging and
existing helper validation before configuration activation; full included-config/
real backend/paired staging failure rehearsal remains. Later docs-only head CI
is separate from the verified implementation SHA above.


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


2026-12-01 compatible-package verification: push CI46690589635 passed implementation
SHA2687d69498aa89d3989f4ea45665ef5791304bf9. Seven staging deployment tests,
19 artifact/config/packaging checks, real generated-component Python-validator
interoperability, nested Nginx/release.json routing, frontend225 tests/build,
backend and public browser/Storybook gates passed. Deployment skipped.
https://github.com/izafar22/voltx/actions/runs/46690589635
No live helper/config/release changed. Read-only installed-helper fingerprint is
c38a22c4f956c1bd378c2aeb908a8dcdfd9851b5e56442deb4a15bf59126074c,
matching origin/repair-mvp's previous helper. Reviewed new helper fingerprint is
82fc5604029f08116d08934f29f3d6ea713f9d71a1f7eff2cc8afa621f1542ac.
Runbook adds helper-only upgrade preserving existing keys/sudoers/environment;
rerunning the broader installer would overwrite those files. Next: review/merge
scope, approved helper-only installation, then exact compatible staging release
and separately approved paired configuration activation/rollback rehearsal.
Later documentation-only head CI is separate from the implementation evidence.


2026-12-01 owner explicitly authorised merging PRs97 and98. PR97 merged into
repair-mvp at12c8bb5b964bf545afbb0eeac49189e170f80670. PR98 reconciles the
three overlapping documentation appendices, preserving production1.4.3 evidence
before later checkpoints. No application/deployment source changed during
reconciliation. Fresh CI must pass before the authorised PR98 merge; automatic
staging CD follows. No helper installation or rendering activation authorised
by the merge request. Production remains unchanged.


## 2026-12-02 — PR97/98 merged and staging verified

PR97 merged at12c8bb5; PR98 atc18469a. Post-merge run46696464973/run719
passed CI and automatic staging deployment. Read-only SSH/HTTPS confirms both
components atc18469a, active backend, matching70-file rendered component and
preserved CSR root. Detailed evidence: SEO validation checkpoint of this date.
Next: owner staging UI acceptance, then reviewed helper-only installation and
separately approved paired rendering activation/rollback. Old helper and live
routing remain unchanged; no production changes or ranking gain claimed.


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


## 2026-12-03 — owner-approved homepage search wording

Owner approved restoring the homepage title **Transparent EV charger repair in Delhi NCR | RushX** and description **RushX assesses your EV charger, explains the findings and quotation, and seeks approval before repair—with clear progress updates throughout the repair lifecycle.**. This supersedes the earlier homepage metadata selection only. Shared route metadata supplies both React and pre-rendered public HTML; the static fallback head matches. Existing process summary, visit/contact details and snippet eligibility remain intact. Google may rewrite search results; no ranking outcome is claimed. Implementation is on feature/seo-transparent-homepage-title from fetched origin/repair-mvp at 9c3f923. Merge and production promotion require separate approval.


### 2026-12-03 — owner-approved vehicle focus

Owner accepted: “RushX assesses and repairs chargers for electric scooters, e-rickshaws and cars, subject to technical feasibility.” Homepage/Services copy and Services metadata now focus on these categories; truck section removed from public marketing. This supersedes earlier commercial truck copy, not the historical owner-reported capability. Historical requirements/research evidence is retained; truck targeting is deferred, outside current acquisition priorities. No application booking eligibility or technical acceptance policy changed. Included in PR #101; merge/deployment approval remains separate.


## 2026-12-03 — owner-approved Home navigation

Owner approved a visible Home link first in the public navigation, shared by desktop/mobile. Existing NavLink styling supplies the active indicator; Home uses exact-root matching. Existing logo-to-home and menu-close behavior retained. Shared footer list also includes Home consistently. No route, booking/auth or metadata changes. Branch feature/public-home-navigation from latest fetched origin/repair-mvp at cbcabb2; merge and production promotion remain separately gated.


### 2026-12-03 — navbar booking action

Owner explicitly selected replacing only the navbar Track a repair link with Request a repair, pointing to existing /repairs/new. Sign In/My account and footer tracking link retained. Shared desktop/mobile menu closes on selection; existing login/booking destination handling reused. Included with Home navigation in PR103. No auth or repair API change.


## 2026-12-03 — PR101 production release1.4.5 verified

Owner authorised promoting PR101. Frontend now cbcabb2 (release_20261203_version1.4.5)
from the exact staging run736 artifact, checked with unchanged production backend
0d82d7a in compatibility CI46970021489. Backend active PID173834, unchanged.
Seven public pages/17 assets/12 links and approved metadata/category wording verified.
Previous rendered frontend c18469a retained; guarded rollback preflight passed.
Full provenance, hashes, limits and recovery: SEO validation checkpoint2026-12-03.
No Nginx/backend/data/provider changes or ranking outcome claimed.


## 2026-12-04 — owner-approved matching Services title

Owner explicitly requested /services use the same title as homepage: **Transparent EV charger repair in Delhi NCR | RushX**. Shared route metadata supplies React document/Open Graph and pre-rendered HTML titles. Services description/content remain unchanged. This supersedes prior unique-title preference for these two routes only; Google can select different search wording. Branch feature/services-transparent-title originates from fetched origin/repair-mvp at80e4301. Merge and deployment remain separately gated.


## 2026-12-13 — guest repair enquiries

Owner authorized guest submission without account creation, optional account access
afterwards, requirements/design/tasks, CI-gated PR merge into repair-mvp and automatic
staging CD. Production promotion is not part of this scope. Branch
feature/guest-repair-enquiries starts at fetched origin/repair-mvp 2872011.
Existing queue/auth/limits reused; guest contact remains unverified and automated
WhatsApp disabled. See specs/guest-repair-enquiries/tasks.md for actual tests and
merge/deployment state. No conversion improvement or live customer submission claimed.


Guest enquiry release gate: PR106 merged dacea85 only after both exact-head CI
runs passed. Post-merge49014343191 caught intermittent concurrent first-bucket
quota rejection in the new real-Mongo test; staging deployment skipped, previous
2872011/run754 remains active (SSH verified). Follow-up fixes bounded quota retry
without weakening limits; see guest-repair-enquiries/tasks.md. No production change.


2026-12-13 guest enquiry staging verified: PR107 merged017411c; integration
49015892913/run766 passed CI/CD, SSH confirms both components and active backend.
Live guest form verified at375/1280; validation-only checks wrote no enquiries.
Owner subsequently requested removing vehicle/city fields. Shorter guest form
omits both; API makes legacy fields optional, preserving existing rows/retries.
Admin label handles missing city. See guest-repair-enquiries specs/tasks.
Production remains unchanged; amended release verification pending.


## 2026-12-21 — Nexon EV charger repair landing

Owner requested complete public landing implementation; source branch
`feature/nexon-ev-charger-repair` starts at fetched `origin/repair-mvp`
`acdce93f1ab582c6d427e43c1ae56443e59cc808`. Existing harness/specs, rendering,
request flow and visual components reused. See `specs/nexon-ev-charger-repair/tasks.md`
and `validation.md` for actual checks, performance limits and deployment gates.
Read-only inspection found installed staging helper still validates seven routes
and Nginx lacks the new exact route. Do not merge before an approved compatible
helper/config rollout. No campaign edits, live data writes, provider sends, merge
or production deployment performed. Production retains its independently selected
backend; this feature does not authorize promoting unrelated backend changes.

Nexon checkpoint: draft PR110 targets repair-mvp; full local browser204, frontend228,
focused backend30, artifact21 and staging-helper8 checks passed. Final local
Lighthouse LCP4.1s misses target, CLS0; INP and conversion attribution unverified.
CI remains a separate gate; no draft auto-review approval or deployment claimed.

Nexon CI remediation: existing robots test required its explicit public-route
fixture to include the landing. Private-route protections remain unchanged;
37 focused backend tests now pass. Superseded documentation-head CI cancelled;
full corrected-head CI must pass before publication.


## 2026-12-21 — approved Nexon staging activation and PR110 merge

Owner approved staging helper/Nginx changes after the live deployment blocker was
reviewed, retaining existing merge authorization. Prerequisite applied under the
existing CD lock with root-only backup, Nginx syntax/reload, existing-route/API
smoke checks and rollback preflight. Exact hashes and recovery are in the feature
rollout. PR110 merged to repair-mvp at86e5ed457e183bcb9288ca8455c3915e9ad7da94.
Mainline run50782419162 now governs automatic staging rollout; final verification
will be recorded in the feature validation. Production was not changed.
Dedicated staging release-check SSH returned publickey denial; authorised operator
SSH remains available for independent read-only component/service verification.

Final Nexon staging checkpoint: mainline50782419162/run780 passed test+deploy.
Frontend and backend both86e5ed4, active backend PID1038198 and actual process cwd
verified through operator SSH. Live HTML/discovery/assets/redirects and375/1280
light/dark guest-navigation/axe checks passed; staging noindex preserved. Installed
helper validates retained acdce93/run769 rollback and new eight-route artifacts.
Canonical evidence: specs/nexon-ev-charger-repair/validation.md final checkpoint.
Next: owner staging acceptance, then separately approved selected production release;
performance/INP and attribution follow-ups persist. No production changes performed.


## 2026-12-21 — approved Nexon original image / RushX logo

Owner approved the original Tata charging image with canonical RushX logo overlay,
matching existing blog treatment, and subtle charging pulse after local preview.
Implementation branch feature/nexon-branded-charging-image starts at latest fetched
origin/repair-mvp86e5ed4; unrelated PR111 staging checkpoint branch preserved.
Local same-origin responsive images, explicit image credit, existing Logo/StoryImage,
pausable CSS/SVG motion, visibility/reduced-motion support and static SSR reused.
Canonical approval/design/tasks/evidence: specs/nexon-ev-charger-repair/.
This tranche is not deployed; prior PR110 merge approval does not authorise a new
merge or production release. No provider sends, live-data changes or Ads edits.

PR112 scope amended at owner request: make Nexon reachable through a Home service
card, early Services category navigation and permanent public footer link. Existing
low-page text links are replaced; main-nav labels, other service anchors and repair
intake remain unchanged. Existing navigation/browser coverage extended; updated CI
required for this source. No live change or merge approval inferred.

PR112 review fixes: preserve the official original JPEG as a reviewed local master
for the existing offline encoder (quality84, no upscaling), and observe actual
photo/SVG visibility rather than caption/control wrapper. Encoder13-asset rehearsal,
master-hash228-unit, Nexon20-browser and artifact21 checks/build passed. Updated
full head CI remains the gate; no live configuration or deployment change.

PR112 footer image notice corrected: AI-generated scenes are identified without
mislabeling the separately credited original Tata image. Source/master, image-area
visibility and in-site entry paths remain covered by the combined checks. No live
change; latest-source CI must be verified before merge.


## 2026-12-21 — owner-authorised PR112 merge

Owner explicitly approved merging PR112 after its final-head CI passed and both
review findings were fixed/resolved. PR112 merged to repair-mvp at
d84b294e0a80362e0938cde62f501c556c971626. Mainline50803470236 is running and
automatic staging rollout must be verified before claiming this update live.
Existing PR111 staging handoff is reconciled against that integration revision,
preserving both PR110 activation history and PR112 image/navigation records.
Production is not included in this merge approval and remains unchanged by this task.

PR112 final staging checkpoint: mainline50803470236/run793 passed test+deploy.
Both frontend and backend d84b294, active backend PID1042023 and process cwd verified
through operator SSH; dedicated checker still denied publickey and was not modified.
Live raw metadata/assets/discovery/redirect/private routes and375/1280 light/dark
photo/logo/motion + Home/Services/footer link clicks passed. Noindex retained;
previous86e5ed4/run780 pair retained and helper-validated. Canonical evidence and
recovery: Nexon validation/rollout latest checkpoints. No production change, enquiry
submission or WhatsApp send. Next: owner staging acceptance, then separately approved
production selection; existing performance/INP and attribution tasks remain open.


## 2026-12-21 — Nexon production1.6.0 verified

Owner explicitly authorised production promotion. Exact staging frontend d84b294/
run793 plus production-selected backend1b0a657 passed CI50810067471 and are live.
Backend selection adds only Nexon Studio discovery/routing on prior4fb6cbb; unrelated
staging lifecycle changes excluded. Operator SSH verified frontend/backend paths,
active backend PID324755 and actual process cwd; raw HTML/assets/discovery, protected
routes and 375/1280 light/dark browser checks passed. Production indexability and prior pair preserved;
guarded paired rollback preflight passed. No migrations/test enquiries/provider
sends or Ads edits. Automatic production deploy remains false. Canonical evidence/
recovery: specs/nexon-ev-charger-repair/validation.md and rollout.md. Next: owner UI
acceptance, existing performance/field-INP/attribution and crawl/acquisition follow-up.
