# SEO findings register — initial public baseline

Observed 2026-11-29 IST. Evidence: [baseline](baseline-audit.md) and
[HTTP snapshot](public-baseline-2026-11-29.json). All findings OPEN for scoped review;
no code/content/account change is authorized by the finding itself. Priority denotes
recommended investigation order, not a verified ranking penalty or SEO emergency.

| ID | Finding / affected sample | Classification / confidence | Proposed priority | Next check and acceptance |
|---|---|---|---|---|
| SEO-F001 | Seven public React URLs share raw JS shell, generic initial title and no raw canonical/H1; normal browser supplies unique metadata/content | Verified implementation characteristic; HIGH. Google-specific consequence UNKNOWN | P1 investigation | Authorized T005 Google render/index/canonical evidence first. If missing, compare minimal compatible fixes; accept only when representative rendered/indexed evidence and regressions pass. No automatic framework migration |
| SEO-F002 | Charger-types article names Delhi NCR or Mumbai; expanded FAQ, llms and current owner acquisition scope specify Delhi/NCR | Verified cross-page wording difference; HIGH. Actual Mumbai availability UNKNOWN | P1 claims review | Owner resolves any broader service claim; approved geography wording consistent across reviewed affected pages/metadata. Recheck live only after separately authorized publish |
| SEO-F003 | Owner confirms pickup and broad vehicle categories; sampled commercial taxonomy focuses on equipment categories and footer avoids doorstep promises | Verified owner/source gap; HIGH. Detailed terms UNKNOWN | P1 commercial brief | Confirm pickup limits/charges and equipment distinctions; review qualified copy explicitly naming owner categories without guaranteed success/ratings/brand claims |
| SEO-F004 | Sampled article main body links home/related content but no direct services/repair-entry link | Verified sampled link pattern; HIGH. Commercial impact UNKNOWN | P2 mapping/UX review | Validate repair intent, propose useful contextual service/enquiry link, review user journey and metadata; measure permitted outcomes later rather than infer uplift |
| SEO-F005 | Physical shop is owner-reported; public address/hours/visits, technical reviewer and authentic permitted case evidence unconfirmed | Evidence gap, not proof absence; HIGH confidence in missing verification | P1 owner input before local claims | Confirm public facts and permissions; verify eligibility/ownership before GBP design/actions. No address or review fabrication |
| SEO-F006 | Signed-out repair entry reaches sign-in; authenticated enquiry flow not exercised | Verified boundary; HIGH. Abandonment/persistence UNKNOWN | P2 funnel research | Approved synthetic test environment and relevant scope needed to assess resumption/validation; no production enquiries or message sends |
| SEO-F007 | Sitemap contains broad EV/charging-location/comparison content alongside repair-adjacent guides | Verified content scope; HIGH. Traffic/lead contribution UNKNOWN | P2 content-intent research | Match query/page evidence and actual service relevance; propose update/retain/consolidation only with evidence; no immediate deletion/noindex |

Positive controls: all 15 sitemap destinations returned 200; no duplicate sitemap
locations; sampled unknown URL returned 404; robots is available and points to sitemap;
all eight rendered sample pages have H1/canonical; Studio sample has HTML content.
None proves complete index coverage, policy compliance, rich-result eligibility,
performance or ranking. No P0 critical failure established by this sample.

Implementation routing: T002 evidence informs T005/T006 and later T010/T011 before
selected T017/T018 changes. F002/F003/F005 involve business/editorial review, not
merely technical tickets. Existing route/SEO tests must be extended only where
approved changes need it. Do not alter protected auth/repair/payment behavior for SEO.


Owner follow-up, 2026-11-29: F005 now has owner-confirmed public address, shop-hour
window and customer visitation plus owner technical-reviewer nomination. F003 pickup
existence was already confirmed, but coverage/charges/handling remain pending.
Canonical facts/provenance are in [design section 2](design.md#2-evidence-and-uncertainty).
These resolve missing owner inputs only: prior public-page observations remain
historical evidence, public copy has not changed, and independent shop/profile/
claim verification is not complete. GSC/GBP owner access is now confirmed as
owner-reported, not actual agent access or measured source data.


Second owner follow-up on 2026-11-29 confirms every-day shop hours and free Delhi NCR
pickup. F003 now has explicit owner evidence for pickup area/price and F005 for the
daily hours window, with canonical facts in design section 2. Existing public-page
wording and baseline snapshots are unchanged. Contextual scheduling/handling and
claim/profile verification remain separate, not reasons to erase the supplied facts.


## SEO-F008 — Mobile loading performance (2026-11-29)

Verified public PSI homepage URL-level field p75 LCP 3.5 s, CLS 0, INP unavailable;
UI assessment Failed. Single mobile lab LCP: home 10.2 s, services 10.1 s.
Services field view: No Data. HIGH confidence in displayed results; root cause and
ranking/conversion impact UNKNOWN. P1 performance investigation, not a release or
ranking-penalty claim. [Sources/settings/limitations](baseline-audit.md#read-only-measurement-follow-up--2026-11-29-ist).
Next: complete T006 comparable independent repeats, inspect LCP element/waterfall,
then T011 selects scoped fixes. Target field p75 LCP <=2.5 s, CLS <=0.1, INP <=200 ms
where available; validate lab improvements against comparable medians separately.
Never turn unavailable INP or field data into a pass, or lab TBT into field INP.


## F001 Google-evidence follow-up — 2026-11-29

Homepage/services indexed records show successful smartphone crawls and self canonical
selection. Homepage crawled HTML contains rendered content/metadata. The broad
hypothesis that Google cannot render this site is unsupported for this sample.
Raw-shell dependency remains an implementation characteristic; no blanket SSR
migration is justified by it. Historical crawls do not prove current/all-page success.
See baseline authenticated follow-up. Crawled-currently-not-indexed public examples
need content/index investigation, not automatic request-indexing or route changes.
Services discovery metadata reports a temporary sitemap processing error despite
indexed status; scope/freshness investigation remains. No source anomaly was fixed.


F008 recheck at 17:19–17:21 IST: new mobile lab samples home LCP 10.2 s/services
9.8 s; homepage hero identified as LCP element and already eager/high priority.
Repeat links reused the displayed capture, so no three-run median. Critical-path
trace needed before implementation; see dated baseline. Do not prescribe adding
existing loading attributes or claim precise root cause from savings estimates.


## F008 source-backed investigation shortlist — 2026-11-29

Batch source inspection: frontend/public/index.html loads an external Inter 600
stylesheet; frontend/src/index.css imports Outfit, Manrope and IBM Plex Mono via
Google Fonts; design tokens select those latter three families. This identifies
multiple external font stylesheet paths, not proof that Inter is unused everywhere
or a quantified LCP cause. StoryImage already supplies eager/high priority for hero,
responsive sources, dimensions and async decoding. Do not add duplicate attributes.
Next scoped experiment proposal: inspect request initiators/font usage and simulate
one minimal font-delivery change on staging/local; compare independently captured
same-revision/template medians before selecting a production fix. Image selection,
CSS/JS critical path and actual delivered cache headers remain hypotheses to test.
No font removed, preloaded, self-hosted or deployment/header setting changed.
This advances source diagnosis while T006 repeat independence is unresolved; T017
implementation remains PLANNED. Existing app visual/theme/accessibility gates apply.
