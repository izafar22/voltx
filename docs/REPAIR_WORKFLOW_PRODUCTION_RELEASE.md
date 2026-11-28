# Repair workflow transparency production release 1.4.0

Status: candidate preparation. This document is not deployment authorization.

## Scope and baseline

The candidate starts at the operator-verified live production frontend and
backend revision `7b8310ad29ac5a25f298dcddcfcbc369c3b28c54` and selectively
includes the approved repair-workflow transparency series from PRs #82, #83,
#84, #85 and #87.

The homepage retains its existing closing story and does not render the lifecycle.
`/how-it-works` retains the existing five-step journey and then presents the
interactive eight-stage lifecycle. The release also includes the canonical RushX
logo assets and the approved motion, reduced-motion, pause and accessibility
behavior used by that presentation.

Unrelated commits currently present on `repair-mvp` are excluded. The only backend
source change updates the public LLMS service-area statement to the approved
Delhi/NCR scope. No database migration, index, environment variable, provider,
authentication, payment, repair-state or WhatsApp configuration change is required.

## Validation and deployment gate

The complete feature was accepted on staging after PR #87 deployed as merge SHA
`8cf7cb8ac837b658bfd6dc9746d909705f2ad783`. Live browser verification found the
restored homepage closing story with no lifecycle, and five original steps followed
by all eight lifecycle stages on `/how-it-works`, with no page errors.

Before deployment, the exact selective-production candidate SHA must pass the full
repository CI and the release-branch frontend build. Deploy the frontend and backend
from that same owner-approved SHA. Preserve the current release directories and do
not change production configuration, data or provider state.

## Risks and rollback

The principal risks are public-page layout, animation performance and reduced-motion
or keyboard regressions. The change does not mutate production data. If production
verification fails, restore both frontend and backend to
`7b8310ad29ac5a25f298dcddcfcbc369c3b28c54`; no data rollback is required.

## Post-deployment verification

- Verify the frontend and backend release paths identify the approved candidate and
  that the backend service is active with a nonzero PID.
- Verify the homepage retains its original closing story and contains no lifecycle.
- Verify `/how-it-works` contains five original steps followed by one eight-stage
  lifecycle and has no browser runtime errors.
- Verify light/dark themes, pause/play, stage selection and reduced-motion behavior.
- Test Nginx configuration and retain the previous release as the rollback target.
