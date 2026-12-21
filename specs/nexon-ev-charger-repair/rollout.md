# Rollout and rollback — staging approval recorded

Owner approved the staging helper/Nginx prerequisite and conditional merge on
2026-12-21. The prerequisite was applied and verified; PR110 merged at86e5ed4.
PR112 subsequently merged atd84b294 and deployed to staging; current application
rollout evidence is in [validation.md](validation.md).
Production is outside this approval. Historical preparation instructions follow;
CI success alone does not establish publication or Ads conversion readiness.

## Staging prerequisite before integration merge

Read-only inspection on 2026-12-21 found:

- `/usr/local/sbin/deploy-staging.py` still validates the original seven public
  routes. SHA256: `82fc5604029f08116d08934f29f3d6ea713f9d71a1f7eff2cc8afa621f1542ac`.
- `/etc/nginx/sites-available/rushx-staging` selects the activated public-html root,
  has existing exact public routes and slash redirects, and lacks the Nexon pair.
- Staging response protection includes `X-Robots-Tag: noindex, nofollow, noarchive`.
  Keep it. Production indexability must not be inferred from staging.

Re-read current host state before preparing any mutation; these are dated snapshots.
With separate owner configuration approval, use the existing deployment workflow:

1. Back up helper and full included Nginx configuration, permissions and checksums.
   Record current component releases and tested rollback procedure. Preserve all
   environment files, keys, service identity and unrelated routes.
2. Review/install only this PR's compatible helper source at the existing installed
   helper path. Existing installer is a reference, not an instruction to rerun it:
   it also touches accounts/keys/environment and is unnecessary for this upgrade.
   Run deployment regressions and verify installed checksum matches reviewed bytes.
3. Generate only the route delta from the existing generator:

   ```sh
   node -e "process.stdout.write(require('./frontend/scripts/prepare-public-html-staging.cjs').publicLocations(['/nexon-ev-charger-repair']))"
   ```

   Insert this pair inside the verified server block without replacing the full
   activated configuration. Do not run historical `patchConfig()` against that
   already activated config. Review full diff, test all includes with `nginx -t`,
   then perform the approved reload. Keep API, Studio, private-shell and noindex
   controls. Before publication the exact new location may return 404; coordinate
   this short pre-merge window and verify existing seven public routes are intact.
4. Once prerequisites and exact-head CI are verified, request merge authorization.
   Merge to repair-mvp triggers existing automatic staging CD. Verify both component
   SHAs, backend service state, new raw HTTP200/H1/title/canonical/schema, query/slash
   preservation, form navigation, images/fonts, sitemap/blog links and noindex.
   Use validation-only form checks; do not submit customer requests or send messages.

## Production promotion after owner acceptance

Obtain explicit approval for the reviewed release pair. Follow
`docs/DEPLOYMENT_REQUIREMENTS.md` and `docs/ORACLE_PRODUCTION_DEPLOYMENT.md`; inspect
fresh runtime state. Production previously used a separately selected backend,
so do not promote the entire staging backend or unrelated lifecycle/notification
features. Review the small Studio route/sitemap/article-link delta atop the active
production backend, test that exact pair, and use the existing release process.
Apply the reviewed Nexon Nginx pair to the verified production server configuration.
Verify public robots/header rules permit indexing; do not remove staging noindex.
Confirm sitemap, metadata and no auth barrier on the live route. Search Console URL
inspection may follow publication; submission is not a ranking or indexing guarantee.
No Ads campaign or conversion settings are changed by this feature.

## Rollback

Preserve prior frontend/backend releases and full pre-change Nginx config/helper.
Use existing paired application/config rollback; no schema migration or data rewrite
is introduced. The new helper intentionally accepts exactly legacy seven-route and
new eight-route artifacts, so previous approved packages remain valid. If restoring
an old helper, restore a compatible seven-route artifact first. Reverting the new
route configuration with its artifact avoids an orphan exact location. Verify prior
public/private/API/Studio routes, backend health, noindex and both component SHAs.
Record each approved operation and actual smoke result in the existing tracker.


## Approved staging prerequisite — 2026-12-21

Fresh live hashes matched the reviewed packet before mutation. The operator held
`/opt/rushx-staging/cd/deploy.lock`, retained root-only backups at
`/var/backups/rushx-staging/nexon-20261221`, and atomically replaced only the helper
and staging site config. No key/account/environment/service-user changes.

- Helper before:82fc5604029f08116d08934f29f3d6ea713f9d71a1f7eff2cc8afa621f1542ac.
- Helper after:b3535433a62eff713368490676c39ca224117698a5e63aef2b49f6dfb24356dc.
- Nginx before:3441af8e387427ea716e070798dbb848b2e490b8232bbd49db9ecc49b8f2bf30.
- Nginx after:ca364b6a54e4a5b3339d71bd0cea5ab12fb021a771011e5b3658e1e6bffc934d.

Full `nginx -t` passed before and after, reload succeeded, all seven existing public
pages/login/API root returned200, backend remained active and staging noindex stayed.
Eight local helper regressions passed. Configuration rollback preflight passed
before merge; rollback was not induced.

Backup contains `helper.before.py`, `nginx.before.conf`, `nginx.full.before.txt`,
`active.before.json`, `applied.json`, `review.json`, and guarded
`configuration-rollback.py`. Its `--rollback-check`/`--rollback` are valid only while
the baseline application metadata is unchanged: it intentionally refuses after a
new application release. After integration deployment use the existing application
rollback first with matching metadata, then restore matching configuration/helper;
never restore the seven-route helper while an eight-route artifact is active.
Keep the upgraded helper when rolling back only an application package; it supports
both seven and eight routes. Configuration restore requires approval or necessary
failure recovery and a fresh full Nginx test/health verification.


## PR112 staging follow-up — 2026-12-21

Owner authorised merge; d84b294/run793 is active for both components, independently
verified after mainline50803470236 succeeded. No helper, Nginx, environment or key
change was needed/performed for this image/navigation update. Current installed
hashes remain the approved values above; stage noindex and route protections stay.

The previous working pair is86e5ed4/run780, retained in frontend and backend release
roots. Installed helper validated both current and previous actual public HTML
packages. For an application rollback, keep the compatible eight-route Nginx and
helper and use the existing staging application recovery under its deployment lock.
The old PR110 configuration rollback script is a different seven-route transition
and intentionally refuses after application metadata changes; do not use it for an
image-only rollback. Full current paths/checks are in the final validation checkpoint.
No rollback was required or induced. Production promotion remains separately gated.


## Approved production1.6.0 — 2026-12-21

Owner authorised production promotion of PR110/112. Exact staging frontend d84b294/
run793 and selected production-backend1b0a657 passed compatibility CI50810067471
and are now independently verified live. Release ref release_20261221_version1.6.0
identifies that selection. Full fingerprints/component paths/evidence are in
validation.md. Staging-only backend lifecycle changes were excluded.

Only the generated Nexon Nginx exact/slash pair was added; existing public/private/
API/Studio routing and production indexability remain. Environment/provider settings,
DNS/TLS and data were preserved. Existing runtime0d82d7a's .venv is still required;
do not remove it. Automatic production deployment remains disabled.

Previous frontend acdce93 and backend4fb6cbb, Nginx and all existing service drop-ins
are retained. Root-only recovery snapshot: /var/backups/rushx/nexon-20261221.

```sh
sudo python3 /var/backups/rushx/nexon-20261221/rollback.py --rollback-check
# Only for required/authorised recovery of this exact release:
sudo python3 /var/backups/rushx/nexon-20261221/rollback.py --rollback
```

Preflight passed after promotion. Recovery guards frontend/backend selections,
environment and existing drop-in/config drift under existing production locks.
It restores the prior Nginx route contract before switching to the seven-route
frontend, removes only the1.6.0 drop-in, restarts the previous backend and verifies
public/private/API health. It never deletes enquiry records. No deliberate live
rollback was induced. Older rendering/guest rollback scripts describe different
pairs and must not be used for this release.
