# Local public HTML proof

Isolated experiment: normal build/start and deployment do not invoke it.
The Tests workflow separately generates and uploads a review candidate. Output lives in the OS temporary directory outside frontend/build.

From repository root, with frontend dependencies installed:

```sh
CI=true yarn --cwd frontend build
node frontend/scripts/public-html-proof/build.cjs
node frontend/scripts/public-html-proof/serve.cjs
# Separate terminal:
node frontend/scripts/public-html-proof/verify.cjs
```

Open http://127.0.0.1:4189/services. Stop server with Ctrl-C.
Seven existing public routes reuse PublicPage, route metadata, AuthProvider and
ThemeProvider via shared AppFrame. No separate public-copy source. Initial HTML is anonymous; client
auth resolves only against synthetic GET /api/auth/me on this loopback server:

- Default: 401, signed out.
- /services?proof-user=customer&proof-delay=1500: delayed synthetic customer.
- /services?proof-user=error: synthetic 503 (available fixture, not a full tested
  auth-failure acceptance claim).

No cookies, production credentials, API forwarding or customer data. A synthetic empty customer-profile GET supports form entry. Other API requests
are not forwarded and mutations return405. Known app/private HTTP routes get a
separate empty app-shell (createRoot); public HTML hydrates the real App route
tree through shared AppFrame providers. No placeholder protected screens.
Signed-out booking/login, synthetic customer repair-form entry and session-error
retry boundary checked without submission. Studio/blog/compare and real backend
operations are deliberately not served by this experiment. Trailing slash/config/real-404
integration remains before rollout. Do not treat proof as a booking demo.

No-JavaScript extractability is checked by HTTP/HTML parsing, not a browser's
JS-disabled visual mode. Existing build CSS/images served read-only. Browser
checks cover hydration, synthetic auth, theme toggle/restoration, menu, FAQ and
lifecycle controls; see canonical SEO validation for exact executed scope.

ThemeProvider's optional initialTheme ensures deterministic markup, then restores
real browser preference before persisting it. Normal application callers omit
this option. Normal index.js uses createRoot for unmarked documents and validates
the route before hydrating explicitly marked candidate documents. No production hydration or
routing rollout performed. Generated output must never be copied to production.


## Normal-bundle local artifact candidate

```sh
CI=true yarn --cwd frontend build
node frontend/scripts/build-public-html-candidate.cjs
node --test frontend/scripts/public-html-artifact.test.cjs
# Pass the temporary candidate path printed by the generator:
node frontend/scripts/public-html-proof/serve.cjs /absolute/temp/candidate/path
```

Candidate server uses port4190. Generation copies the normal build into a unique
OS temporary directory, generates seven public documents plus a separate empty
app-shell.html, and reuses normal hashed bundles/assets. It never modifies the
normal build directory. The SVG loader resolves URLs through asset-manifest.json.
The file inventory/checksums, route markers, metadata presence, local references
and empty generic shell are validated. A manifest records source SHA and dirty
status; a dirty local artifact is not exact-commit CI evidence. Tests require a
fresh generated candidate (the generator writes an OS-temporary pointer).

The validator's --release mode deliberately rejects local candidates. Deployment component packaging and helper validation are implemented in source;
helper installation and live Nginx activation remain pending. Do not deploy this output.
2026-12-01 normal-bundle browser check: synthetic account resolution, loaded logo,
theme toggle and Services-to-How-it-works navigation passed with no captured error/
warning logs. Below-fold lazy images were not all loaded in this check.


CI uses --ci-check to require a clean checkout matching GITHUB_SHA and packages
only a separate review archive under RUNNER_TEMP. Existing staging-release packaging retains frontend/build at the root and now
adds a validated public-html component through the existing package path. test-public-html-nginx.cjs requires Nginx (or
NGINX_BIN), starts its own loopback-only process with a temporary full configuration
and synthetic upstream, checks routing, and cleans up. No system config/reload used.
This fixture does not prove current staging/production configuration compatibility.


Offline staging review preparation (no live operations):

```sh
node frontend/scripts/prepare-public-html-staging.cjs /extracted/clean/ci/candidate /local/fresh/staging.conf EXPECTED_40_CHARACTER_SOURCE_SHA
node --test frontend/scripts/prepare-public-html-staging.test.cjs
```

Output is a unique temporary directory containing before/proposed Nginx config
and review.json with source/config/artifact fingerprints and unresolved gates.
Requires a clean-source candidate and the recognised staging layout. See the
paired activation/rollback section in docs/STAGING_CD.md. Normal CD packaging/helper compatibility is now implemented in source;
the updated helper must be installed and verified before activation; this tool
never installs configs or deploys its review candidate.
