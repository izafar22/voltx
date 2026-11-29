# Trust and service-claims assessment — 2026-11-29

T008 IN_PROGRESS. Owner “lets proceed with the plan” authorizes source/evidence
assessment and preparatory measurement design. No public copy, schema, profile,
review solicitation, messaging or deployment is performed. Business facts remain
canonical in [design section 2](design.md#2-evidence-and-uncertainty); this document
classifies evidence and publication limits rather than creating a second fact store.

## Evidence inventory

| ID | Claim/evidence topic | Current evidence and confidence | Publication decision / next verification |
|---|---|---|---|
| CL01 | Four vehicle categories and multi-brand chargers | Owner-confirmed; not independently tested across models | Can inform qualified copy briefs; exact models, ratings, connectors and safe testing need technical review. No universal repair-success or manufacturer-authorization claim |
| CL02 | Shop address, visits and daily hours | Owner-confirmed canonical facts | Prepare consistent business-info brief; actual signage, map pin, exact business name and GBP identity/eligibility still need verification. Pickup coverage is not premises in each NCR city |
| CL03 | Free Delhi NCR pickup | Explicit owner confirmation | Can inform qualified brief; scheduling/handling arranged per enquiry. Do not infer free return delivery, instant pickup or turnaround guarantees |
| CL04 | Website enquiries 24/7 | Owner description, not uptime measurement | Say online enquiry availability; staffed shop/support/pickup hours remain distinct |
| CL05 | Transparent WhatsApp lifecycle updates | Owner-reported operation; source implementation documented in existing WhatsApp specs | Explain intended workflow subject to consent/delivery limits. No live provider test performed here; do not claim every message delivered or activate provider gates |
| CL06 | Inspection, quotation, approval, repair/testing and return | Public source copy in content.js/StoryPages.jsx; source establishes statements, not completed real repairs | Preserve qualified scope and approval language; verify actual case evidence before claiming measured outcomes |
| CL07 | Real workshop/technician imagery | Owner confirms genuine images are not yet available; existing asset manifest identifies illustration/generated imagery; hero provenance does not verify actual staff/facility | Existing illustrations are not shop evidence. Obtain genuine permitted shop/signboard/workbench material; remove private details/metadata before publication. Do not relabel existing imagery as real |
| CL08 | Technical reviewer | Owner nominated self; public name/title/qualifications not supplied | Reviewer must approve actual article/claim revision and date. Nomination is not approval or certification; no invented credential |
| CL09 | Completed repair cases/test outcomes | DEFERRED: owner will provide genuine details later; no usable case evidence currently supplied or reviewed | Do not publish success rates, before/after claims or results yet. Need permitted equipment/fault/diagnosis/work/test/limitations evidence with technical sign-off |
| CL10 | Testimonials/reviews | No authenticated genuine customer-review evidence assessed | No fabricated quotes, review counts, stars or incentives. Customer names/phone/order IDs do not enter Git. Genuine feedback and permission must be verified separately |
| CL11 | Warranty/price/turnaround | Existing FAQ says quote-specific warranty; no blanket duration/price/time supplied | Preserve quotation-specific limits. Do not borrow competitor pricing, warranty or service guarantees |
| CL12 | Google trust/rank claim | GSC sampled indexing/search visibility verified in prior checkpoint | Indexed does not mean endorsed, certified, top-ranked or qualified leads. No Google-approved/recommended badge or guaranteed ranking language |

Sources inspected at this branch: `frontend/src/pages/public/content.js`,
`frontend/src/pages/public/storytelling/StoryPages.jsx`,
`docs/visual-storytelling/asset-manifest.json`, existing design/business inputs,
baseline and WhatsApp workstream references. This is a repository/evidence audit,
not proof of the current deployed revision or a new live operational acceptance.

## Evidence acquisition and editorial acceptance

Owner input requested in this session: availability/permission for genuine
shop/signboard photos, one anonymisable completed repair case, and preferred public
reviewer name/title. Pending response is not refusal or approval. No credentials,
customer identity or raw job record requested. Missing case evidence blocks case
claims only; confirmed address/hours/pickup facts need not be repeatedly re-collected.

Case brief acceptance: identify charger category/model only where permitted; describe
reported symptom separately from diagnosed cause; state authorised work, actual
safe tests and limitations; no invented repair success, photos or result. Owner
technical review must reference exact draft/revision and date. Keep private consent
records outside Git; commit only permitted redacted content and a non-sensitive
approval reference. If permission is absent, omit the case and continue other work.

For local discovery, Google documents relevance, distance and prominence; accurate
business information supports relevance but cannot guarantee coverage/rank for all
of Delhi NCR. [Google local ranking guidance](https://support.google.com/business/answer/7091).
Self-serving business reviews do not qualify the business's own LocalBusiness or
Organization pages for review stars. Do not invent Product markup to obtain them.
[Google review snippet guidance](https://developers.google.com/search/docs/appearance/structured-data/review-snippet).
Structured data implementation remains separately scoped and must match visible,
verified information; none is created in this assessment.

## Next checkpoint

T008 remains IN_PROGRESS pending owner evidence and specific claim review.
T007 controlled observations and T006 independent lab repeats remain outstanding;
T009/T010 activation/approval dependencies are unchanged. [Measurement protocol
proposal](rank-measurement-protocol.md) is preparation only. No keyword/page is
approved by this document. Proceed with evidence-backed commercial briefs when
applicable research and review gates are satisfied, without waiting for optional
case material that will not be used.


## Owner evidence update — 2026-11-29

Owner states a repair example is available and follows the repair workflow, while
images are not yet available. This confirms availability only, not case facts,
completion/success, specific tests, WhatsApp delivery or permission to publish.
Requested a non-identifying account of equipment, symptom, diagnosis, quotation/
approval, work, tests/outcome and logistics/updates, plus permitted anonymous use.
A text-only case can proceed once verified and approved; images are not a mandatory
blocker. Do not use generated images as proof of this real repair or request customer
names, phone numbers, addresses, job IDs, invoices or message screenshots in Git.
T008 stays IN_PROGRESS; reviewer public name/title remains unresolved.


## Superseding owner clarification — 2026-11-29

Owner will provide a repair example with genuine details later. Current state:
DEFERRED / no usable case evidence supplied. The earlier availability statement is
historical and does not establish an existing verified case. No conclusion about
all past repairs or acquisition channels is inferred. Do not use a case, outcome,
testimonial or repair-success claim until genuine facts and publication permission
are reviewed. Images remain unavailable. Optional case material does not block
research or briefs that omit those claims; other T008 technical/evidence gates
remain in place. No further case details requested now.


## Research completion reconciliation — 2026-11-29

Current tasks.md supersedes earlier progress wording. T007 candidate research and
T008 claims inventory are scoped DONE against their stated acceptance criteria;
unknown ranks/volumes and deferred case/images remain explicit, not filled in.
T009 protocol/cohort and T010 draft page mapping are now IN_PROGRESS. Actual
cohort/mapping approval, controlled ranks and technical review of publishable copy
remain outstanding. Research completion is not publication or implementation approval.
Draft map: [keyword-page-map.csv](keyword-page-map.csv), one proposal per keyword;
register assignments remain UNASSIGNED pending review.
