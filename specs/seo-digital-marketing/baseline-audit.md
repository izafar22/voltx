# Public SEO baseline — 29 November 2026

Scope: SEO-T002 authorized public-only tranche. Status: **public URL/rendering/funnel
baseline completed for the stated sample; broader SEO audit and measurement incomplete**.
Source/activation: owner said “ok proceed” after proposed task-plan review. No private
accounts, login, submissions, customer messages or website/configuration changes.

## Provenance and method

- Repository base: `89120ad767e032b231198107b6389d8f31d3970c`; task-plan revision 1
  reviewed at PR #89 head `aab0f834979de1e63ee85141a40d25ad6c7bf1a0`.
- Read-only Python stdlib HTTP GET audit: `/tmp/rushx-public-baseline.py`. It fetched
  the actual public sitemap, then its 15 listed same-host URLs, robots, llms, one
  deliberately unknown path and signed-out repair entry. Twenty responses total,
  maximum three concurrent requests, no form mutations or retained cookies/secrets.
- Raw responses observed 2026-11-28 at 19:30:04–19:30:06 UTC, corresponding to
  2026-11-29 at 01:00:04–01:00:06 IST. The filename/report date is IST, not a falsely
  relabelled UTC source date. HTTP collection times, response identities and metadata
  persist in [sanitized public evidence](public-baseline-2026-11-29.json).
- Browser UI inspection on 2026-11-29 IST covered seven public React pages, one
  sampled Studio article, the expanded FAQ service-area answer and signed-out
  `/repairs/new`. DOM-backed metadata and accessibility snapshots were inspected.
  No customer/session data collected. No synthetic form submitted.
- HTTP metadata checks are source parsing, not Googlebot/Google rendering. The
  normal browser is a representative desktop session, not a mobile/CWV/axe test.
- No SSH release check was requested/performed. Served component SHAs are unknown;
  repository base is not asserted to be the production release.

## HTTP inventory

All 15 sitemap destinations returned HTTP 200 and retained their requested URL.
No duplicates were present in the observed sitemap URL list. This is not Google's
index count, a complete crawl of all possible addresses or proof of content quality.

| Public destination | Initial HTML | Initial title/canonical/H1 |
|---|---|---|
| `/` | React shell, 1,140 bytes | `RushX`; no canonical/H1 |
| `/services` | Same shell | `RushX`; no canonical/H1 |
| `/how-it-works` | Same shell | `RushX`; no canonical/H1 |
| `/about` | Same shell | `RushX`; no canonical/H1 |
| `/faq` | Same shell | `RushX`; no canonical/H1 |
| `/privacy-policy` | Same shell | `RushX`; no canonical/H1 |
| `/data-deletion` | Same shell | `RushX`; no canonical/H1 |
| `/blog` | Server-rendered | `Blog | RushX`; self canonical, H1 Blog |
| `/blog/ev-vehicle-explained` | Server-rendered | Distinct title/H1, self canonical |
| `/blog/ather-ev-charger-vs-ola` | Server-rendered | Distinct title/H1, self canonical |
| `/blog/ev-charger-types-india` | Server-rendered | Distinct title/H1, self canonical |
| `/blog/dc-fast-charging-good-or-bad` | Server-rendered | Distinct title/H1, self canonical |
| `/blog/ev-car-charging-station-near-me` | Server-rendered | Distinct title/H1, self canonical |
| `/compare/xuv-700-ev-vs-mahindra-be-6` | Server-rendered | Distinct title/H1, self canonical |
| `/compare` | Server-rendered | Compare title/H1, self canonical |

No meta robots or X-Robots-Tag noindex was observed for these sampled HTML responses.
Seven public React documents had identical initial-body SHA-256. This is expected
SPA-shell evidence, not proof Google treats the rendered pages as duplicate content.
Article JSON-LD included BlogPosting/Organization/BreadcrumbList/FAQPage in source;
syntax/semantic eligibility/rich-result appearance was not validated in this tranche.

| Discovery/control check | Observation |
|---|---|
| `/sitemap.xml` | 200, application/xml, parsed 15 same-origin canonical-shaped URLs |
| `/robots.txt` | 200; public crawling allowed; login/app/repair/admin/owner/API rules exclude selected paths; sitemap declared |
| `/llms.txt` | 200; service-area sentence states Delhi/NCR and conditional logistics |
| `/seo-baseline-missing-page-20261129` | Real HTTP 404 with React HTML shell, not a soft-404 200; rendered unknown-page content not assessed |
| `/repairs/new` | HTTP 200 app shell; signed-out browser subsequently navigated to `/login` |

## Browser-rendered sample

| Page | Rendered title | Canonical | H1 |
|---|---|---|---|
| Home | Transparent EV charger repair in Delhi NCR / RushX branding | `/` | Repair when possible. Replace when necessary. |
| Services | EV charger repair services / RushX branding | `/services` | Different equipment. A focused assessment. |
| Process | How EV charger repair works in Delhi NCR / RushX branding | `/how-it-works` | Your repair journey, without the guesswork. |
| About | About our repair-first mission / RushX branding | `/about` | A repair-first way of thinking. |
| FAQ | Repair questions, answered / RushX branding | `/faq` | Clarity before you begin. |
| Privacy | Privacy Policy / RushX branding | `/privacy-policy` | Privacy Policy |
| Deletion | Data-deletion Instructions / RushX branding | `/data-deletion` | Data-deletion Instructions |
| Charger-types article | EV Charger Types in India: What They Are and What Fails | Matching article path | Matching article title |

Canonicals resolved to HTTPS evchargerrepair.in. Each sample exposed one H1; the
metadata helper reported no robots noindex. All inspected images had an alt attribute;
that does not establish meaningful alt quality, image provenance or full accessibility.
Browser metadata was read after normal rendering. It does not establish Google's
chosen canonical, render success or indexing latency.

## Public funnel, service and trust observations

- Home Book a Repair and four service assessment links point to existing
  `/repairs/new`. In this signed-out session it led to `/login` with phone OTP and
  Google sign-in choices. No phone, credentials or OTP entered, provider invoked,
  signup completed or enquiry created. Authenticated form/resume/conversion behavior
  is NOT TESTED; no conclusion that sign-in causes abandonment.
- Existing services are framed as PCB/control-board, AC, DC and supporting power
  electronics assessments with feasibility/compatibility limits. The sampled public
  service taxonomy does not explicitly foreground e-rickshaw/scooter/car/truck
  categories recently confirmed by the owner; this is a content opportunity, not
  proof those services are unavailable.
- Current service footer says doorstep collection is not promised. Owner confirms
  pickup exists; exact availability/charges/handling remain unresolved. A qualified
  pickup explanation could reconcile this, but unconditional doorstep promises
  are not justified.
- Process page shows the five-step journey and eight-stage illustrative lifecycle,
  optional WhatsApp milestones and dashboard tracking. This is presentation evidence,
  not independent confirmation that production messages deliver at every stage.
- About page explains multi-brand independence and quotation-based terms. Genuine
  shop address/hours/visitation, named technical reviewer and permitted real case
  evidence were not established by this sample. Owner-reported shop existence remains
  distinct from validated public details; do not create a fictional address/profile.
- Expanded FAQ service availability states Delhi/NCR, consistent with llms and current
  owner acquisition scope. The sampled article introduction mentions Delhi NCR or
  Mumbai, requiring claims review; actual Mumbai operations were not verified.
- The charger-types article links to home and related reading. Its inspected main
  body contained no `/services` or `/repairs/new` link, although shared navigation
  links services. This supports a contextual-enquiry-link hypothesis, not measured
  conversion loss or a recommendation to add excessive CTAs.

## Findings, limitations and next evidence

Detailed severity, confidence and proposed checks are in
[technical-findings.md](technical-findings.md). No fix is implemented.

Priorities: reconcile the broader location claim and qualified pickup/category
information, verify Google's rendering/canonical with authorized GSC, then evaluate
content-to-enquiry links and business evidence. Do not assume SSR migration is needed.

Out of scope/not run: GSC/account inspection, actual Google index/keyword baseline,
GBP eligibility/account review, authenticated repair submission, provider deliveries,
customer/finance data, field CWV/lab performance, full mobile/accessibility testing,
complete backlink/competitor research, site-wide content safety or schema audit,
host redirect/security audit and production release identity. Private-source
availability and business gaps are recorded in [validation.md](validation.md).


## Read-only measurement follow-up — 2026-11-29 IST

Owner “ok lets proceed” activated T005 read-only source-access inspection and T006
public performance measurement. No settings/indexing request, account creation,
tracker installation, publication or release was authorized or performed.

### Public PageSpeed evidence

The unauthenticated PSI v5 API returned HTTP 429 / RESOURCE_EXHAUSTED at
2026-11-29T05:24:41Z. No key was supplied or retained. The public PSI browser UI
subsequently returned the following mobile results:

| URL | Report time IST | Field data (latest 28-day period shown) | Single lab sample |
|---|---|---|---|
| `/` | 10:54:56 | This URL selected; assessment Failed; p75 LCP 3.5 s, CLS 0, INP N/A; FCP 3.1 s, TTFB 1.2 s | Performance 70; FCP 2.0 s, LCP 10.2 s, TBT 120 ms, CLS 0, Speed Index 4.4 s |
| `/services` | 10:55:15 | No Data; no URL/origin field pass inferred | Performance 72; FCP 1.8 s, LCP 10.1 s, TBT 70 ms, CLS 0, Speed Index 4.0 s |

Sources: [homepage first report](https://pagespeed.web.dev/analysis/https-evchargerrepair-in/nv9sav8z254dbqja7u07f5?form_factor=mobile),
[homepage repeat](https://pagespeed.web.dev/analysis/https-evchargerrepair-in/rzdexb254qrvizbhc3ddph?form_factor=mobile),
[services report](https://pagespeed.web.dev/analysis/https-evchargerrepair-in-services/dz89ynz0vo4b6n0rq86864?form_factor=mobile).
The homepage repeat displayed report time 10:55:31 but retained capture time
10:54 and identical lab values. Independence could not be established, so it is
not counted as a second independent lab run. No three-run median is claimed.

Both displayed Emulated Moto G Power, Lighthouse 13.6.0, Slow 4G, initial page
load, single-page session, HeadlessChromium 157.0.8103.38. Test datacenter was not
established. Services capture time: 10:55 IST. Public UI observations, not retained
Lighthouse JSON/trace exports. Raw millisecond precision is not inferred from
rounded displayed seconds. Exact field collection date boundaries/sample count
were not exposed in the inspected view. Field data is historical, lab data synthetic;
TBT is not INP. [Google PSI methodology](https://developers.google.com/speed/docs/insights/v5/about)
explains p75 and the trailing window. Lighthouse SEO 100 on both pages is a basic
check result, not evidence of indexing, authority, rankings or lead generation.

Suggested investigations from both reports: caching, render-blocking requests,
image delivery and unused JavaScript/CSS. Their estimated savings are diagnostic
hypotheses, not measured gains or approved changes. Inspect LCP element and network
waterfall/source before selecting any implementation. T006 remains IN_PROGRESS:
three independently captured comparable runs per selected template and remaining
representative-template/mobile checks are outstanding. Missing field coverage is
recorded rather than fabricated.

### Search Console access checkpoint

No purpose-built GSC connector was available in this session. The available browser
had no existing tabs/authenticated GSC session. Opening Search Console reached its
public about page; Start now reached Google's email sign-in screen. No account
identifier, password or OTP was entered, and no private property/report was inspected.
T005 is BLOCKED on owner sign-in to the existing authorized account, then confirmation
of the actual property. Next: inspect read-only aggregate search/indexing evidence
with source window/filters and safe-storage review; never commit sensitive queries,
personal URL parameters, account/session data or raw private exports. Owner access
reported earlier does not establish agent access. No indexing request or new
ownership verification should be performed. M01–M05 remain unavailable.


## Authenticated GSC follow-up — 2026-11-29 IST

Owner returned “signed in”; authorized read-only inspection resumed in Chrome using
the owner-designated RushX account. Domain property `sc-domain:evchargerrepair.in`
was selected from the property chooser. Earlier sign-in blocker is resolved for this
session; future sessions must recheck actual access, not assume persistent credentials.
No account permissions/settings, live tests, indexing requests or validation submissions
were changed. No exports/screenshots/cookies or private analytics rows saved to Git.

Search Results report was accessible: selected “3 months”, Web (text), no additional
country/device/page/query filter displayed, daily chart. Chart described available
observations from 11 November through 27 November 2026; last update “3 hours ago”.
This is a partial available history, not evidence of a complete three-month baseline.
Totals and query samples were reviewed in the authenticated source and summarized
to the owner in chat; they remain outside Git pending D05 external-storage/retention
and aggregate-suppression decisions. No rank cohort or Delhi-only rank was inferred
from property-wide average position; clicks are not qualified enquiries. Recovery:
open the domain property > Performance, reproduce the stated filters and record
current source dates before comparing; rolling totals may change.

Page indexing: All known pages selected; header last update 23/11/2026. Exclusion
categories displayed “Blocked by robots.txt” and “Crawled - currently not indexed”.
The latter's inspected examples were `/privacy-policy`, `/data-deletion` and
`/blog/ev-charger-types-india`, with last crawls displayed 25 November. Header date,
first detection 24 November and later example crawl dates disagree chronologically;
record source discrepancy, do not manufacture one consistent freshness date. Robots
exclusion examples were not inspected; do not assume they are unwanted exclusions
or recommend unblocking protected app routes. No validate-fix action performed.

Indexed URL Inspection (stored Google record, NOT live test):

| Public URL | Result | Crawl/allowance | Canonical / discovery |
|---|---|---|---|
| `/` | URL is on Google; Page is indexed | Googlebot smartphone; fetch Successful; crawl/indexing allowed Yes; displayed last crawl 28 Nov 2026 22:01:32 (timezone not established) | User canonical self; Google canonical Inspected URL; sitemap listed |
| `/services` | URL is on Google; Page is indexed | Googlebot smartphone; fetch Successful; crawl/indexing allowed Yes; displayed last crawl 13 Nov 2026 09:49:18 (timezone not established) | User canonical self; Google canonical Inspected URL; referring page homepage; Sitemaps field Temporary processing error |

Homepage “View crawled page” HTML contained its specific title, canonical, H1,
service content and internal links. This narrows F001: Google rendered substantive
content for this historical sample. It does not prove every React URL is indexed,
all resources loaded, current live rendering, rankings or need for an SSR migration.
Services sitemap processing message coexists with indexed status; investigate
freshness/discovery before interpreting it as an indexing failure.
GSC Overview showed no mobile/desktop CWV data; earlier public PSI homepage field
sample had data. Scope/source/timing differ; neither is substituted for the other.

T005 now IN_PROGRESS: source identity/access and representative index evidence
verified, but private baseline persistence/source windows and remaining coverage
must be resolved before complete acceptance. Next: D05 safe external evidence
handling, fixed source-window baseline, robots exclusion review and remaining
representative URL evidence. M01–M04 are accessible/observed, not a durable numeric
baseline; M05 has scoped index evidence. No private metrics are fabricated or lost
behind a false completion status.


## Performance/search recheck — 2026-11-29, 17:19–17:21 IST

Latest owner progression authorizes public measurement/research continuation.
Mobile PSI default settings match earlier display: Moto G Power, Lighthouse 13.6.0,
Slow 4G, initial single-page load, HeadlessChromium 157.0.8103.38. Datacenter/release
revision unknown; no live release check. New publicly observed UI samples:

| URL/report | Capture shown | Score/FCP/LCP/TBT/CLS/Speed Index |
|---|---|---|
| [Home A](https://pagespeed.web.dev/analysis/https-evchargerrepair-in/pcbqjnxwbjevy74yjq6daq?form_factor=mobile) | 17:19 IST | 69 / 2.0 s / 10.2 s / 140 ms / 0.044 / 4.5 s |
| [Home B](https://pagespeed.web.dev/analysis/https-evchargerrepair-in/1hk44jva895y26bxaqa751?form_factor=mobile) | Still 17:19; report 17:20:18 | Same displayed metrics as A |
| [Home C](https://pagespeed.web.dev/analysis/https-evchargerrepair-in/2im0gm82eaoxcp2a18xfnp?form_factor=mobile) | Still 17:19; report 17:20:38 | Same displayed metrics as A |
| [Services](https://pagespeed.web.dev/analysis/https-evchargerrepair-in-services/ummscq6tutjv3z9syfqsf7?form_factor=mobile) | 17:20 IST | 71 / 1.8 s / 9.8 s / 100 ms / 0.001 / 4.1 s |

Distinct report links do not establish distinct captures. Home B/C independence
remains unverified; no median claimed and T006 remains IN_PROGRESS. Do not blend
morning/afternoon samples into a controlled baseline with an unknown served revision.
Home field view remained URL-level Failed, LCP 3.5 s, CLS 0, INP unavailable;
services field view remained No Data. Historic field scope/window boundaries still
not established beyond displayed latest 28-day period.

Home C expanded LCP breakdown identifies the workshop hero image. Displayed subparts:
TTFB 0 ms, resource delay 2,210 ms, load duration 600 ms, render delay 10 ms.
These diagnostic phase timings are recorded as displayed, not summed/relabelled as
the simulated 10.2 s metric. Image snippet already shows loading=eager,
fetchpriority=high, responsive srcset/sizes. Discovery audit lists initial-document
discoverability text, but inspected raw HTTP previously showed React shell; without
trace/indicator validation this does not prove server initial-HTML discovery.
Proposed investigation: actual request initiator/critical path, blocking CSS/fonts,
JS execution and image selection, before selecting an approved fix. No trace exported.
One document-latency insight displayed Error; no successful latency result inferred.

Google observation: exact `EV charger repair Delhi`, signed-out IAB, English/India
URL parameters, default desktop browser. Page heading Delhi, footer Patna Rural.
Selecting the visible New Delhi area option changed the exact query to
`EV charger repair near New Delhi, Delhi`; footer then Bhagalpur, Bihar (IP).
Therefore no controlled exact-query Delhi observation was achieved. No personal
location permission, home address, spoofed location or account change used. No
organic/local-pack position or absence-through-depth recorded. Directory/workshop,
training, AI overview and local charging-station features appeared; result presence
is intent research only, not verified competitor service claims or M06 baseline.
Concrete next route for ranks: approved location-capable provider or documented
Delhi-controlled manual collector; no paid tool/subscription authorized by this note.
