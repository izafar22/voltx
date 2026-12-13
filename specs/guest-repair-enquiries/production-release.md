# Guest enquiry production selection — 2026-12-14

Owner explicitly approved production promotion of the staged guest enquiry flow,
including optional verified-phone account linking and removal of vehicle/city.

Verified baseline: frontend2872011 (release1.4.7), backend0d82d7a, PID264687.
Verified staging: frontend/backendacdce93/run769, active backend PID724411.
Exact frontend artifact: staging CI49139687030. Reuse compiled assets without rebuilding.

Backend selection starts from running production0d82d7a and applies only the
approved2872011..acdce93 guest diff: guest_repairs.py, server wiring/redaction,
bounded limiter collision fix, and guest regression tests. All other backend
files, requirements and index contract match production exactly. Staging-only
lifecycle, payment-safety and OTP configuration changes are excluded.

The temporary compatibility branch starts from fetched repair-mvp, selects the
production backend and tests the exact downloaded frontend artifact with it.
Its workflow/backend selection must not be merged into repair-mvp. Production
release ref identifies the tested selection; frontend artifact source remains
acdce93 while backend identifies the selected compatibility commit.

No new dependency, environment variable, index or schema migration is needed.
Existing production environment, provider modes, worker state, Nginx/DNS/TLS
and database remain. No production OTP/provider sends or valid enquiry/account
test writes are authorized by this rollout. Validate read-only readiness first.

Before switching, retain both old components and service drop-ins, prepare
guarded paired rollback under the existing production release locks, then
verify anonymous form, optional-field validation, protected routes and release
paths. Rollback restores code/service selections, never deletes guest records.
Compatibility CI, release ref and runtime verification are pending.
