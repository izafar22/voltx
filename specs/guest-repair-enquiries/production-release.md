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
## Verified release

Release ref `release_20261214_version1.5.0` points to backend selection
`4fb6cbb7be4c6860960243ef3f12e7457c9d5545`. Its frontend tree is identical to
`acdce93f1ab582c6d427e43c1ae56443e59cc808`; compiled frontend bytes came directly
from staging run49139687030, not a rebuild. The frontend SHA has no exact release
ref match; release provenance is the identical tree plus production-pair evidence.

Exact pair CI49148712879 passed:462 backend tests /2 skipped,226 frontend tests,
188 browser checks,163 Storybook checks, build/artifact/routing checks. Backend
counts exclude unrelated staging-only tests. Backend archive hash matches CI:
`89d849d20a7c270a9c630892281ba2a2e6d3cf8343decb2ba33e1bc97059528c`.
Frontend source archive hash:
`02ce77be9a764986e231e015e6ae9aa38a2d604e34de4e09721de8eb5e8e2923`.

Live restricted SSH independently confirms:
- frontend `/var/www/rushx/releases/acdce93f1ab582c6d427e43c1ae56443e59cc808`;
- backend `/opt/rushx/releases/4fb6cbb7be4c6860960243ef3f12e7457c9d5545/backend`;
- backend PID275775 (point-in-time observation).

Current Python runtime is deliberately reused from retained backend0d82d7a's
`.venv`; requirements are unchanged. **Do not remove that previous backend release
or virtual environment while this service ExecStart depends on it.** New drop-in
`zz-release-1.5.0.conf` selects the new source working directory and unchanged
Uvicorn runtime. Existing service environment and all earlier drop-ins remain.

Read-only preflight verified27 runtime files against old source, ready indexes,
zero required phone normalizations/collisions and production/provider mode.
The active database has a legacy label differing from the bootstrap guide; it
was preserved. No bootstrap/migration applied, malformed legacy entries were left
untouched. Environment, Nginx configuration, DNS, TLS and provider settings unchanged.

## Verification and recovery

Protected backup `/var/backups/rushx/guest-enquiry-20261214` contains baseline,
service drop-ins, Nginx snapshot, promotion result and root-only paired recovery:

```sh
sudo python3 /var/backups/rushx/guest-enquiry-20261214/rollback.py --rollback-check
# Only for required/authorized recovery:
sudo python3 /var/backups/rushx/guest-enquiry-20261214/rollback.py --rollback
```

Rollback preflight passed. Existing production/profile and frontend deployment
locks protect the pair; existing root-owned frontend snapshot/switch helper reused.
Seven local operational regressions cover unsafe archives, restart failure,
post-switch failure and successful promotion. Automatic rollback was armed but not
needed; no deliberate production failure/rollback rehearsal was performed.
Recovery restores frontend2872011/backend0d82d7a and removes only the new drop-in;
existing guest records are retained, although old code does not expose guest linking.

Seven production public documents and JS/CSS/SVG resources matched the retained
rendered artifact. Login/guest/private shells, protected APIs, Studio/sitemap and
unknown404 checks passed. Homepage has no staging noindex header; TLS and protected
API401 checked through both public API hosts. Initial browser probe selected a
hidden mobile-menu link and timed out; a visible-CTA selector then passed375/1280
checks: home→guest form without login, no City/Vehicle, optional sign-in visible,
no overflow or captured page errors. Homepage title remains owner-approved.
Empty enquiry validation422 and anonymous claim401 passed without creating records.
No production OTP, provider sends, account linking or valid enquiry writes tested.
Automatic production deployment remains disabled; release-branch CI is separate,
not the artifact source for this promotion.
