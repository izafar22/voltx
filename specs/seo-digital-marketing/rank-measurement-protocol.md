# Keyword observation protocol — current checkpoint and historical proposal

## Current status — 2026-11-30

T009 IN_PROGRESS. Owner approved primary-v2 in canonical keyword-research.csv:
KW-001/002/003/006/007/008/010/011/014/017 (ten queries). New assignments to
/services approved in design section 17. Earlier candidate-only/primary-v1 wording
below is historical. No comparable city rank baseline established; no rank values
backfilled from owner screenshots, mixed queries or Bhagalpur browser samples.

Operational split: (1) GSC domain Web performance and page-index evidence, with
source dates/filters; (2) exact-query organic observations at verified city points;
(3) Maps/local-pack observations separately. GSC average position is not city
rank, and GSC query geography does not locate the searcher. Near-me needs a fixed
point in each intended city, not one NCR-wide position. Without a verified city
observation method, use UNKNOWN for that configuration and retain ad-hoc samples
only as labelled evidence. No spoofing, paid tool or automation activated.

GSC recheck 2026-11-30: default 3-month Web report chart available 11–28 Nov;
last-update label 3.5 hours ago. This predates production copy releases, so no
post-release uplift can be evaluated. Private counts/query rows remain outside Git
pending D05. Homepage/services indexed with self-canonicals; stored crawl freshness
is detailed in validation.md. Indexing status is not ranking success.

Next repeatable comparison: same property/search type/date boundaries and optional
page filter for /services; compare complete non-overlapping windows after post-
release data arrives. Choose/record source timezone and complete-day boundaries
before calculating changes. No comparison or lead conversion rate calculated now.
Weekly cadence remains proposed/manual; no schedule or unattended execution.

## Historical proposal — revision 1


Prepared 2026-11-29 IST. Preparatory T009 design only; T009 stays PLANNED because
T007 research is incomplete. No cohort/configuration is owner-approved, no rank
observation collected, no automation installed. The existing canonical
[keyword register](keyword-research.csv) remains the only target register.

## Proposed first cohort for review

Research-priority candidates KW-001/002/006/007/008/014 cover broad NCR/Delhi,
rickshaw/scooter/car and near-me intent. These are NOT primary targets yet.
KW-009 truck remains a candidate with weaker sampled intent evidence, not excluded
from actual services. D06 owner decision must record approved IDs, classification,
objective and rationale. Do not call candidate priority A an approved primary cohort.

## Configuration contract

- Proposed engine Google, mobile, English, organic web; exact query uses its stable
  KW ID. Hindi uses its own query/configuration; desktop is a separate configuration.
- Location is a fixed named Delhi observation point with verified provider/location
  setting. Exact reference point/provider not chosen; generic “Delhi NCR” or a query
  containing Delhi does not prove the search was conducted there. Local pack depends
  on proximity and needs a separate grid/configuration, not an organic rank number.
- Proposed depth: first 20 organic web results, with ads, local pack, shopping,
  video carousels and other features not counted as organic website positions.
  Record feature presence separately. Do not count an AI mention as organic rank.
- Proposed configuration ID format: `GOOG-DELHI-MOB-EN-ORG20-v1-KWxxx`.
  IDs remain PROPOSED until provider/location/method can be reproduced. Any change
  to exact query, engine, point, device, language, result type or depth versions
  the configuration. Do not combine mixed configurations in trends.
- Record UTC timestamp with IST display, collector/method, location evidence,
  login/personalization status, depth actually inspected, first RushX landing URL,
  position/status, and permitted evidence reference. Avoid customer/private URLs.

## Availability and history rules

If collection fails or location/configuration cannot be verified: UNKNOWN with
reason. If successfully inspected all approved depth and absent: NOT OBSERVED
WITHIN DEPTH. Never assign zero or an invented rank 21. Log actual smaller depth
and avoid asserting absence through 20 when only 10 were inspected.
Baseline is first valid observation after cohort/config approval, current is latest
valid same-config observation, historical best is minimum observed valid rank with
covered dates. No backfill from search-provider discovery order or GSC averages.
Top 3/10/20 are cumulative counts over a fixed approved cohort with explicit
missingness/denominator. Organic and local-pack histories never share a rank series.

Proposed cadence: manual weekly same-setting samples and monthly comparison;
calendar day/time/operator/capacity unconfirmed. This does not schedule future
execution. Later monitoring tooling must use approved provider terms/permissions;
no scraping bypass, fabricated geolocation or paid subscription is authorized.

## Acceptance before collection

1. T007 research conclusions available; owner approves D06 cohort/objectives.
2. Collector demonstrates reproducible location/device/language/depth; fix actual
   configuration and evidence storage. Use UNKNOWN while that is unavailable.
3. T009 records approval/provenance in existing tasks/validation/register; page
   assignments remain T010 after research/claims review.
4. Record valid samples in existing proposed metrics convention only when populated;
   do not create an empty alternate tracker or pretend a rank baseline exists.

GSC performance remains separate: source-defined average position is not exact
keyword rank or a Delhi-local pack position. Search visibility is diagnostic;
qualified organic enquiries remain the commercial objective. First-page targets
are objectives, never guarantees.


## Research completion reconciliation — 2026-11-29

Current tasks.md supersedes earlier progress wording. T007 candidate research and
T008 claims inventory are scoped DONE against their stated acceptance criteria;
unknown ranks/volumes and deferred case/images remain explicit, not filled in.
T009 protocol/cohort and T010 draft page mapping are now IN_PROGRESS. Actual
cohort/mapping approval, controlled ranks and technical review of publishable copy
remain outstanding. Research completion is not publication or implementation approval.
Draft map: [keyword-page-map.csv](keyword-page-map.csv), one proposal per keyword;
register assignments remain UNASSIGNED pending review.


## Owner target priority decision — 2026-11-29

Owner explicitly selected the recommended first set: Delhi/Delhi NCR charger
repair plus e-rickshaw, scooter and car charger repair. Canonical register primary-v1
contains KW-001, KW-002, KW-006, KW-007, KW-008 (five exact existing queries).
Truck, individual NCR cities and equipment-specific terms remain secondary research;
near-me and Hindi variants also remain research candidates, not silently added to
the approved primary denominator. Earlier candidate-only statements are historical.
This approves targeting priority, not measured rank, location configuration, page
assignment, specific public copy or publication. First-page objective remains
non-guaranteed. All ranks UNKNOWN; T009/T010 remain IN_PROGRESS.


## Repeatable three-city pilot packet — 2026-12-01

Use existing exact queries: KW-003 EV charger repair Noida; KW-010 EV charger
repair Gurugram; KW-011 EV charger repair Faridabad. Preserve case-insensitive
query wording/word order and record actual query. Initial target observation
method: manual mobile search from a physically present city observer, signed
out with personalisation disabled where available. Record browser/language,
Google-displayed location source, timestamp/timezone, inspected depth and first
RushX canonical URL. Do not retain private precise device coordinates in Git.
Use a fixed public observation point per city only after it is agreed/verified.
No observer or points assigned yet, so no active configuration or rank baseline.

Count first 20 organic website results separately from ads, Maps, AI, videos and
other SERP features. If only page one inspected, report that depth; no invented
rank beyond it. Compare weekly samples only under the same method/settings; no
unattended scheduler activated. GSC query rows/average position are separate,
not a substitute for city searcher location. The previous New Delhi Choose area
sample rewrote the query while the footer still reported Bhagalpur: excluded
from this controlled series.

Alternative for owner review: BrightLocal Local Rank Tracker documentation
describes localized organic/local results and city/ZIP inputs:
https://help.brightlocal.com/hc/en-us/articles/360020584993-What-is-Local-Rank-Tracker
This is a researched candidate, not an activated or validated India solution.
Before purchase/trial require confirmed India/three-city support, device/language
options, exact locality and reproducible sample, depth/export coverage and cost/
privacy review. No account, trial, billing or external configuration created.

Decision needed: available local observer(s), or owner-approved tool evaluation
and budget. Until then valid city measurements remain UNKNOWN; no forged
geolocation, network changes or raw automated Google rank scraping.
