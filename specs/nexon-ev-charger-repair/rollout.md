# Rollout and rollback — approval required

No live settings have been changed by this feature. Do not merge the draft PR
until the staging prerequisite below is approved and verified. A successful PR
build does not establish live indexability, deployment or Ads conversion readiness.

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
