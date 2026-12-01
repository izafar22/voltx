# Local public HTML proof

Local experiment only: normal build/start, CI packaging and deployment do not
invoke it. Output lives in the OS temporary directory outside frontend/build.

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
this option; normal index.js still uses createRoot. No production hydration or
routing rollout performed. Generated output must never be copied to production.
