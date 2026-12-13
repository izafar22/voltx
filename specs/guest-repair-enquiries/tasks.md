# Guest enquiry tasks

Owner authorized end-to-end implementation and CI-gated merge/staging on 2026-12-13.
Requirements → source/security design review → task review completed in that order.
Use tasks.md (repository convention) for the requested task plan.

- [x] G01 Recover harness, fetch repair-mvp, inspect overlapping PRs/auth/booking/CD.
- [x] G02 Finalize requirements, review design and sequence acceptance tasks.
- [x] G03 Implement validated guest persistence, abuse controls and verified claim.
- [x] G04 Implement public intake/confirmation/account offer and admin contact display.
- [x] G05 Add security, retry, frontend and browser regression coverage; test/build.
- [x] G06 Update canonical context, review diff and open PR targeting repair-mvp.
- [x] G07 Resolve review/check failures, verify actual base/head and merge once green.
- [x] G08 Verify post-merge CI/staging CD and read-only active revisions; hand off UI test.

Evidence and remaining limits will be appended here. No production release authorized.

## Local verification (2026-12-13)

- `CI=true yarn test --watchAll=false --runInBand`: 21 suites, 226 tests passed.
- `yarn build`: production bundle compiled successfully.
- Backend guest/profile tests excluding real_mongo: 19 passed, 3 deselected.
  Initial broader run: 18 passed, two existing real-Mongo tests failed because
  localhost:27017 refused connection. Not treated as successful integration tests.
  Real Mongo concurrency and the complete backend suite remain CI gates.
- Full Playwright matrix: 184 passed at 320/375/768/1280, both themes where
  configured. Additional session-storage failure coverage: 4 passed (one per width).
- No new indexes, migrations, environment settings, provider sends or live records.
- Original branch docs/production-navigation-1.4.6 and its open PR104 are preserved.

PR: https://github.com/izafar22/voltx/pull/106 (base repair-mvp verified).
CI-gated merge/staging tasks remain pending as of this pre-merge checkpoint; use
the PR merge record and its integration Tests run for subsequent live status.

## Post-merge gate caught quota initialization race

PR106 merged dacea85 after exact-head push/PR CI passed: 482 backend passed /3
skipped,226 frontend,188 browser and163 Storybook checks. Integration run
49014343191 then failed the new real-Mongo concurrent claim assertion (481 passed,
3 skipped); deploy-staging was skipped and staging stayed2872011/run754.

Source audit identifies the shared limiter's concurrent first-upsert DuplicateKey
path: it returned429 even when the winning bucket was below quota. Follow-up
feature/guest-repair-quota-concurrency starts from fetched dacea85. It retries only
a conditional bounded increment after an insert collision; it cannot increment an
exhausted bucket. Deterministic collision/exhaustion regression plus five isolated
mock/real-Mongo repetitions cover this path, with response details on failures.
This is a protected-auth shared utility correction; all auth tests remain required.
G08 remains pending; do not deploy the failed candidate manually or bypass CI.

Follow-up local evidence: deterministic quota-collision regression fails against
unmodified dacea85 and passes with the bounded-increment correction. Nine mock
cases passed (including exhausted quotas); full isolated local Mongo guest/auth/
profile coverage is running. No frontend or deployment changes in the correction.


## Owner amendment: shorter guest form (2026-12-13)

PR107 deployed017411c/run766 after successful integration run49015892913. SSH
verified both revisions, active backend; live signed-out375/1280 browser and
non-mutating validation checks passed. Prior G08 deployment completed; PR106/107
descriptions hold that post-merge evidence.

- [x] Remove guest city/vehicle controls and payload keys.
- [x] Accept omissions in API; preserve valid legacy submissions/retries/records.
- [x] Make admin contact display tolerate absent city; update privacy/spec copy.
- [x] Verify backend/frontend/browser checks, PR and automatic staging deployment.

Shorter-form local validation:10 backend mock cases passed (5 real-Mongo cases
left for CI);226 frontend unit tests passed; production build passed;16 guest
browser checks passed across320/375/768/1280 and both configured themes. These
assert no city/vehicle controls or payload fields and successful minimal submission.
Legacy payload/retry regression passed. No live records changed.


## Production promotion2026-12-14

- [x] Owner accepted staging and explicitly authorized production promotion.
- [x] Preserve old production backend and select only guest changes; verify exact
  immutable staging frontend with selected backend in CI49148712879.
- [x] Prepare/test paired rollback, promote release1.5.0 and independently verify
  component SHAs, active backend, public/browser and non-mutating API boundaries.
- [x] Record production provenance/recovery in production-release.md and context.

PR108 staging CI49139687030/run769 succeeded; live fields absent at375/1280.
Production source/recovery details are canonical in [production release](production-release.md).
No qualified-enquiry improvement, valid production booking or real OTP delivery
is claimed by these deployment checks.
