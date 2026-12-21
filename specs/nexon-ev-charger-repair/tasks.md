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
