# Automatic staging deployment

Current public HTML runtime status (2026-12-02): owner-authorised rendering is
active on staging at c18469a/run719. Nginx selects the public-html component;
FastAPI uses its generic app-shell.html. The reviewed helper is installed and
active.json requires compatible public HTML packages. Production is unchanged.
Activation, checks and restoration rehearsal are recorded in SEO validation's
2026-12-02 checkpoint. Earlier dated sections below preserve pre-activation history.

Activated and verified on 2026-11-18. Run [44178531783](https://github.com/izafar22/voltx/actions/runs/44178531783) passed CI and deployed both components at `49acf600cddc29cf2caadd0d81cf25813b897b13` on retry. Its first attempt exposed an Nginx traversal permission failure and verified restoration of both previous components. The installed helper correction publishes frontend assets under the Nginx webroot. Read-only SSH independently confirmed both active revisions and an active backend after the retry.

The `deploy-staging` job in `.github/workflows/tests.yml` follows the successful `test` job for pushes to `repair-mvp`. It deploys both components from that run's artifact. PR CI runs do not deploy.

## One-time installation

An administrator on `rushx-staging-vnic` must inspect the existing `rushx-staging.service` user, environment files and Python runtime before installation. The helper requires Python 3.12 and its venv module. Preserve the existing service and environment configuration for rollback.

Create a dedicated Ed25519 deployment key on the operator's Mac. Install its public key using a reviewed checkout of this branch on the staging VM:

```sh
sudo bash scripts/install-staging-cd.sh /path/to/staging-deploy.pub
```

Set GitHub staging environment secrets `STAGING_DEPLOY_SSH_KEY` and `STAGING_SSH_KNOWN_HOSTS`. The first contains the dedicated private deployment key. The second contains the staging host key verified against the VM's host-key fingerprint. Restrict the environment to `repair-mvp`; its deployment job runs automatically without per-run approval.

The installed deployment key invokes a forced dispatcher. Its account can call the staging helper through sudo. The helper is root-owned, validates the staging hostname, serializes releases, rejects unsafe archives and uses the backend's existing non-root service user to install dependencies. Environment secrets remain on staging. A final environment file forces `APP_ENV=staging`, so backend startup runs the existing staging isolation validator.

## Release and failure handling

CI packages the tested frontend build, backend source, resolved Python dependency versions and source/run metadata. The VM creates a separate virtual environment per backend release under `/opt/rushx-staging/cd/releases` and publishes frontend assets under `/var/www/rushx-staging/cd-releases`, which Nginx can traverse. It updates a service drop-in for `rushx-staging.service` and switches the frontend symlink. It verifies the local API, public staging API, homepage and served release metadata. Failure during the switch restores the previous frontend link and service drop-in, restarts the backend and verifies recovery.

The deployment lock and monotonically increasing CI run number prevent an older candidate from replacing a newer successful deployment. A failed attempt retains its directory for diagnosis. A retry replaces that directory after checking that neither component is using it. Cleanup before and after deployment retains the latest five attempts and protects active and previous component releases.

Backend restart creates a short interruption. Frontend and backend switches occur sequentially. Keep changes compatible during that transition. Rollback restores application revisions and configuration selection; database writes or index changes are outside application rollback.

Active metadata is stored at `/opt/rushx-staging/cd/active.json`. The public `/release.json` identifies the served frontend revision. The read-only SSH check resolves the SHA-bearing frontend directory and reports the SHA-bearing backend working directory after the first successful deployment.

GitHub job failures and the workflow summary report the deployment outcome. Enable GitHub Actions notifications for the desired operator recipients. A rollback failure emits a critical message requiring staging operator intervention.

## Verification before recording activation

- Run `python3 scripts/test-staging-deploy.py` and shell syntax checks.
- Verify extraction rejection, older-candidate rejection and recovery from a failed candidate.
- Run the installed helper against the first passing mainline CI artifact.
- Verify both active SHAs using the staging read-only SSH command in `AGENTS.md`.
- Rehearse a failed release on the staging VM and verify both previous revisions are restored.

Implementation and live activation are separate checkpoints. Record the successful GitHub deployment run and any outstanding live checks in `context/progress-tracker.md`.


## Public HTML candidate gate (2026-12-01, PR #98)

Tests now separately generates and checks a public HTML review candidate and a
disposable Nginx routing fixture. It uploads public-html-review-<SHA>; that artifact
is **not** consumed by deploy-staging. Existing staging-release-<SHA> still packages
frontend/build with its unmarked client-rendered index. No installed helper or
live Nginx configuration is changed. Candidate serving requires a separately
reviewed artifact/configuration activation and coordinated rollback; see SEO design
section23 and frontend/scripts/public-html-proof/README.md. Exact-head CI evidence
must be checked before treating the new gate as verified.

Candidate gate verified in run46633147151 at93faff3: exact-source generation,
8 artifact tests and isolated Nginx checks passed; separate review archive uploaded.
Staging deployment skipped. No live configuration or candidate activation occurred.


## Public HTML paired activation review packet (historical preparation)

Use `frontend/scripts/prepare-public-html-staging.cjs` with an extracted clean
CI candidate, a fresh local copy of the staging site configuration and its expected
source SHA. It validates the artifact, rejects unexpected or already patched
configuration, and writes before/proposed configs plus fingerprinted `review.json`
to a unique OS temporary directory. It performs no live operation. A PR run may
build a synthetic merge SHA; use the manifest's actual source, not an assumed PR
head. Run46681350896 supplied the exact push-head4bf0a9c review candidate used in
the 2026-12-01 packet rehearsal. Its review artifact is not a deployment release.

The proposed patch selects the nested public-html root, adds exact public
locations/canonical slash redirects and changes the two known app fallback rules
to app-shell.html. An exact /release.json exception still reads the parent release
metadata. The root CSR build remains intact for pre-activation compatibility. Raw public paths
normalised by Nginx redirect to the canonical spelling before hydration; encoded
Studio paths remain owned by the backend. Existing TLS, API forwarding, noindex,
payment alias, blocked docs and Studio proxy snippets remain in the snapshot.
Full included-configuration validation and actual backend tests are still needed.

Before any approved activation, complete these implementation prerequisites:

1. Review and install the updated existing staging helper before activation;
   its source and CI package integration now validate the public HTML contract. Every subsequent CD
   release must contain all public documents and the generic shell; otherwise
   persistent Nginx rules would break the next ordinary CSR deployment. Do not
   manually substitute the review tarball into the existing deployment command.
2. Account for `FRONTEND_INDEX_HTML` in the actual running backend. Select
   `/var/www/rushx-staging/staging/public-html/app-shell.html` for the FastAPI fallback and
   restart through the reviewed existing service mechanism. Securely preserve its
   previous value/absence; do not dump the full environment into logs or Git.
3. Use the existing `/opt/rushx-staging/cd/deploy.lock` to serialize the whole
   config/artifact transition with CD, without invoking the helper recursively
   while holding its lock. Define one owner for lock acquisition and switching.
   No second deployment service or lock architecture is proposed.

The authorised operator's activation transaction must capture the current release
symlink, backend working directory/drop-in and fallback selection, resolved Nginx
site target/bytes/mode, included snippet fingerprints and active release metadata.
Keep backups outside the webroot with restricted access. Re-read/compare snapshot
fingerprints immediately before mutation and stop on drift. Validate candidate
assets and all shell/documents first. Stage the proposed config; run `nginx -t`
against a full configuration with the current includes. Switch the tested artifact,
fallback selection and Nginx configuration under the existing lock, then reload
and run HTTP/browser checks. These are sequential changes, not an atomic switch;
a bounded staging interruption must be planned. Preserve backend revision unless
an approved exact tested pair requires changing it.

On failure, while holding the same lock, restore the prior symlink, Nginx site
bytes/mode/target, fallback selection and any changed backend service drop-in.
Test Nginx syntax before reload; restart the backend only as required by restored
configuration. Check original home/services/login/app/API/Studio responses,
noindex, actual service state and release metadata before reporting rollback.
Restore active metadata only after recovery verifies. A recovery failure requires
operator intervention and must not be reported as success. Never prune either
side of the rollback pair during this operation. Database/provider effects remain
outside this frontend/configuration rollback.

Acceptance must cover raw seven-page HTML/canonicals, query/slash/encoded paths,
missing assets/unknown404, generic login/booking shells, synthetic/real approved
auth boundaries, theme/mobile hydration, API URI/auth, Studio content and noindex.
Then exercise a deliberately failed staging candidate and verify the entire prior
pair recovers. The offline packet and isolated Nginx tests do not constitute that
live rehearsal. Owner approval is still required for configuration activation.


### Compatible package and helper contract

`package-staging-public-html.cjs` copies the validated clean/exact-SHA component
into the existing release frontend/public-html directory. It requires the root
index bytes to match the candidate's original generic app shell and leaves that
root untouched. CI release.json declares public_html format1, directory public-html
and source_sha. This component remains anonymous build output, not a separate
release archive or deployment service. Standalone review archives stay ineligible
for the existing deployment command.

The existing Python helper verifies the declared contract, source SHA/clean flag,
seven-route allowlist, required documents, exact file inventory and every SHA256
before dependency installation or any switch. CI performs semantic HTML checks;
the VM needs no Node/rendering process. Legacy releases are accepted only while
active.json has neither a public_html descriptor nor a public_html_required guard; a successful compatible deployment
persists that guard so subsequent incomplete/legacy candidates fail before switch.
This monotonic capability guard does not change Nginx or activate rendering.
An earlier compatible descriptor also requires the component, covering packages
previously deployed by the legacy helper. Installed legacy helpers do not enforce it, so helper installation is mandatory
before any configuration activation. Keep rollback releases intact; automatic
recovery restores the prior release and metadata/guard state.

Local tests cover failed compatible-candidate recovery/retry, retained guard,
legacy downgrade rejection before dependency install, missing shell, dirty/wrong
source, tampering, extra files and symlinks. The isolated Nginx test now serves the
nested packaged component and parent release.json. A real historical clean CI
artifact was locally packaged and accepted by the updated VM validator. These
checks do not establish an installed helper or live paired configuration rollback.


### Helper-only upgrade procedure (requires approved operator action)

The installed helper hash observed read-only on 2026-12-01 matches the old
repair-mvp helper (see SEO validation). Upgrade only the reviewed
`/usr/local/sbin/deploy-staging.py` under the existing deployment lock: save its
bytes/owner/mode in a root-only backup, verify the selected source commit/hash,
syntax-check the candidate, install root-owned mode0755 through an atomic sibling
rename, and verify the installed fingerprint. Retain the backup for recovery.
Do not rerun install-staging-cd.sh for a helper-only upgrade: it also rewrites
SSH authorized_keys, sudoers and staging-cd.env. Existing key, dispatcher,
permissions and environment selection should remain intact during this upgrade.
The source PR did not perform installation. The owner-authorised 2026-12-02
operation installed only the reviewed helper; it did not rerun the installer.


## 2026-12-02 staging rendering activation

User explicitly requested activation after PR97/98 staging verification. Release
selection remains c18469a/run719 for both components. The existing deployment
lock serialized the operation. Reviewed helper82fc5604 is installed; Nginx selects
`/var/www/rushx-staging/staging/public-html`, /release.json still reads the parent
release, and FRONTEND_INDEX_HTML selects the nested generic app-shell.html.
Existing noindex, API prefix/headers, Studio, payment alias, TLS and DNS remain.

Root-only backup:
`/opt/rushx-staging/cd/rendering-backups/20261201T222811Z`
(The directory uses UTC; activation was 2026-12-02 in Asia/Kolkata.)
It contains baseline.json with source paths, file modes/owners and fingerprints,
original nginx/environment/helper/active/dropin bytes, full prior Nginx config,
and activation.json. Environment backups remain on the VM; never commit them.

After a successful first switch, an injected acceptance failure exercised actual
restoration of config/fallback/helper/metadata with the release SHA unchanged.
Old CSR HTTP/API/private/Studio/release/fallback checks passed; rendering was then
reapplied and verified. This is a live configuration restoration rehearsal, not a
claim that a different failed application release was deployed. Nginx syntax
passed before reloads. A drop-in mtime notice from restoration was cleared with
systemctl daemon-reload; final NeedDaemonReload=no and backend active.

For recovery, take the same deployment lock, inspect baseline.json, and restore
the saved file bytes/ownership/modes and matching release selection as a pair.
Run daemon-reload if restoring the service drop-in, nginx-t before reload,
restart the staging API for restored environment selection, reload Nginx, and
verify old CSR pages/API/private/Studio/release metadata and actual process
fallback before reporting success. Never restore only an old helper or legacy
frontend while leaving rendered routing active. Keep backups and rollback release
paths until the next reviewed retention decision. Detailed hashes/check scope are
in canonical SEO validation; source application/assets were not changed.


## Nexon route expansion — pre-merge gate (2026-12-21)

The proposed eighth public route requires upgrading the installed helper and
adding an exact Nginx route/slash redirect before its integration merge can trigger
CD. Source supports seven-route rollback packages. Current live seven-route state
was read-only verified; no configuration changed. Follow the feature's
[rollout checklist](../specs/nexon-ev-charger-repair/rollout.md), including approvals,
fingerprints, full Nginx test, staging noindex and independently selected production
backend. Historical seven-route references above remain dated evidence.


### Nexon gate resolved and staging verified — 2026-12-21

Owner-approved compatible helper and the two Nexon exact/slash Nginx locations
were applied under the existing deployment lock with backups and syntax/health/
rollback-preflight verification. PR110 then merged86e5ed4; mainline50782419162/run780
passed test+deploy. Operator SSH verified both component revisions, active backend
and retained acdce93/run769 rollback artifacts; public and browser checks passed.
Staging noindex remains; no production changes. Current fingerprints, backup path,
recovery guards and actual evidence live in
[feature rollout](../specs/nexon-ev-charger-repair/rollout.md) and
[final validation](../specs/nexon-ev-charger-repair/validation.md).
The prior pre-merge gate paragraph is historical preparation, now resolved.


### PR112 image/navigation rollout — 2026-12-21

After owner merge approval, PR112 mergedd84b294. Mainline50803470236/run793 passed
CI and automatic staging deployment. Operator SSH verified both component paths,
active backend/process cwd and validated retained86e5ed4/run780 rollback package.
Live HTML and375/1280 light/dark browser checks confirmed photo/logo/pause/reduced
motion and Home/Services/footer navigation. Stage noindex remains, with no additional
helper/Nginx/environment/key changes. Production was not changed. Full paths,
fingerprints, test evidence and recovery distinction: Nexon validation/rollout latest
checkpoints. Dedicated checker publickey denial is recorded there; operator SSH was
used for actual release evidence.
