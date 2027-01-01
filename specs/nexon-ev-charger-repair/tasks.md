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
- [ ] Updated combined PR112 head CI (prior image-only head is historical evidence).

No merge/deployment performed. Main navigation labels, service anchors, metadata,
and repair/tracking/auth flows retained.


Review remediation: both local-master/rebuild and caption-only viewport findings
verified and fixed. Offline encoder succeeded for13 assets; master-hash228-unit,
Nexon20-browser and artifact21 checks/build passed. New full CI required; no
merge/deployment performed.

## Nexon charger guide preview

- [x] Prepare a Nexon-only search and page preview.
- [x] Owner approved the Nexon preview for PR review. Local build, 20 browser tests and 9 HTML artifact tests passed.
- [ ] Confirm CI, review and staging before any separately authorised production release.
