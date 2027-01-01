# Validation

- [x] Check official charging options and distinguish equipment from vehicle issues.
- [x] Verify direct navigation, discovery, rendering, schema, accessible behaviour and sitemap coverage.
- [ ] Review screenshots and confirm model-specific assessment scope with owner.
- [ ] Check deployment host route allowlists before staging and separately approved production rollout.

Local validation passed on the feature branch with a production build and public HTML generation, 233 frontend unit tests, 32 browser checks, 22 HTML checks, 37 targeted backend tests and 8 simulated staging deployment tests. No live rollout.

After integrating #117, added equipment sketches and labelled hypothetical examples. Production build, 10 static HTML tests and 32 browser checks passed locally. Owner technical review pending.

## Integrated visual and editorial review
- [x] Replace generic equipment illustrations with approved responsive scenes, cable motion and LED overlays. See docs/visual-storytelling/asset-manifest.json for provenance.
- [x] Replace repetitive examples and shared FAQs with 15 unique questions. Updated Tata references (Tiago p. 33, Punch p. 24) after finding two broken PDF links. MG card advice conditional on installation.
- [x] Local production build, Storybook, 233 unit tests, 22 public HTML tests, 32 browser checks across 320/375/768/1280 px. Reviewed light mobile and dark desktop previews and adjusted mobile caption clearance.
- [x] 2027-01-01: Owner approved the integrated preview and authorised merge subject to CI and review resolution. See [PR #118](https://github.com/izafar22/voltx/pull/118).
- [ ] Verify staging after merge. Confirm Tiago image publication rights before production.

## Mobile hero refinement
- [x] PR #118 staging verified on release e6da2a1, run 839.
- [x] Owner approved the Tiago, Punch and Windsor image immediately after the H1 through 760px in both themes. Desktop and Nexon excluded.
- [x] Local build and 36 browser checks passed (320/375/768/1280). At 1440px with reduced motion, all six hero screenshots matched exactly with the new rules enabled and disabled. CSS changes visual order only. Keyboard users still reach enquiry links before the motion control.
