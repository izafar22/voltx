# Tasks and validation

## Charger fault indicator

- [x] Check the idle glow on the poster and the viewer clock, including reduced motion and offscreen suspension.
- [ ] Verify the idle glow after staging deployment.

- [x] Add the FAULT glow and test brightness, reduced motion, playback and theme switching at 375 and 1280 px.
- [x] Owner approved the wider amber halo in both local theme previews. The revised build and four viewer tests passed.
- [ ] Review the visual intensity on staging after merge.

## Follow-up to merged PR #113

Base verified at `e54d309` on `origin/repair-mvp`. The owner requested a new PR
for these refinements. Merge and production promotion require separate approval.

- [x] Apply clear and smoked glass, the mobile gradient and expandable copy.
- [x] Start the idle demo after four seconds and cue the simulated decision.
- [x] Animate the call text only and restore the floating chat shortcut.
- [x] Validate the frontend build, 231 unit tests, 21 public HTML tests and
  the isolated local HTML candidate. Exercise mobile and desktop in Chromium.
- [x] PR #114 passed [CI and staging deployment](https://github.com/izafar22/voltx/actions/runs/51618660889). The owner approved staging on 2026-12-24.
- [ ] Check autoplay, approval and contact controls on a physical phone.

## Original PR #113 history

Owner requested implementation and a draft on 2026-12-23. Base verified at
d84b294 on origin/repair-mvp. New service design and code await draft review.

1. [x] Reconcile the selected local layout with current HomeStory, assets,
   contact links, public rendering contract and protected routes.
2. [x] Integrate contact actions, progressive charger demo and service links.
3. [x] Verify the original text, links, motion, fallback, both themes and
   small screens. Run production build, unit, public HTML and browser checks.
4. [x] Prepare the verified feature branch for draft review against repair-mvp.
5. [ ] Verify CI on the draft head and collect visual review before any merge.

## Local evidence

- `cd frontend && CI=true yarn build` succeeded. The two optional JS chunks
  are 135.09 kB and 14.15 kB gzip. The initial HTML excludes both.
- `cd frontend && CI=true yarn test --watchAll=false --runInBand` passed
  231 tests, including automatic pause at the example decision, visibility,
  manual pause, reverse motion and teardown.
- `node frontend/scripts/build-public-html-candidate.cjs` validated eight
  local routes. The three public HTML artifact, staging preparation and
  packaging suites passed all 21 tests. The rendered homepage has one H1,
  the original introduction and title, the root canonical, service anchors,
  Nexon link and guest entry before client-side execution.
- `cd frontend && yarn build-storybook` succeeded. In `frontend/e2e`,
  `npx playwright test --config storybook.playwright.config.cjs` passed
  all 171 checks. Shared service descriptions and snapshots are unchanged.
- `cd frontend/e2e && npx playwright test` passed 228 checks on the final
  build at 320, 375, 768 and 1280 px. The new checks include service links,
  guest intake, contact actions, zoom shortcuts, Enter and Escape on the
  relay, dark and light themes, reduced motion and unavailable WebGL.
- Local previews checked at 320, 390, 768, 1280 and 1440 CSS pixels.
  No real enquiries, calls or WhatsApp messages were sent.

## Release review

Review rendering and first interaction on a physical phone, particularly
lower-powered graphics. Check the approval pause, keyboard controls and
continued access to booking with WebGL disabled. Verify GitHub CI on the
draft head. The owner decides whether to merge after review. A merge follows
the existing staging workflow. Production requires separate approval.
Rollback by reverting the feature commit through the same review workflow.
No data or infrastructure changes are involved.
