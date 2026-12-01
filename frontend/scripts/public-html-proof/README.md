# Local services HTML proof

Experiment only; normal build, CI packaging, app startup and deployment do not
invoke these scripts. Output is outside the repository in the OS temporary
directory. Requires installed frontend dependencies and an existing frontend build.

From repository root:

```sh
CI=true yarn --cwd frontend build
node frontend/scripts/public-html-proof/build.cjs
node frontend/scripts/public-html-proof/serve.cjs
# Separate terminal:
node frontend/scripts/public-html-proof/verify.cjs
```

Open http://127.0.0.1:4189/services for the hydration proof. Stop server with Ctrl-C.
No-JavaScript extractability is verified by HTTP/HTML parsing, not a browser's
JavaScript-disabled visual mode. Existing built CSS/images are served read-only.
The local server serves only the exact services route and static/proof assets;
all app/private/unknown requests return 404, deliberately without API access.

The proof reuses ServicesStory and shared route metadata. It excludes PublicPage
header/footer, theme/account state, FAQ and lifecycle interactions. Outgoing React
Router Links retain their real hrefs but full-app navigation is not implemented
in this isolated proof: do not use it as a booking demo. Hydration and native
service-category hash navigation were checked; full-app parity remains future
work. Generated HTML/bundles must never be copied into a production release.
