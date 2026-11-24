# RushX progress tracker

Last reviewed: 2026-11-12. Statuses: DONE / IN_PROGRESS / PLANNED / PARKED / BLOCKED. A status describes available evidence, not a claim of production deployment.

| Status | Work item | Evidence / next action |
|---|---|---|
| DONE | Homepage workshop hero | PR #27 merged to `repair-mvp`; deployment not independently verified |
| IN_PROGRESS | Repair workflow transparency | PR #84 is merged and staging deployment was independently verified at `b21e3277f1ac57c315936f34228a1a908bffc759`. Staging review found PR #82 had replaced the homepage closing story and the complete five-step `/how-it-works` journey instead of adding the lifecycle. `codex/restore-additive-lifecycle` restores the exact pre-PR content and appends the lifecycle after it on both pages, with regression coverage for all 12 story assets, five original steps and eight additive lifecycle stages. Focused tests and the production frontend build pass locally. Review, CI and staging reevaluation remain; production is unchanged. See `specs/repair-workflow-transparency/validation.md`. |
| DONE | WhatsApp OTP integration code | PR #26 merged to `repair-mvp`; check production runtime separately |
| IN_PROGRESS | WhatsApp lifecycle Utility templates | User configured eight production templates; screenshot showed six active and two in review on 2026-11-06. Recheck Meta status and exact template names/languages/parameters before integration |
| PLANNED | WhatsApp lifecycle backend wiring and tests | Audit `backend/services/whatsapp_service.py`, `backend/templates/whatsapp_utility_catalog.json`, outbox/worker and event triggers; avoid duplicate implementations |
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

## Customer profile production candidate — 2026-11-19

| Status | Work item | Evidence / next action |
|---|---|---|
| DONE | Customer profile, linked sign-in and saved addresses | Spec recorded in PR #68. Implementation authorized 2026-11-18 on `feature/customer-profile`: profile/address APIs, Google/WhatsApp linking, session policy, customer UI and repair snapshots implemented; local validation passed: 398 backend tests, 173 frontend tests, 116 app browser checks and 151 Storybook checks; subsequent review validation is recorded in validation.md. PR #69 review fixes address atomic session retention, guarded asynchronous saves, stale drafts/defaults, navigation matching and stable repair retries. PR #69 was merged with owner approval. Staging release `5206722` is verified; live acceptance has passed address persistence, repair snapshots and real WhatsApp sign-in. Owner confirmed on 2026-11-19 that mobile replacement/session revocation and fresh Google sign-in were tested and work; staging acceptance is complete. See `specs/customer-profile/tasks.md` and `specs/customer-profile/validation.md`. |

Production candidate selectively applies PR #69 to the live frontend baseline `1e5da33843cbbdc0a869c9fd691b343661245c15`, whose backend tree exactly matches live backend `144e1236f93b6dac1cc74aa8ce86403239f5ad1a`. Staging-only configuration changes are excluded. Candidate CI and exact-artifact owner approval remain required before production cutover. No production deployment has been performed. See `docs/CUSTOMER_PROFILE_PRODUCTION_RELEASE.md`.

## WhatsApp lifecycle production candidate — 2026-11-23

| Status | Work item | Evidence / next action |
|---|---|---|
| IN_PROGRESS | Eight-message WhatsApp repair lifecycle, actionable estimate approval, payment QR, and policy pages | Release branch `release_20261123_version1.2.0` is based on the verified production frontend/backend SHA `479d2ee1e7337bd3db46a898d7a6ffb53887a994`. It selectively includes PRs #74, #75, #76, #78 and #80; staging-only PRs #77 and #79 are excluded. Run exact-head CI, inspect its packaged artifacts, audit production Meta/configuration prerequisites, and obtain owner approval of the exact SHA before deployment. See `docs/WHATSAPP_LIFECYCLE_PRODUCTION_RELEASE.md`. |

## Charger physical details production candidate — 2026-11-23

| Status | Work item | Evidence / next action |
|---|---|---|
| IN_PROGRESS | Charger weight and longest-side length during repair booking | PR #81 merged to `repair-mvp` and staging release `817827b-549` is verified for both frontend and backend. Production candidate `release_20261123_version1.3.0` selectively applies PR #81 to the verified live production baseline `81e8226`; exact-head CI and owner approval remain required before production deployment. |
