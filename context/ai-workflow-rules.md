# Mandatory AI coding agent workflow

These rules apply to Codex and other agents working on RushX.

## 1. Preflight (before editing)
- Read root `AGENTS.md` and all six `context/` files.
- Confirm repository, current branch, intended base, open related PRs and working-tree state.
- Inspect actual source, tests and recent changes relevant to the task. Documentation is not evidence that code or deployment exists.
- Identify protected flows (auth, WhatsApp OTP, repair requests, payments, production data), parked feature dependencies, and security risks.
- If task scope or release target is ambiguous, ask before editing.

## 2. Branch discipline
- Owner-approved permanent policy, effective 2026-11-28: `repair-mvp` is the mandatory integration and base branch for every RushX/VoltX workstream. Fetch and verify the latest `origin/repair-mvp` before creating any new work branch; all new work branches must originate from that exact fetched revision.
- Every pull request must target `repair-mvp`. Never default to `main` or another integration/base branch without explicit owner authorization. Verify and record the actual PR base before submission and again before independent review.
- New feature: `feature/<descriptive-topic>`.
- Documentation-only: `docs/<topic>`; urgent fixes: `hotfix/<topic>`.
- Existing merge authorization, CI/CD behavior, branch protections and deployment controls remain unchanged by this branching policy.
- Existing `development` and proposed `develop` must not be assumed equivalent.
- Once implemented and activated, staging automatically follows CI-passing `repair-mvp` updates. Production candidates build on active production revisions with owner-selected changes from `repair-mvp`. Follow `docs/DEPLOYMENT_REQUIREMENTS.md`.
- Never force-push, delete historical refs, overwrite parked features, merge broad legacy snapshots or retarget CI/Render silently.
- Do not create/rename production or archive branches without approval and an audit of their source commits.

## 3. Implementation
- Store every new spec in `specs/<spec-name>/` with `requirements.md`, `design.md` and `tasks.md`, using lowercase hyphenated folder names. Follow `specs/README.md`: finalize requirements, review design where needed, then review implementation tasks before implementing. Record approvals and maintain these documents as the spec's source of truth.
- Make the smallest coherent change. Preserve existing public contracts and working OTP/auth behavior.
- Respect least privilege, consent, PII minimization, validation, idempotency, retries and rollback.
- Never hardcode secrets or write production credentials in docs, code, tests or logs.
- For Meta templates verify live approval, exact name/language and ordered parameters before enabling sends.

## 4. Verification and PR
- Run relevant tests, build, lint/type checks where configured; add regression tests.
- Inspect diff for unrelated changes, secrets, migrations, breaking API changes and missing docs.
- Update applicable context files, especially progress and architecture, within the same PR.
- Open PR with scope, changed files, actual test evidence, risks, rollout and rollback. Do not claim unexecuted tests passed.
- Explicit user approval is required for merges, release tagging, production deployment, live DB operations, Meta sends and environment configuration changes. Once implemented and activated, staging CD follows the automatic policy in `docs/DEPLOYMENT_REQUIREMENTS.md`.

## 5. Release and parked features
- Keep parked code/history reachable; inventory legacy features with branch/commit evidence.
- Restore each approved parked feature on a separate branch with integration tests and migration assessment.
- Stabilize release branch, review, promote to `repair-mvp`, tag exact deployed commit, verify smoke tests and record rollback SHA.
- No production changes as a side effect of context-documentation tasks.
