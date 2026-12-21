# Tasks and verification

Requirements → source/design review → task sequence reviewed2026-12-21 under the
owner's implementation request. Use the existing harness and specs convention.

- [x] Recover instructions/source/state, review public pages/blogs/enquiry and tracking.
- [x] Record requirements/design/rollout dependencies before implementation.
- [x] Implement landing content, metadata/schema, safe CTA parameters and internal links.
- [x] Extend existing rendering/backend/sitemap/deployment contracts and legacy support.
- [x] Run frontend/backend/artifact/browser/build checks and performance observations.
- [x] Open draft PR against latest repair-mvp with actual evidence and deployment gates.

No campaign edits, live CMS changes, provider sends, valid live enquiry tests or
production deployment. Technical content/compatibility should receive owner review
before publication. Google rich results/rankings/Ads conversions are not guaranteed.

Actual evidence and performance limits: [validation.md](validation.md).
Rollout and rollback: [rollout.md](rollout.md). Full CI and owner technical review
remain publication gates. Merge/deployment are not authorised by this task.

Draft [PR110](https://github.com/izafar22/voltx/pull/110), base verified repair-mvp.
Local full browser regression204 passed; CI running. Final local Lighthouse78,
LCP4.1s (target unmet), CLS0, INP unmeasured; see validation and lab summary.


### Approved merge and staging completion — 2026-12-21

- [x] Owner approved staging helper/Nginx prerequisite; apply/backup/rollback preflight verified.
- [x] PR110 merged to repair-mvp at86e5ed4 with green CI/CodeRabbit and no open threads.
- [x] Mainline50782419162/run780 passed CI and automatic staging deployment.
- [x] Operator SSH verified both revisions and active backend; live HTML/discovery,
  assets/redirect/private-route and four theme/viewport browser cases passed.
- [ ] Owner staging acceptance and separately selected/approved production release.

See final validation/rollout checkpoints. No production promotion, live enquiry
submission or WhatsApp send. LCP/field INP and conversion attribution remain follow-ups.


### Owner-approved original image / logo / motion tranche — 2026-12-21

- [x] Inspect original Tata source, blog logo treatment and approved local preview.
- [x] Record scope/design and derivative provenance in existing manifests/specs.
- [x] Compose StoryImage/canonical Logo with accessible, pausable decorative motion.
- [x] Verify responsive/theme layout, image integrity, pause/resume, reduced motion,
  offscreen/hidden state and raw HTML/hydration; run relevant build/tests.
- [x] Open draft PR against latest repair-mvp with actual evidence and risks.

PR111 preserves the preceding staging-activation checkpoint separately; do not
replace that branch or claim this hero amendment is deployed. Production excluded.

Draft [PR112](https://github.com/izafar22/voltx/pull/112) targets repair-mvp.
Code139869d: local unit228, artifact21, Nexon browser20 and new Storybook4 checks
passed. Full head CI is running; no merge or deployment claimed.


### Internal discovery amendment — 2026-12-21

Owner requested in-site access. Existing lower-page links are promoted to a Home
service card and early Services category navigation; permanent footer link added.
- [x] Implement requested paths using existing card/navigation patterns.
- [x] Unit228, production build, artifact21 and Nexon browser20 checks passed;
  raw HTML confirms all eight public footer links plus Home card/Services link.
- [x] Updated combined PR112 head CI (prior image-only head is historical evidence).

No merge/deployment performed. Main navigation labels, service anchors, metadata,
and repair/tracking/auth flows retained.


Review remediation: both local-master/rebuild and caption-only viewport findings
verified and fixed. Offline encoder succeeded for13 assets; master-hash228-unit,
Nexon20-browser and artifact21 checks/build passed. New full CI required; no
merge/deployment performed.


### PR112 integration and staging completion — 2026-12-21

- [x] Owner authorised PR112 merge; final head62d89ec checks passed, findings resolved.
- [x] Merged d84b294 into repair-mvp; mainline50803470236/run793 passed CI/CD.
- [x] Both live components independently verified atd84b294; backend active.
- [x] Live original image/logo/motion and Home/Services/footer navigation verified
  in375/1280/light/dark, plus HTML/asset/discovery/redirect/private-route checks.
- [ ] Owner acceptance of updated staging and separately approved production selection.

Prior CI-pending/not-merged lines are historical preparation. Actual evidence and
retained previous86e5ed4 pair: validation.md final checkpoint. No production change.


### Owner-authorised production1.6.0 — 2026-12-21

- [x] Owner accepted progression and explicitly authorised production promotion.
- [x] Verify live baseline/source; select only Nexon Studio delta on production backend.
- [x] Exact staging frontend/selected backend CI50810067471 passed all gates.
- [x] Prepare/review route-only Nginx delta, protected paired backup and rollback.
- [x] Deploy exact pair; independent component/process/HTTP checks and rollback preflight passed.
- [x] Live375/1280 light/dark image/logo/motion/axe and guest/internal navigation checks passed.
- [ ] Owner production UI acceptance and existing performance/field-INP/attribution follow-ups.

Production frontend d84b294, backend1b0a657, release_20261221_version1.6.0.
Canonical evidence/recovery are in validation.md/rollout.md. Earlier pending
production statements are historical checkpoints superseded by this release.
No production valid enquiry, account/provider send, migration or Ads change.
