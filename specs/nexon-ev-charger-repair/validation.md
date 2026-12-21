# Implementation and validation — 2026-12-21

## Original PR110 scope and evidence (historical)

New public route `/nexon-ev-charger-repair`, exact requested title/description/H1,
eight symptom cards, compatible equipment, qualified repair/replacement guidance,
existing lifecycle, six-city coverage, seven FAQs and request/WhatsApp conversion
actions. Existing brand/public shell, responsive concept imagery, auth/guest form,
footer/contact facts and persistent harness reused. No dependency or schema changes.
No manufacturer authorisation, model-wide support, rates, savings or repair results
are invented. Image is visibly disclosed as a concept. Warranty users are directed
to Tata/dealer/installer first. Owner technical-content acceptance remains required.

Metadata and full content are present in the eight-route pre-rendered artifact,
including canonical, Open Graph, indexable meta, BreadcrumbList, Service and visible
LocalBusiness facts. Existing WebSite markup remains. Backend adds sitemap/llms
entry and relevant links after original published article HTML for three reviewed
slugs. No live CMS content changed. Local parse validation is not a Google rich
results test; no ranking, indexing or Ads approval claim is made.

## Ads readiness and limits

The hero matches Nexon charger-fault intent. Mobile CTAs lead to existing guest
intake without registration, or the existing WhatsApp number. Only bounded supported
ad identifiers/UTMs survive the direct landing-to-request URL transition. Unknown
parameters are excluded; nothing is sent to WhatsApp, stored or emitted as an event.

Source inspection found no existing conversion-tag adapter. No new tag, click-as-lead
event or duplicate listener is added. Existing successful submission confirmation
remains separate from a click, but attribution through later login/backend intake
and Ads success reporting are **not implemented or verified**. A separately reviewed
consent/measurement task is needed before claiming measured Ads conversions.
No campaign edits, successful live enquiry tests, provider sends or live data writes.

## Executed checks

- Production frontend build: passed (CRA compile/lint path; no standalone lint script
  is configured). No lockfile or dependency changes.
- Frontend unit suite: 22 suites / 228 tests passed.
- Public HTML artifact/config/packaging checks: 21 passed, including eight-route raw
  title/H1/canonical/robots/schema and targeted Nginx delta generation.
- Staging deployment regression suite: eight passed, including seven-route rollback
  and rejection of an injected unapproved route; checksums/inventory remain strict.
- Backend focused suite: 37 passed (new landing, Studio and crawler/robots tests), mocked
  public data; no connection to live customer storage.
- Full existing browser regression: **204 passed** (including the 16 new checks).
- New browser checks: 16 passed across 320/375/768/1280 widths, light/dark, native
  keyboard FAQ, axe WCAG A/AA checks, metadata/schema, internal links, guest navigation,
  ad parameters and WhatsApp destination. Full regression/CI results recorded below.
- Production-bundle rendered-candidate hydration: HTTP200 at375/1280, exact H1,
  parameter-preserving CTA, no overflow, captured JS/hydration errors empty. Screenshots
  visually inspected. External fonts blocked in that isolated screenshot check.
- Oracle deployment shell regression was attempted on macOS and stopped with
  `Live target outside managed releases` in its Linux-specific temporary-path fixture.
  No live target was involved. The unchanged Linux-only check is delegated to CI;
  do not count the local attempt as passed.
- `git diff --check`: passed. No valid form submission or external message was sent.

## Performance observations and unresolved targets

Local Lighthouse12.8.2, Playwright Chromium, default simulated mobile throttling,
GET-only pre-render proof behind a local gzip proxy; results are lab diagnostics,
not deployed/field Core Web Vitals. Initial compressed landing run: performance81,
accessibility100, best-practices96, SEO100; LCP4.1s, FCP1.9s, CLS0, TBT210ms.
Same setup homepage: performance81, LCP4.8s, CLS0, TBT90ms. Uncompressed diagnostic
LCP10.4s is not used as deployment evidence. Anonymous auth/me401 accounts for the
best-practices console warning; browser tests captured no page exceptions.

**LCP target≤2.5s remains unmet in the local simulated run.** CLS target≤0.1 passed
in that run. INP≤200ms is unverified: navigation TBT is not INP; real-user observation
is needed. Shared render-blocking Google font requests and the existing eager app
bundle contribute to delay. A scoped self-hosting experiment retained LCP4.1s and
was removed because improvement was not established. No unrelated font/bundle
architecture was changed. Verify compression/caching and repeat measurements on
approved staging/production release, then prioritise shared critical-path work.
Final implementation rerun: performance78, accessibility100, best-practices96,
SEO100; LCP4.1s, FCP1.8s, CLS0, TBT320ms. The earlier81 score is a separate run,
not the final score. [Machine-readable lab summary](performance-lab-2026-12-21.json)
records final tool/settings/metrics. Performance targets and Google Ads conversion
readiness are not certified as passed.

## Deployment status

PR110 merged and staging deployed on2026-12-21 after the owner-approved
helper/config prerequisite in [rollout.md](rollout.md). See the final checkpoint
below for current verification; earlier CI-pending paragraphs are dated preparation.
Staging noindex must stay; production header/robots must be verified after an approved
release. Preserve the separately selected production backend and paired rollback.

## Modified files

- `backend/services/studio_cms.py`
- `backend/tests/test_nexon_landing.py`
- `backend/tests/test_seo_files.py`
- `context/architecture.md`
- `context/progress-tracker.md`
- `docs/STAGING_CD.md`
- `frontend/e2e/nexon.spec.cjs`
- `frontend/e2e/playwright.config.cjs`
- `frontend/scripts/build-public-html-candidate.cjs`
- `frontend/scripts/prepare-public-html-staging.cjs`
- `frontend/scripts/prepare-public-html-staging.test.cjs`
- `frontend/scripts/public-html-artifact.cjs`
- `frontend/scripts/public-html-artifact.test.cjs`
- `frontend/scripts/public-html-proof/render.jsx`
- `frontend/src/App.js`
- `frontend/src/lib/repairCampaign.js`
- `frontend/src/lib/repairCampaign.test.js`
- `frontend/src/pages/public/NexonChargerRepair.css`
- `frontend/src/pages/public/NexonChargerRepair.jsx`
- `frontend/src/pages/public/PublicPage.jsx`
- `frontend/src/pages/public/metadata.js`
- `frontend/src/pages/public/storytelling/LifecycleRing.jsx`
- `frontend/src/pages/public/storytelling/StoryPages.jsx`
- `scripts/deploy-staging.py`
- `scripts/test-staging-deploy.py`
- `specs/README.md`
- `specs/nexon-ev-charger-repair/design.md`
- `specs/nexon-ev-charger-repair/performance-lab-2026-12-21.json`
- `specs/nexon-ev-charger-repair/requirements.md`
- `specs/nexon-ev-charger-repair/rollout.md`
- `specs/nexon-ev-charger-repair/tasks.md`
- `specs/nexon-ev-charger-repair/validation.md`
- `specs/seo-digital-marketing/tasks.md`

## PR / CI checkpoint

Draft [PR110](https://github.com/izafar22/voltx/pull/110) targets `repair-mvp`,
base re-fetched and verified unchanged at acdce93. Code commit13e1b67 has both push
and pull-request CI running. Full exact-head CI results must be checked before any
merge; this document does not claim unfinished jobs passed. CodeRabbit explicitly
skipped the draft; no independent approval is recorded.
PR jobs do not deploy; integration merge automatically deploys staging and remains gated.

Initial CI13e1b67 caught the existing robots test's seven-page PUBLIC fixture.
Added the new public route explicitly; private-route assertions and robots rules
remain unchanged. Focused backend coverage now includes that crawler regression.
The original failed CI is not presented as passed.


## Final approved staging checkpoint — 2026-12-21

Owner approved the staging helper/Nginx update after the merge-readiness blocker
was reported, retaining prior PR110 merge authorization. The exact reviewed update
was applied with root-only backups, existing CD lock, atomic writes, full Nginx test,
reload, existing-public/login/API checks and configuration rollback preflight.
Hashes/recovery are in rollout.md. No environment, account/key, production or
provider setting was changed.

PR110 merged into repair-mvp at **86e5ed457e183bcb9288ca8455c3915e9ad7da94**.
[Mainline CI/CD50782419162 / run780](https://github.com/izafar22/voltx/actions/runs/50782419162)
passed **both test and deploy-staging jobs**. Actual checks: backend495 passed,
2 skipped; frontend22 suites/228 tests; public browser204; Storybook163;
build, artifact/config/package and disposable Nginx checks passed.
CodeRabbit subsequently reviewed head9731cef, generated no actionable comments,
and reported a successful check; no unresolved review threads existed at merge.
The earlier draft-skip statement above describes only the initial checkpoint.

Authorised operator SSH independently verified:

- Frontend: `/var/www/rushx-staging/cd-releases/86e5ed457e183bcb9288ca8455c3915e9ad7da94-780`.
- Backend: `/opt/rushx-staging/cd/releases/86e5ed457e183bcb9288ca8455c3915e9ad7da94-780/backend`.
- ActiveState=active, MainPID=1038198; `/proc/<pid>/cwd` matched that backend directory.
- Active metadata source86e5ed4, run780; previous frontend and backend acdce93/run769 retained.
- Public HTML manifest SHA256:ef64d5e1c0172ed315d6c2a786af275a2f980cdda65ddb6ace13da3f2af9648b.
- Installed helper validated the actual new eight-route and retained old seven-route
  artifacts. Full live `nginx -t` passed after deployment.

The dedicated staging release-check account returned publickey denial; it was not
reconfigured. The component evidence above came from the already authorised operator
SSH path, not an assumption from the failed restricted check.

Live read-only HTTPS checks passed: new raw HTTP200/title/H1/canonical/meta/three-node
schema/sevenFAQs; slash308 preserving synthetic query; all seven previous public
routes; home/services inbound links; sitemap/llms and all three related article
links; five referenced same-origin assets; private generic shells; anonymous auth401;
unknown-path404. `X-Robots-Tag` retains staging noindex.

Live browser checks at375/1280 in light/dark passed: no overflow, loaded hero image,
keyboard FAQ, zero captured JS/hydration exceptions, zero axe A/AA violations and
parameter-preserving navigation to the visible guest enquiry form. Non-GET/HEAD
requests were blocked; no valid enquiry or WhatsApp send occurred. The first
one-off axe invocation required an explicit browser context; the harness was corrected
and all four live cases rerun successfully. Screenshots were visually inspected.

Production remains outside this approval and was not changed. This checkpoint does
not establish Google indexing, rankings, Ads conversion reporting or field Core Web
Vitals; previously documented LCP/INP/measurement follow-ups remain open.


## Owner-approved original-image amendment — 2026-12-21

Owner selected the official Tata image and approved the local logo/motion preview.
Source component is NexonChargingVisual: existing StoryImage, existing Logo,
responsive same-origin WebP images, decorative cable pulse and an accessible
pause/play action. No car/charger AI recreation, new dependencies, API/CMS/tracking,
metadata/copy or live-host configuration changes. Image caption credits Tata Motors
and makes the overlay/animation distinct from an actual RushX repair photograph.
No new manufacturer authorisation claim. Asset provenance/owner selection are
recorded in the existing manifest; independent reuse licence was not verified.

Source image1020×555; output320px9,848bytes,640px40,632bytes,1020px115,828bytes.
Original checksum and all derivative hashes are recorded; all images remain within
the existing180KB per-asset budget. Logo stays DOM-rendered from the canonical
component, so it is not distorted or cropped with the photographed car.
The pulse follows the original cable, is initially paused for deterministic SSR,
stops offscreen/in hidden tabs or by user control, and is static with reduced motion.
Geometry exception is documented in design; colour/layout/motion roles use tokens.
A Storybook example exercises the same image/logo and motion tokens.

Executed: frontend22 suites/228 tests passed (including13-asset integrity); production
build passed; public HTML/config/package21 passed with new raw image/logo/paused
state assertions; all20 Nexon Playwright checks passed across320/375/768/1280,
light/dark accessibility, image loading, request IDs, pause/resume, offscreen and
synthetic tab-visibility events, and reduced motion. The first local browser server
start overlapped build cleanup; it was restarted after the build and all20 passed.
Rendered production-candidate hydration at375/1280/light/dark: no captured JS or
hydration errors, no overflow, image loaded locally; screenshots inspected.
Storybook build and all four new Storybook theme/viewport cases passed. Full CI
completion must be checked in the PR checkpoint. `git diff --check` passed. No standalone lint script exists;
production build runs the existing CRA compile/lint checks.

Prior PR110 staging activation evidence is preserved in PR111. This amendment adds
no route or helper/Nginx prerequisite. No merge/deployment is performed by this
implementation tranche. The original performance/field-INP and conversion-measurement
limitations remain open; no fresh performance or ranking result is claimed.

Amendment review: [PR112](https://github.com/izafar22/voltx/pull/112), draft,
base repair-mvp verified86e5ed4; code139869d. Full CI is running at this checkpoint;
check current PR results before treating it as merge-ready. No production deployment.


### Internal discovery extension — 2026-12-21

Owner requested easier in-site access. Home now has a full-row Nexon service card;
Services category navigation is immediately after the intro with the new route
first; all public-page footers link to it. Two superseded lower-page text links
removed. Main navigation labels and existing service anchors are unchanged.
Local production build,22 frontend suites/228 tests,21 artifact/config/package
checks and20 Nexon browser cases passed. The navigation case clicks the Home card,
Services-category link and About footer at all four widths. Direct raw-HTML
inspection confirms footer links on all eight public routes, plus Home/Services
entry points. Updated full CI must pass for the combined head; earlier image-only
CI is historical evidence. No new route/CD setting, merge or deployment.


### Review remediation — 2026-12-21

Verified and addressed two automated findings: missing local-master contract and
wrapper visibility including caption/control. Original JPEG125,515bytes is retained
outside public output, matches the recorded source checksum, and has master metadata.
The unchanged documented encoder completed for all13 assets in an isolated source
checkout; only Nexon outputs copied back, preserving every legacy delivery asset.
Quality84 outputs are9,848/40,632/115,828bytes at320/640/1020px. Existing unit coverage
now verifies all source-master checksums as well as derivatives;228 tests passed.

Observer now targets the image-sized SVG. Browser coverage explicitly scrolls the
photo out while caption/control remain visible and requires animation to pause.
All20 Nexon cases passed, including the three new in-site entry points and motion
states, plus production build and21 artifact/config/package checks. This is a new
head requiring fresh full CI; previous combined-source CI is historical evidence.
No new route, live operation or deployment occurred.

Footer provenance notice now scopes the AI-generated statement to equipment scenes
and preserves separately credited image sources, avoiding a blanket AI claim about
the original Tata image. Raw HTML checks require the credit and scoped notice.
This copy-only refinement is part of the same source-image amendment, not a change
to repair claims, service metadata or independent-provider disclosure.


## PR112 merged and staging verified — 2026-12-21

Owner explicitly authorised merge after final-head checks passed and the two
review findings were resolved. PR112 merged at **d84b294e0a80362e0938cde62f501c556c971626**.
[Mainline50803470236/run793](https://github.com/izafar22/voltx/actions/runs/50803470236)
passed both test and automatic staging-deployment jobs. Actual CI: backend494 passed,
3 skipped; frontend22 suites/228 tests; browser208; Storybook167; production build,
artifact/packaging and disposable Nginx checks passed. This supersedes the image/
navigation/credit tranche's earlier not-merged/CI-pending preparation statements.

Operator SSH independently verified:

- Frontend: `/var/www/rushx-staging/cd-releases/d84b294e0a80362e0938cde62f501c556c971626-793`.
- Backend: `/opt/rushx-staging/cd/releases/d84b294e0a80362e0938cde62f501c556c971626-793/backend`.
- ActiveState=active, MainPID=1042023, actual process cwd matches backend directory.
- Metadata source d84b294/run793; previous frontend/backend86e5ed4/run780 retained.
- Render manifest SHA256:ab61930d47578317e19f2ee8cc1a9c7866f0458bc50d02218a5b8292791a1ed4.
- Installed helper validated both actual current and retained previous frontend
  artifacts; full `nginx -t` passed. Helper/Nginx hashes remain b3535433... and
  ca364b6a... as recorded in rollout.md: no new host configuration was changed.

Dedicated staging checker still returned publickey denial; existing authorised
operator SSH supplied the verified release/service evidence instead. No key settings
were changed. Production was not promoted or changed by this operation.

Read-only live HTTPS checks passed: new raw title/H1/canonical/meta/schema/FAQs,
original local Nexon image and canonical logo, static server motion state, scoped
image-source notice, query-preserving slash308, all existing public routes, Home
card, Services navigation, all public React footer links, sitemap/llms, three related
article links, five referenced same-origin assets, private shells, expected auth401
and unknown-page404. Staging noindex remains enabled.

Live browser375/1280 × light/dark passed: loaded original image, visible logo, no
overflow or captured JS/hydration exceptions, zero axe A/AA violations, keyboardFAQ,
manual pause/play, image-only offscreen pause, reduced-motion static state, repair
CTA parameter preservation and visible guest form. From Home, Services and About
footer, real link clicks reached the Nexon page in every case. Screenshots inspected.
Only GET/HEAD network requests allowed; no enquiry submission or WhatsApp send.

Next: owner staging acceptance and separately approved selected production release.
Existing LCP/field-INP/attribution follow-ups remain unverified; no ranking or traffic
improvement is claimed by this deployment.


## Production1.6.0 — 2026-12-21

Owner explicitly authorised “promote it to production” for the merged PR110/112
Nexon selection. Fresh operator SSH verified the baseline frontend acdce93 and
backend4fb6cbb, active PID298345 and actual process cwd; all62 backend source files
matched the recorded source. Dedicated production checker returned publickey denial;
it was not changed. Independent operator SSH supplied the runtime evidence below.

The exact frontend artifact from staging50803470236/run793 was reused without
rebuilding: source d84b294e0a80362e0938cde62f501c556c971626. Selected backend
1b0a6575f42d78ecb065554b9f712770e610ca1f preserves the active production4fb6cbb
backend and adds only studio_cms.py Nexon route/sitemap/llms/article links plus two
regression-test files. Requirements, indexes, server/auth/guest/lifecycle/provider
code match production; unrelated staging lifecycle changes were excluded.
The temporary codex/nexon-production-pair branch starts at fetched integration
d84b294 and must not be merged into repair-mvp. Frontend tree matches d84b294.

[Exact-pair CI50810067471](https://github.com/izafar22/voltx/actions/runs/50810067471)
passed463 backend tests/3 skipped,22 frontend suites/228 tests,208 browser tests,
167 Storybook checks, artifact validation and isolated Nginx routing. It downloaded
the exact staging package and checked the actual selected backend shell fallback;
production-pair.json confirms both SHAs, source run, archive fingerprint and no
rebuild. The selected backend archive's63 files independently matched that commit.

- Frontend source package SHA256:81b65c58b192032f62bfed8e02fdb596546b80dbace9243ba8735869df7c7145.
- Selected backend archive SHA256:ec1cadd901731d954595ed60eb1e78dcb8929f8c2dc55317db15267047d32c62.
- Public HTML manifest SHA256:ab61930d47578317e19f2ee8cc1a9c7866f0458bc50d02218a5b8292791a1ed4.
- Production Nginx before:908edf9ff2feb9ff66dd074fd21923506e182a844c958315835a3c38f3dce5ed.
- Production Nginx after:37f2285d4176288db9598e8ee411f2881176788e47bdbde117eba3eee8f36565.
- Root-only promotion/recovery script SHA256:648f84bc7f417dc9c17101726305a6f8f0c218f64eeb432dfa3d8bb921428d8e.

Eight local operational regressions passed: exact route-only delta/indexability,
unsafe archive rejection, actual package integrity/tampering, restart/Nginx/HTTP
failure recovery, successful exact-pair selection and configuration-first rollback.
These are disposable mocked recovery checks, not an induced production failure.
Full current Nginx includes with the proposed route passed a separate candidate
syntax check before switching; live nginx -t and graceful reload also passed.
Existing production/profile/frontend locks and root-owned release-switch helper
were reused. The only Nginx change adds the generated Nexon exact/slash pair.

Fresh operator SSH and /release.json independently confirm:

- Frontend /var/www/rushx/releases/d84b294e0a80362e0938cde62f501c556c971626.
- Backend /opt/rushx/releases/1b0a6575f42d78ecb065554b9f712770e610ca1f/backend.
- Backend ActiveState active, MainPID324755; /proc/324755/cwd matched.
- Release ref release_20261221_version1.6.0 points exactly to the selected backend.
  Frontend has no exact release-ref match; release metadata and CI pair establish
  its staging-source provenance separately.

All eight public documents and referenced JS/CSS/SVG bytes matched the retained
manifest during promotion. External HTTP checks passed exact title/H1/canonical/
schema, indexable robots with no staging noindex header, original image/logo,
paused SSR state, internal links on eight pages, slash/query handling, sitemap/
llms and three related blog links, private app shells, protected API401 and unknown404.
API-host anonymous auth also returned401 with TLS validation. Guest empty-body
validation422 and anonymous claim401 were checked without submitting a valid enquiry.

Live375/1280 light/dark browser checks passed original image/logo, pause/play,
image-only offscreen pause, reduced motion, keyboard FAQ, guest-form navigation and
actual Home/Services/footer entry clicks. No JS/hydration errors, overflow or axe
violations were captured. All non-GET/HEAD browser requests were blocked; no valid
form submission or provider message was attempted.

Previous frontend acdce93/backend4fb6cbb, full Nginx snapshot/service drop-ins and
root-only paired rollback are retained at /var/backups/rushx/nexon-20261221 (0700).
Rollback preflight passed after switching; no rollback was needed or induced.
See rollout.md for the current guarded command; do not invoke an older release's
rollback script for this pair. Existing production0d82d7a virtual environment is
reused unchanged and must remain while ExecStart depends on it. Environment, API
vhost, DNS/TLS, provider settings and data are unchanged; no migrations, production
test records or provider sends. Automatic production deployment remains false.

The earlier local LCP4.1s target miss, unavailable field INP and conversion
attribution remain unresolved. Publication does not establish indexing, rankings,
Google Ads approval or conversion improvement. Next: owner production UI acceptance,
then read-only crawl/acquisition and performance follow-up under existing SEO tasks.
