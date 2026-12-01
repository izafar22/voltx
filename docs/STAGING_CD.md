# Automatic staging deployment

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


## Public HTML paired activation review packet (prepared, not activated)

Use `frontend/scripts/prepare-public-html-staging.cjs` with an extracted clean
CI candidate, a fresh local copy of the staging site configuration and its expected
source SHA. It validates the artifact, rejects unexpected or already patched
configuration, and writes before/proposed configs plus fingerprinted `review.json`
to a unique OS temporary directory. It performs no live operation. A PR run may
build a synthetic merge SHA; use the manifest's actual source, not an assumed PR
head. Run46681350896 supplied the exact push-head4bf0a9c review candidate used in
the 2026-12-01 packet rehearsal. Its review artifact is not a deployment release.

The proposed patch adds exact public locations/canonical slash redirects and
changes only the two known app fallback rules to app-shell.html. Raw public paths
normalised by Nginx redirect to the canonical spelling before hydration; encoded
Studio paths remain owned by the backend. Existing TLS, API forwarding, noindex,
payment alias, blocked docs and Studio proxy snippets remain in the snapshot.
Full included-configuration validation and actual backend tests are still needed.

Before any approved activation, complete these implementation prerequisites:

1. Make the existing CI staging-release package and installed deployment helper
   understand and validate the public HTML release contract. Every subsequent CD
   release must contain all public documents and the generic shell; otherwise
   persistent Nginx rules would break the next ordinary CSR deployment. Do not
   manually substitute the review tarball into the existing deployment command.
2. Account for `FRONTEND_INDEX_HTML` in the actual running backend. Select
   `/var/www/rushx-staging/staging/app-shell.html` for the FastAPI fallback and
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
