# SEO-000.04 — RushX organic acquisition strategy and design

Revision: 3 (commercial briefs and review packet). Status: **OWNER ACCEPTED DIRECTION FOR TASK PLANNING — INDEPENDENT REVIEW PENDING**.
Prepared 2026-11-28 (Asia/Kolkata). Requirements scope is approved in
[requirements.md](requirements.md). On 2026-11-29 the owner accepted progression
to task planning; data-dependent choices and operating defaults remain separately
gated, and independent review is pending.

## 1. Authority, objective and present checkpoint

The owner requested strategies so searchers needing EV charger repair can discover
RushX as a credible service. This authorizes preparation of this design proposal,
not implementation, publication, account configuration, outreach, data collection
from private systems, merge or deployment. No executable task tickets are created:
existing workflow requires design review before task-plan review/implementation.

Primary objective: qualified organic repair enquiries from the serviceable Delhi
NCR market. Commercial query visibility supports that outcome; broad traffic alone
is insufficient. Rank improvement and customer trust require evidence, not a badge
or a promise of Google recommendation. No guaranteed rankings, leads or timeframe.
Treat repair as a service; do not manufacture Product offers, stock or review data
just to seek product search features.

Branch base: `89120ad767e032b231198107b6389d8f31d3970c`, fetched origin/repair-mvp.
Requirements [PR #88](https://github.com/izafar22/voltx/pull/88) merged at that SHA.
Existing instructions, requirements and relevant metadata/CMS/test code inspected.
No new private account or live production release check is claimed here.

Current phase: strategy draft. Next action: review this proposal and confirm D01,
D02, D03, D07 and D08 inputs at their required stages. The owner facts in
section 2 partially answer D01/D02/D07/D08; remaining D01–D10 decisions stay deferred per
requirements. Recommendations here do not resolve them. M17/M18 remain optional,
disabled and separately gated. No persistent scheduler or unattended work is enabled.

## 2. Evidence and uncertainty

### Revision-specific verified source

- Public React routes set title, description and canonical after JavaScript runs:
  `frontend/src/pages/public/PublicPage.jsx`.
- Studio serves HTML and sitemap/llms through `backend/services/studio_cms.py`.
  Its static public list includes privacy/data-deletion pages. Existing route and
  discovery tests are `backend/tests/test_studio_cms.py` and `test_seo_files.py`.
- No SEO tasks.md, completed baseline or approved target-keyword dataset exists at
  this base. This draft must not be mistaken for completed research or a task plan.

### Historical read-only observations from the preceding session, 2026-11-28

- Direct HTTP checks of homepage, services, robots, sitemap and blog returned 200.
  Initial homepage/services HTML was a JS shell with title RushX and no canonical;
  browser-rendered homepage had a descriptive Delhi NCR title, H1 and canonical.
- Google browser `site:evchargerrepair.in` showed homepage/services/FAQ/about/blog
  and other pages. This establishes observed search visibility, not a complete
  index count or search traffic baseline.
- A sample Google search for EV charger repair Delhi NCR did not show RushX on the
  first results page. Browser IP location was Patna. This is not a reproducible
  Delhi-local rank, proof of absence for all users or an approved M06 baseline.
- The sitemap exposed repair-adjacent guides as well as broader charging-location
  and vehicle-comparison content. Their commercial conversion contribution is unknown.

These observations are not a full SEO audit. They motivate checks; they do not
justify declaring a rendering/indexing failure or deleting existing content.
Actual GSC performance/index status, source access, GBP eligibility, search demand,
competitor strength, independently verified shop details, customer evidence and lead
baselines remain UNKNOWN. No volume, rank, competition or revenue values are invented.

### Owner-confirmed business inputs — 2026-11-28

Source: direct owner clarification in this chat after strategy PR #89 was opened.
These are owner-reported business facts, not independent site, workshop or provider
verification, and not approval of this complete strategy or public copy.

| Topic | Owner-confirmed input | Remaining boundary before publication/operations |
|---|---|---|
| Vehicle categories | RushX handles EV charger repair across e-rickshaws, scooters, cars and trucks | Broad vehicle coverage is not a guarantee that every individual fault/model is repairable. Confirm equipment compatibility, parts, inspection/testing limits and repair feasibility per enquiry; do not infer every power rating, connector, onboard architecture or brand authorization |
| Facilities | RushX has a physical shop | Public address, hours, customer visitation, genuine permitted images and applicable GBP eligibility remain to be established |
| Logistics | Pickup service is provided; owner subsequently confirms Delhi NCR pickup with no pickup charges on 2026-11-29 | Scheduling, equipment-handling constraints and special arrangements unspecified; no immediate/same-day/24-hour or nationwide pickup promise |
| Geography | Delhi NCR is the current target market | No expansion beyond Delhi NCR; specific area availability/limitations still need recording |
| Customer communication | Existing transparent workflow provides consistent WhatsApp updates at repair lifecycle stages | Owner-reported operation; no new live message or runtime test. Preserve consent, current event/template contracts, delivery limitations and dashboard fallback; do not promise guaranteed delivery of every message |

D01 is partially clarified for vehicle categories, geography and pickup. D08 has a
physical-shop input, not a completed eligibility/ownership decision. D07 evidence,
D02 GSC/GBP access and other deferred decisions remain unresolved unless separately
confirmed. Approved requirements remain unchanged; future tasks must cite these facts
and distinguish remaining questions.

### Owner clarification — 2026-11-29: shop, hours, reviewer and source access

Source: direct owner reply in this chat, following the initial public baseline.
These are owner-confirmed public business inputs, not independently verified GBP,
postal, qualification, platform-access or workshop observations. Earlier UNKNOWN
statements describe the earlier evidence boundary and are superseded only as below.

| Field | Owner-confirmed fact | Remaining limit |
|---|---|---|
| Business name | Owner supplied “Rush x”; repository branding is RushX | Confirm exact real-world/GBP display spelling before any listing edit; no keyword-stuffed rename |
| Public shop address | C-29/184, behind Zakir Nagar Post Office, Jamia Nagar, New Delhi 110025 | Owner-reported business address; no coordinates, map pin, signage or postal/GBP verification performed |
| Shop visiting hours | Every day, 08:00–22:00, Asia/Kolkata; daily operation explicitly confirmed by owner on 2026-11-29 | Special/holiday exceptions not supplied; no 24-hour shop/staffing claim |
| Website hours | Website available 24/7 | Describe online enquiry availability, not 24/7 staffed repair/pickup/support, emergency response or a measured uptime SLA |
| Customer visits | Customers can visit the physical shop | Appointment requirements and any intake restrictions remain unspecified |
| Technical content reviewer | Owner will verify technical content | Nomination is confirmed; specific articles/claims still require actual review. No credential/certification/expertise claim invented |
| GSC and GBP | Owner confirms access to both, associated with the already-public business contact rushx779@gmail.com | Property/profile identifiers, role/verification status and agent read access not established; no account opened, credential collected or permission/configuration changed |

This partially resolves D01/D02/D07/D08 inputs: address/visits, hours window,
reviewer nomination and owner platform access. A further 2026-11-29 reply explicitly
confirms daily operation, Delhi NCR pickup coverage and no pickup charges. Business-
fact intake T004 is now complete as owner-reported facts with remaining limitations
labelled; holiday exceptions, scheduling/handling specifics, GBP eligibility/profile
accuracy and D03–D05 remain subject to their own applicable gates. Specific read-only
GSC inspection still needs an authorized access path and scope; no password/token
should be sent in chat or committed. M17/M18 remain disabled.

Proposed local copy direction (not published): “Visit our Jamia Nagar shop, or
request free pickup within Delhi NCR. Shop hours: 8 am–10 pm every day. Online
enquiries: 24/7.” Pickup timing and equipment arrangements still require coordination;
this is not a promise of immediate collection or 24/7 staffed service. Publication
remains separately authorized. Link any future real
business identity/structured data to this fact record, without duplicating it into
multiple trackers or confusing source confirmation with platform validation.

## 3. Strategic approach: clear relevance, verifiable service, usable journey

### A. Make the commercial service explicit

Start by improving the purpose and completeness of existing home/services content,
subject to business confirmation, rather than generating many new pages. The core
message proposed for review is: independent EV charger assessment and repair
coordination for e-rickshaw, scooter, car and truck chargers in Delhi NCR, with
pickup and a transparent WhatsApp-updated journey, subject to compatibility,
inspection, consent and confirmed pickup arrangements. This is proposed copy, not
a guarantee that every charger can be repaired.

Each commercial destination should answer:

1. Which equipment can actually be assessed, and what is excluded?
2. What symptoms justify an enquiry, without unsafe DIY fault diagnosis?
3. What information/photos can a customer safely supply without opening/energizing
   equipment? Reuse the actual booking contract, not a second enquiry system.
4. How are inspection acceptance, estimate approval, repair/testing and return handled?
5. What fees, timelines and warranty terms are genuinely known? Otherwise say they
   are confirmed for the quotation; never invent fixed pricing or turnaround.
6. Where is the service available, where is the physical shop, and how is pickup
   arranged? Owner-confirmed public address, visits, daily hours and free Delhi NCR
   pickup are recorded in section 2. Confirm timing/equipment arrangements per
   request; do not add immediate, 24-hour or nationwide service promises.
7. What clear next step can the customer take, with expectations set before sign-in?

Use accurate descriptive headings and metadata, readable internal links and an
accessible repair CTA. Preserve existing brand, consent, auth and repair flows.
No redesign or copy change is executed by this document.

### B. Build evidence customers can verify

Create a claims inventory before trust copy: business identity/contact, actual
service model, technical reviewer, capabilities, testing limits and policies.
Ask the owner for real authorized case material; do not publish identifying data.
A useful case record contains equipment type, reported symptom, assessed finding,
authorized work, test scope, result/limitations and review date, with permission.
Include unsuccessful/not-repairable outcomes when appropriate instead of implying
universal success. No case study is promised if evidence/consent is unavailable.

Show genuine author/technical-review information for relevant advice; qualifications
must be evidenced. Illustrative AI images remain clearly labelled and must not
substitute for actual facilities, staff, diagnostics or repair outcomes.
Keep privacy, contact and process information accessible and mutually consistent.
E-E-A-T is a quality lens, not a measurable trust score or ranking guarantee.

### C. Match repair intent before expanding topics

Research the approved candidate searches and variants; distinguish wallbox/EVSE,
portable chargers, DC equipment and onboard chargers if the actual service scope
supports them. The owner confirms e-rickshaw, scooter, car and truck charger
coverage; include these audiences in research rather than excluding e-rickshaws.
Do not equate vehicle category coverage with guaranteed repair of every model,
fault, charger architecture or brand. Separate charger-repair demand from general
vehicle repair, installation, charging-location, shopping, rental and unrelated
battery intents where not served.

Prioritize clusters by demonstrated commercial relevance, actual capability,
search-result intent, existing-page fit, evidence availability and effort/risk.
Use GSC first when authorized, then documented manual Delhi/NCR samples and free
sources; use paid volume/rank tools only if a reviewed gap justifies cost.
Record estimates as estimates and unavailable values as UNKNOWN.

Provisional mapping hypotheses, NOT target assignments:

| Candidate cluster | Destination hypothesis | Validation before approval |
|---|---|---|
| EV charger repair / Delhi NCR | Existing home or services page, one preferred canonical chosen after intent review | Business scope, current query/page evidence, avoid competition between home/services |
| E-rickshaw and electric scooter charger repair | Existing services content initially; specialist page only after distinct-intent review | Owner confirms vehicle categories; verify equipment scope, terminology and differentiation from vehicle/battery repair |
| EV car and truck charger repair | Existing services content initially; possible fleet/operator section | Owner confirms vehicle categories; confirm actual equipment/power/handling limits before specific claims |
| AC/home/portable charger repair | Existing services section initially; dedicated page only if distinct useful detail exists | Actual equipment capability and distinct customer need |
| DC fast charger repair | Existing DC section initially; possible specialist page | Confirm technical capability, logistics and meaningful differentiating evidence |
| PCB/control-board repair | Existing PCB section initially | Avoid overstating all-board compatibility or repair success |
| Charger not working / repair versus replacement | Technically reviewed Studio guide linked to relevant commercial destination | Safe scope, genuine troubleshooting questions and editorial evidence |
| Delhi/Noida/Gurugram repair variants | Existing service-area explanation first | Confirm actual coverage; no near-duplicate city doorway pages |

Use the canonical keyword register and mapping rules in requirements section 5;
this table is a design hypothesis, not a duplicate research dataset. Assign IDs,
primary/secondary status, fixed locale/device/result type, objectives and landing
pages only through that register after research/owner review. No exact rank is set.

### D. Strengthen local relevance honestly

The owner confirms a physical shop and pickup. Verify its public details, whether
customers can visit, real hours, GBP ownership and eligibility before choosing a
storefront/hybrid/service-area configuration. Pickup alone does not determine the
appropriate profile type. A courier-only or remote model must
not be assumed eligible for a storefront/service-area profile. Use actual Google
eligibility rules and business facts; no virtual office, fabricated address or
keyword-stuffed business name. If ineligible, document that limitation and focus
on organic pages and legitimate business references.

For an eligible approved profile, propose accurate categories/services/hours,
contact consistency, real permitted photos and useful customer information.
Any profile action requires separate authorization. Propose a neutral genuine
review invitation process for real customers only, with no incentives, filtering
for positive sentiment, fabricated accounts or publication of customer details.
No messages or review requests are sent by this task.

Audit a small set of relevant genuine directory/partner references and resolve
inconsistent facts only after approval. Avoid mass submissions. Local distance
cannot be engineered away; distinguish local-pack visibility from organic web rank.

### E. Prove technical accessibility before rebuilding architecture

Test representative home/services/FAQ/Studio pages in raw HTML, normal browser
render and authorized Google URL Inspection. Verify index-selected canonical,
loaded resources, navigation/direct refresh, genuine 404s, redirects and indexing
intent. Do not infer failure solely from client rendering: Google already showed
some React pages in the earlier sample.

Decision rule: if evidence shows missing/delayed critical content or metadata,
compare a minimal compatible server-render/prerender solution with current rendering
and its operational cost. Reuse existing FastAPI/Studio where appropriate without
colliding with React routes. No framework migration or bot-specific cloaking.
Any routing/Nginx/deployment design must read the existing operational runbooks
and gain its separate approvals before action; this draft changes none of them.

Preserve current robots/sitemap/update mechanisms and extend their tests, rather
than add a second generator. Sitemaps list eligible canonical URLs; submission is
not proof of indexing. Prevent private/auth pages from leaking into discovery.

Propose structured data only when visible facts and eligibility support it:
Organization/appropriate LocalBusiness and breadcrumb/article types as applicable.
No invented address, ratings, reviews or Product schema for a generic repair offer.
Validation does not guarantee rich results. Avoid assuming FAQ rich-result eligibility.

Measure mobile field CWV where available and controlled lab performance separately.
Prioritize verified mobile usability, broken journeys, blocked content and slow
critical assets. Do not chase a lab score at the expense of enquiry usability.

### F. Develop a focused editorial program

Proposed first editorial briefs after research, not approved titles or publications:

- EV charger not charging: safe information to collect before requesting assessment.
- Repair or replace a home EV charger: what inspection can and cannot establish.
- AC charger faults and the enquiry/inspection process, where capability is confirmed.
- DC charger failure assessment for site operators, only with confirmed expertise.

Reuse/update existing relevant articles where useful. Each brief specifies intent,
service fit, evidence, qualified reviewer, customer question, canonical destination,
internal links and next action. No required word count or publishing quota.
Broad charging-station/vehicle comparison material should be assessed for value and
actual conversion evidence before deciding retain/update/consolidate; no deletion,
redirect or noindex based only on this snapshot.

### G. Earn independent references and improve conversion

After evidence-backed service pages exist, research genuine installer/operator,
equipment/electronics ecosystem and local business relationships where a useful
reference makes sense. No paid ranking links, spam, mass outreach or unapproved
messages. Off-page work may remain research-only during month one.

Use the current repair form and optional WhatsApp route. Position the owner-reported
transparent workflow and stage updates as useful customer information, not a
ranking factor or a new messaging implementation. Explain inspection acceptance,
estimate approval, pickup arrangements and progress visibility with actual event
contracts and consent limits. Improve clarity of what happens after enquiry and
how technical acceptance works. Clicks/calls/messages
are intent proxies, not submitted or qualified leads. No second lead database,
privacy-invasive tracking or misleading urgency. Evaluate friction with synthetic
checks and permitted aggregates before proposing experiments.

## 4. Measurement and decision rules

Use the metric contracts M01–M16 as written; do not redefine them here. Qualified
organic repair enquiries/leads are primary once definitions and attribution are
approved/feasible. Until then report source availability and safe indicators,
never label all enquiries organic. M17/M18 remain disabled.

Per-primary-keyword baseline/current/best/target and top 3/10/20 counts use the
versioned fixed register; Delhi/NCR geography, device, language and organic/pack
must be explicit. The prior Patna browser sample is excluded from fixed-cohort rank
claims. No conversion, growth percentage or ranking target is set without baseline.

Weekly report: source dates/coverage, primary query movement, landing/index/mobile
findings, authorized shipped changes, enquiries/qualification where permitted,
blockers and recommended next action. Monthly report: comparable 28-day/month
trends, mature lead outcomes, confounders, content/local progress and next decisions.
Provider gaps are NOT AVAILABLE, not zero. Retain PT GSC boundaries and disclose
cross-source timing. Day 30 is evidence review, not a promised rank deadline.

Sustainable monitoring design: begin with a named manual owner and existing/free
exports; assess bounded retries, stale-source/missing-period checks, idempotent
report identities, schema versions, correction history and secure provenance before
any automation proposal. Future design must also cost maintenance and define manual
fallback. No operational schedule, new pipeline or dashboard is installed here.

Decision ladder: verified broken indexing/journey → fix proposal first; indexed but
low relevant impressions → reassess intent/page value/competition; impressions with
low CTR → review query match and truthful snippet; clicks without qualified leads →
review intent, coverage and funnel under approved metrics. Low data means collect
more evidence; do not rotate strategy every few days or claim causation.

## 5. Proposed 30-day sequence and review gates

Relative days begin only after owner approves the relevant scope/capacity; dates
are not a calendar booking or promise that deferred access will arrive. This is a
phase proposal. After design review, tasks.md will define stable executable IDs,
hard prerequisites, owners, statuses, acceptance and evidence. No implementation
may skip those task approvals or the separate release gates.

| Days | Phase / deliverable | Dependencies and exit evidence | Blocked-path fallback |
|---|---|---|---|
| 1–3 | Public baseline and business/source inventory | Scoped authorized read-only audit, verified claims/coverage inputs, actual source availability, dated URL/funnel inventory; D01/D02/D05 as needed | Complete public/source audit and list private-source gaps |
| 4–7 | Commercial intent/competitor research and candidate register | Relevant baseline, safe manual samples, research provenance; D06; no invented demand | Candidate register with unknowns; withhold primary targets until approval |
| 8–10 | Page mapping, trust inventory and prioritized design checkpoint | Reviewed clusters, D01/D07 claims, eligible local facts; owners review primary cohort/page choices and this strategy refinements | Keep mappings proposed; prepare briefs/questions without publication |
| 11–14 | First scoped implementation proposals/task review | Approved design and executable task plan; verified critical indexing/journey issues first; baseline checks for comparison | Research/review remaining findings; no unapproved code or infrastructure |
| 15–21 | Approved technical/commercial improvements and relevant content | Separate task scope, test/claim review, exact-head CI and explicit merge/production publication approvals; record component verification | Keep reviewable artifacts in PRs; do not equate merge with production |
| 22–26 | Local credibility/citation review and permitted conversion checks | D03/D04 measurement feasibility, D08 eligibility and account authorization, D09 capacity; no outreach by implication | Organic page/research work if GBP or outreach blocked |
| 27–30 | First monthly review and next-cycle recommendation | Source freshness, comparable observations, primary-keyword status, qualified lead coverage, shipped-versus-observed distinction | Report unavailable sources and unresolved gates honestly |

Deliverable completion, validation, deployment and business impact remain distinct.
If a gate blocks an implementation phase, use approved independent research work
or mark BLOCKED, not an off-plan substitute change. Critical new findings prompt a
recorded change request with evidence, impact and owner decision. No silent scope
expansion or new geography. Do not exhaust all 14 workstreams just to mark month one
complete; coverage is maintained while effort focuses on verified priorities.

## 6. Decisions, risk and requirements traceability

Proposed decisions: existing commercial pages first; evidence before expansion;
service-intent content before broad traffic; current architecture before migration;
free/manual measurement before tooling spend; fixed keyword cohorts and qualified
lead outcomes before growth claims. All remain proposals, not D01–D10 resolutions.

Alternatives/trade-offs: many new city pages risks low-value duplication; immediate
SSR migration increases operational surface without proving need; blog volume can
inflate irrelevant traffic; purchased links create policy/brand risk; new paid
rank/analytics tooling can consume budget before access/facts are established.

| Design area | Requirements | Main unresolved gates |
|---|---|---|
| Baseline and rendering | REQ-SEO-001/003/007 | Authorized samples/GSC access; actual Google rendering |
| Metrics and qualified demand | REQ-SEO-002/012/013 | D02–D05, D09/D10; attribution availability |
| Intent, mapping and commercial pages | REQ-SEO-004/005/006 | D01/D06/D07; research and target approval |
| Local business evidence | REQ-SEO-008/009 | D01/D07/D08; no assumed GBP eligibility |
| Editorial/off-page | REQ-SEO-010/011 | D07/D09; genuine evidence and separate publication/outreach |
| Continuous optimization | REQ-SEO-014 | Period reports, confounders and approved prioritization |
| Persistent recovery/privacy/release | REQ-SEO-015–018 | Existing gates throughout; no duplicate harness |

Risks: incomplete facts/access; insufficient CrUX/rank/lead volume; seasonality;
SERP variability; concurrent public-page work; unsustainable cadence; sensitive
queries/URLs; weak case evidence; Google changes; divergence between source and
live components. No traffic/rank guarantee mitigates these; explicit evidence and
review are the controls. Raw customer-level outcomes, credentials and sensitive
exports remain outside Git.

## 7. Recovery, validation and scope boundaries

Keep requirements as scope authority, this design as strategy, future tasks.md as
approved execution source, validation.md as executed checks/release evidence and
reports/metrics as historical safe results. Registry/context link, not duplicate.
At session start read existing instructions/context then strategy/tasks/evidence;
record current SHA, phase, blocked decisions and next action. At session end update
only evidenced statuses. No automatic multi-session background execution is claimed.

Design review acceptance: validate traceability, hypotheses/evidence distinction,
business facts, local eligibility, proposed mapping, capacity, metrics, 30-day gates
and privacy. Unresolved data-dependent branches remain explicit. After approval,
prepare/review executable task DAG before implementation. Applicable later checks
reuse backend SEO/route tests, frontend/browser/build/accessibility and protected-flow
regressions; live publishing, accounts and releases remain separately authorized.

This draft changes documentation only. No new audit completeness, implementation,
tests, private data access, profile edits, content publishing or production release
is asserted. Existing architecture context describing lifecycle on both homepage and
journey is dated and conflicts with the inspected public source; rely on source and
recorded observation, without unrelated cleanup in this PR.

## 8. Primary references and provenance

Primary guidance consulted 2026-11-28; not evidence of RushX's current compliance.

- [Helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content): supports evidence-led useful content; no simple E-E-A-T score promised.
- [Local ranking guidance](https://support.google.com/business/answer/7091): relevance, distance and prominence matter; ranking cannot be bought or guaranteed through a profile setting.
- [GBP eligibility](https://support.google.com/business/answer/13763036): profile plan depends on the actual business model.
- [JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics): inspect rendered content/resources; JS use alone does not prove exclusion.
- [LocalBusiness structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business): match visible verified business facts; no rich-result guarantee.
- [Search Essentials](https://developers.google.com/search/docs/essentials) and [spam policies](https://developers.google.com/search/docs/essentials/spam-policies): useful discoverable content and no manipulative shortcuts.

Repository evidence: [base tree](https://github.com/izafar22/voltx/tree/89120ad767e032b231198107b6389d8f31d3970c), [approved requirements](requirements.md), [discovery](discovery.md).


## 9. Commercial content and review packet — 2026-11-29

Continuation request authorizes refinement of this proposal, not silent approval
of DA or implementation. PR #89 head `dd10d5d26402d90178ad15678296d8932b1b2171`
had both Tests jobs pass and staging deployment skip. No submitted review was
present; CodeRabbit skipped automated review because the PR was draft. Those are
results for that prior head, not a PASS for this revision. Latest fetched base
remains `89120ad767e032b231198107b6389d8f31d3970c`.

### Proposed commercial page briefs

These are design briefs, not published copy, approved keywords, new route decisions
or executable tickets. Existing pages are preferred until distinct intent and
content justify additions. Use section 3's canonical mapping process rather than
maintaining a second keyword register here.

| Destination | Proposed customer purpose and content | Conversion and evidence | Mandatory unresolved input |
|---|---|---|---|
| Homepage `/` | Quickly identify EV charger repair for e-rickshaws, scooters, cars and trucks in Delhi NCR. Introduce physical-shop operations, available pickup and transparent repair progress without universal success promises | Existing Book a Repair action; link services and the actual process; shop/pickup facts are owner-reported, not independently verified | D01 pickup terms, D07 public claim/content approval; no invented address/hours |
| Services `/services` | Explain repairable equipment assessment and separate vehicle category from charger architecture. Cover e-rickshaw/scooter/car/truck needs, symptoms and what technical acceptance means; retain existing PCB/AC/DC/power modules with their compatibility limits | Direct relevant section to the same existing repair journey; ask for safe model/rating/symptom information | Specific equipment/rating/brand limits; do not equate an EV truck audience with acceptance of every high-power DC installation |
| How it works `/how-it-works` | Show request review, inspection acceptance, pickup arrangement, diagnosis, quotation decision, approved repair/testing and return; distinguish these from actual backend event names | Reuse the existing five-step story and lifecycle presentation. Explain consent-based WhatsApp updates and dashboard fallback; no new workflow | Verified event/copy mapping and pickup/return terms; no guaranteed delivery of every message |
| About `/about` | Explain real service identity, physical-shop model, technical reviewers and limitations; permitted real evidence strengthens the story | Existing contact/enquiry links; approved case summaries if evidence exists | Public address/hours/visitation, named reviewer/qualifications, image/case permissions |
| FAQ `/faq` | Answer compatibility, pickup arrangement, inspection/quotation, repairability, progress and next steps | Reduce misunderstandings before enquiry; contextual link to actual repair form and process | Fees, timelines/warranty and pickup limits remain pending; no estimated numbers invented |

Proposed homepage messaging for copy review:

- Heading direction: **EV charger repair in Delhi NCR**.
- Supporting message: **For e-rickshaw, scooter, car and truck chargers. Pickup
  available, with a transparent repair process and WhatsApp progress updates.**
- Qualification: **Repair feasibility is confirmed after inspection. Pickup
  arrangements and any charges are confirmed for your request.**
- Primary action: existing **Book a Repair** journey.

This does not replace the current headline or assert an A/B winner. Review the
brand/content direction and source evidence before any implementation. Pickup
charges are unspecified, not presumed free or always payable. Do not solicit
unsafe diagnostic actions, open-equipment images or energized measurements.

### Research segments and editorial briefs

Start with customer problems and vehicle audiences confirmed by the owner. These
are candidate research segments, not researched search volumes or primary targets:

| Segment | Example intent to validate | Brief angle / exclusions |
|---|---|---|
| E-rickshaw charger | Charger not working; repair versus replacement; pickup in Delhi NCR | Charger assessment, not complete vehicle/motor/battery service unless separately confirmed |
| Scooter charger | Portable charger not charging; error/indicator symptoms; repair enquiry | Distinguish external charger faults from vehicle/battery faults; no unsupported brand authorization |
| Car charger | Home/portable/wallbox problems and assessment | Explain model/type matters; do not imply every onboard-charger or connector architecture is accepted |
| Truck/operator charger | Commercial charging equipment faults and repair coordination | Confirm equipment limits and on-site versus workshop feasibility; never promise handling a complete station by pickup |

First proposed editorial deliverable is a brief for **What to share when your EV
charger stops charging**, using safely observable symptoms, model/rating and the
inspection decision process. It may link to existing services and enquiry pages.
A second brief can explain **repair versus replacement after assessment**, with
real examples only when reviewed and permitted. Page count and publication cadence
remain capacity/research decisions, not a quota or task approval.

### Enquiry journey and attribution design boundaries

Use existing form/API contracts. Proposed page-to-enquiry flow is:
public service information → existing repair request route → existing sign-in if
required → actual submitted enquiry → owner qualification → operational progress.
Before changing friction, observe the existing route/session/draft behavior using
synthetic checks in an authorized test environment. No production form submission
or customer message is part of this strategy draft.

Measure landing sessions only if an approved source exists. A click to the repair
route or WhatsApp is a separate intent event, not a submitted or qualified enquiry.
M14/M15 need approved deduplication/qualification; organic attribution remains
NOT AVAILABLE without a permitted feasible link. Do not add trackers, URL-carried
customer data, hidden identifiers or a parallel lead store to close that gap.

### Concrete design-review exit criteria

Design review must either approve a bounded proposal or explicitly leave affected
branches blocked; it need not fabricate unknown facts to approve safe research:

1. Confirm owner-reported category/Delhi NCR/shop/pickup/workflow inputs are represented
   accurately, with unresolved public details and individual repairability limits.
2. Accept or revise existing-page-first priorities, brief directions and the 30-day
   conditional sequence; capacity/owners must be named before commitment.
3. Confirm keyword/page choices remain hypotheses until approved research/mapping.
4. Confirm no GBP configuration or eligibility decision is inferred from shop/pickup.
5. Accept source/privacy/metric boundaries and the fallback for unavailable analytics.
6. Record DA approval date, reviewed revision, decision owner and deferred scope.
7. Then prepare/review tasks.md with stable IDs, requirement links, executable DAG,
   statuses, owners, exact acceptance checks and evidence locations. Do not prepare
   executable tasks from the requirement relationships without stage-specific review.

### Current blockers and next action

Await design review/approval, shop visitation/public details and pickup terms, GSC/GBP
existence/access information, qualification/attribution decisions and reviewer/capacity
confirmation at their required stages. No new owner facts were supplied by the
continuation message; do not infer answers. Public evidence and content proposals can
be reviewed while private-data-dependent work remains blocked. Next action is review
of this concrete design packet, followed by the approved task-plan workflow; not
publication, account changes, master-strategy auto-approval or deployment.


## 10. Progression to task planning — 2026-11-29

Owner instruction: “ok lets move ahead to the next stage”, following the concrete
strategy/design review packet at PR head `97f7211007c193006bcd3090ebca5f56002833ca`.
Record acceptance of design direction for task planning, not an invented independent
PASS, blanket operational decision approval, merge authorization or implementation
scope. That prior head passed both Tests jobs; staging deploy skipped. PR #89 remains
open and draft. Latest fetched origin/repair-mvp remains the recorded base.

The [proposed task plan](tasks.md) now contains executable ticket definitions for
review, independent task DAG, scoped acceptance/evidence, owner roles, activation
checkpoint and conditional 30-day milestones. No task has been activated/performed.
Earlier statements that tasks do not exist describe the pre-planning revision.
Next action is task-plan review and separately scoped first-tranche authorization.
No website, account, messaging, private data, infrastructure or release changes.


## 11. Initial public tranche activation — 2026-11-29

Owner “ok proceed” after task-plan preparation, followed by “continue”, accepted the
plan for initial public-only T001–T004 execution. [Tasks](tasks.md) now record scoped
completion of T001–T003 and missing-input block for T004. Actual evidence is in the
[baseline](baseline-audit.md), [findings](technical-findings.md) and
[validation/source inventory](validation.md). Earlier “no operational tasks started”
statements describe pre-activation revisions, not this checkpoint. No implementation,
private collection, publication, account, merge or release approval is inferred.
The sampled article's Mumbai sentence differs from current FAQ/llms/owner acquisition
scope; it is an open claims review, not authority to change CMS content.


## 12. Owner completion of hours and pickup inputs — 2026-11-29

Direct owner reply: operating days every day; pickup areas Delhi NCR; no pickup
charges. Canonical facts in section 2 updated, with no inference of pickup timing,
24-hour staffing, repairs guaranteed or handling capability for every equipment
size. Shop hours remain 08:00–22:00 daily; online enquiries 24/7. This supports the
proposed free-pickup statement, superseding earlier “charges/coverage unknown” notes.

T004 owner business-fact/reviewer intake is now complete with unresolved limits
explicitly qualified, not stalled on invented mandatory questions. Independent shop,
claim/case evidence, GBP eligibility/identity, GSC access path, privacy and future
implementation/publication gates remain separate. No account or public page changed.


## 13. Enquiry qualification and attribution design — 2026-11-29

T012 IN_PROGRESS; owner “lets proceed” authorizes design/source inspection only.
This section is the canonical measurement decision extension, not a new lead
tracker. M17/M18 remain disabled. No live customer query, collection, consent change
or tracker installation performed. Source inspection is branch evidence, not proof
of current deployed behavior.

### D03 owner decision: qualification

Owner explicitly selected “Serviceable repair enquiry with enough details” in this
session. Adopt: a genuine EV charger repair enquiry within current Delhi NCR scope
with enough information for initial assessment. Technical acceptance is a separate
later milestone, not the qualification threshold. This approves that definition;
reviewer capacity, detailed deduplication/maturity and operational reporting gates
below are proposals unless separately approved. No lead count is claimed.

| Stage | Proposed counting contract | Evidence / limitation |
|---|---|---|
| Website visit | Page/session observation only if permitted existing source supports it | Not an enquiry; GSC clicks are search interactions, not measured sessions |
| CTA interaction | Click to booking/WhatsApp/call if separately measurable | Not a submitted request or conversation; no new click tracking installed |
| Submitted repair enquiry (M14) | Distinct genuine persisted repair request; source creation time; exclude known tests/spam/idempotent retries | Inspected POST /repairs supports persistence/idempotency. No live totals queried |
| Qualified enquiry (M15) | Owner-approved serviceability/assessment definition above; manually reviewed from existing authorised operational source | Pending and insufficient-information states remain separate; not automatically derived from form validity or acceptance |
| Technical acceptance | Existing operational acceptance decision | Separate later milestone; do not silently redefine qualification |
| Paid/completed customer | Optional business outcome | M17/M18 disabled; no revenue/customer data collection implied |

Enough details (proposed checklist): charger/vehicle category or meaningful description,
reported symptom, usable way to respond through the existing authorised channel,
and service location sufficient to establish Delhi NCR. Brand/model/rating are
requested when known; inability to name a model alone must not force rejection.
Do not collect precise location/contact data in SEO Git evidence. Hardware/model
feasibility remains a technical assessment, not an assumed universal repair guarantee.

### Proposed review, exclusions and maturity

- Use existing request identity privately to avoid counting idempotent retries twice.
  Multiple genuine separate repairs from one person are not automatically duplicates;
  reviewer assesses same-equipment/same-fault repeats before excluding them.
- Explicit classes: PENDING_REVIEW, NEEDS_INFORMATION, QUALIFIED, OUT_OF_SCOPE,
  SPAM_TEST_DUPLICATE. These are analytical proposals, not new application states.
  No operational repair status or database enum changed.
- Propose owner review within seven days where feasible; this is a capacity proposal,
  not an SLA or approved reporting window. Publish report cutoff and unresolved ages.
  Pending is never automatically unqualified at cutoff. Show matured and pending
  cohorts separately; later review updates versioned reports without silent rewrites.
- Qualification rate uses qualified / reviewed eligible genuine submissions under
  the same approved cohort/window. Show numerator/denominator and pending exclusions;
  never divide a weekly lead count by unrelated GSC clicks as a conversion rate.
  Missing collection is NOT AVAILABLE, not zero enquiries.

### D04 attribution feasibility and decision still required

Inspected source:
`frontend/src/pages/customer/RepairNew.jsx` constructs charger/problem/consent and
address-reference payloads; its `source` state means saved-versus-other charger,
NOT acquisition channel. `backend/server.py` RepairCreate declares no organic/
referrer/UTM field. `frontend/src/lib/repairDestination.js` retains only allowlisted
repair destinations through sign-in. Focused source search found no UTM/referrer
collection in the inspected frontend/backend application paths; this is not proof
that no external analytics exists. No raw referrer or third-party records accessed.

Consequently M16 organic lead attribution is NOT AVAILABLE from this evidence.
GSC query clicks cannot be linked to individual repair identities. Do not infer
organic leads by matching date, customer geography, landing URL or search totals.
GBP interactions, Google Maps, organic web, paid search, direct and referral are
separate channels; no default merging into “Google”.

First investigate any existing authorised analytics/CRM source without creating a
parallel system. If none supports the join, propose a separately reviewed minimal
collection design later: channel taxonomy, model/window, authentication continuity,
WhatsApp/call coverage, consent and retention must be decided before implementation.
Optional manual “how did you find us” would be self-reported discovery, not verified
web attribution; no field or operator process has been added. Unknown stays unknown.
No first/last-touch window approved in this session.

### D05 storage and operational acceptance

Private records, contact/location data, session identifiers, raw queries/referrers,
repair IDs and small sensitive aggregates stay outside Git. Existing approved
controlled storage, permitted aggregate schema, retention/access roles and minimum
cell rules remain unresolved. No numeric threshold or storage tool is invented.
Git records definitions, approval provenance, source availability and non-sensitive
technical checks only. A user response choosing qualification does not approve
private exports, joins, storage or a tracking rollout.

Before calling T012 DONE: owner approves detailed review/dedup/maturity contracts,
attribution model or explicit unavailable fallback, and privacy/retention destination;
confirm feasible operator/source ownership. Later T021 has its own pilot gate.
No existing repair/auth/WhatsApp behavior is changed by this design.


## 14. Homepage/services copy review packet — revision 1, 2026-11-29

Owner continuation authorizes a concrete draft, not publication or app changes.
Preparatory copy for T013; T010 mapping review remains pending. Canonical primary
keywords are KW-001/002/006/007/008. No rank/volume evidence or guaranteed outcome
added. Owner technical review applies to this exact revision. Cases/images remain
deferred and are not used as proof. No schema/routing change proposed here.

### Mapping recommendation and editorial review

Keep `/services` as the preferred page proposal for all five primary terms, supported
by category-specific sections on that page. Homepage explains RushX/location and
routes visitors to services or the existing repair form. This avoids near-identical
city/category pages. Separate titles and page purpose reduce duplication; they do
not guarantee avoidance of search cannibalisation. Draft mapping remains in
keyword-page-map.csv; register canonical assignments stay UNASSIGNED until approval.
Secondary station/DC/OBC terms require equipment-specific review and are not generic
claims of onsite station maintenance or universal compatibility. Truck receives a
service section despite secondary keyword priority; lower search priority does not
remove owner-confirmed service coverage.

### Exact homepage draft

Document title: **RushX EV Charger Repair | Jamia Nagar, Delhi NCR**

Meta description: **EV charger repair for e-rickshaws, scooters, cars and trucks.
Visit RushX in Jamia Nagar, New Delhi, or arrange free pickup within Delhi NCR.**

Eyebrow: **EV charger repair in Delhi NCR**

H1 (preserve brand promise): **Repair when possible. Replace when necessary.**

Intro: **RushX repairs and assesses EV chargers used with e-rickshaws, electric
scooters, cars and trucks. Visit our Jamia Nagar shop or request free pickup within
Delhi NCR. We assess the charger and explain the proposed work before you approve
a repair. Repair feasibility depends on the model, fault, parts and safe testing.**

Primary CTA: **Book a Repair** → existing `/repairs/new`.
Supporting link: **Explore charger repair services** → `/services`.
No auth flow, destination preservation or submission contract change.

Service preview supporting text: **Tell us the vehicle type, charger brand/model
if known, and what has gone wrong. We confirm the next assessment step before you
send equipment or arrange pickup.**

Business details block:
**Visit RushX: C-29/184, behind Zakir Nagar Post Office, Jamia Nagar, New Delhi 110025.
Shop open every day, 8 am–10 pm. Online enquiries can be submitted 24/7.
Free pickup within Delhi NCR; timing and equipment arrangements are confirmed
with you.**

Process supporting copy: **Share the fault, review the assessment and quotation,
and approve the proposed work before repair. We keep you informed through the
repair workflow, with WhatsApp updates where enabled and consented to, and repair
progress in your account. Testing and return arrangements follow the agreed scope.**

WhatsApp operation is owner-reported; wording must not imply guaranteed message
delivery. No repair-result/certification/testimonial/case count appears in this draft.

### Exact services draft

Document title: **EV Charger Repair in Delhi NCR | RushX**

Meta description: **Charger repair for e-rickshaws, electric scooters, cars and
trucks in Delhi NCR. Inspection, repair approval and free pickup arranged with RushX.**

H1: **EV charger repair services in Delhi NCR**

Intro: **A charger fault can interrupt your work or daily travel. RushX assesses
multi-brand EV chargers and carries out repairs where technically feasible. Share
the charger details and symptoms so we can confirm compatibility, inspection and
pickup arrangements. An assessment may recommend replacement when repair is unsuitable.**

H2: **Charger repair by vehicle type**

H3: **E-rickshaw charger repair**
**Repair enquiries for chargers used with e-rickshaws. Tell us the charger brand,
model or output rating if known, and describe the fault. We assess the equipment
before confirming the repair scope.**

H3: **Electric scooter charger repair**
**Assessment of chargers used with electric scooters. Share any indicator changes,
charging interruptions or visible damage. We check the reported charger problem;
a charging symptom alone does not establish that the charger is the cause.**

H3: **EV car charger repair**
**Repair enquiries for compatible EV car charging equipment. Tell us the exact
charger model and type so we can confirm what can be inspected and safely tested.
Acceptance is specific to the equipment and fault.**

H3: **EV truck charger repair**
**We also consider chargers used with electric trucks. Contact us with equipment
details before transport so we can confirm assessment, handling and testing options.**

Retain existing PCB/AC/DC/power-electronics sections and existing anchors only after
technical review; category sections describe users, existing sections describe
equipment. Do not invent kW limits, OBC capability or new route/anchor names here.

H2: **Free pickup in Delhi NCR, or visit our shop**
**Customers can visit our Jamia Nagar shop every day from 8 am to 10 pm. Pickup
within Delhi NCR has no pickup charge. Contact us to coordinate timing and equipment
arrangements before handing over a charger. Return arrangements and any related
charges are confirmed separately.**

H2: **Know the proposed work before you approve it**
**Inspection helps establish the fault and whether repair is feasible. We explain
the proposed scope and quotation for your approval. Repair and testing follow the
accepted scope; any warranty terms must be stated in your quotation.**

Primary CTA: **Book a Repair** → existing `/repairs/new`.
Supporting link: **See the repair process** → existing `/how-it-works`.

### Consistency fixes included in proposed scope

Current shared coverage copy says doorstep collection is not promised, conflicting
with the newer owner-confirmed free pickup offer. If this packet is approved, update
that shared coverage wording consistently to the qualified pickup/location text
above. This is part of the future copy change, not a claim that live text was fixed.
The earlier Mumbai blog discrepancy remains separately reviewed; do not silently
change unrelated articles through this packet. Preserve illustrative-image disclosure.

### Review and implementation acceptance

Owner reviews: mapping `/services` for primary terms; exact service/category wording;
address/hours/pickup text; WhatsApp qualification and quotation-specific warranty.
Approval must reference this revision and any requested edits. No assumed personal
reviewer name/title is published. Lack of case photos does not block this packet.

After mapping/copy approval and selection under T011/T013/T018: implement only the
reviewed text/metadata/link changes using existing components/design tokens; keep
routes/canonicals/auth unchanged. Validate responsive appearance, one H1, metadata,
internal/CTA links, shared coverage consistency and existing public-page tests/build.
Check no duplicate canonical/metadata on navigation and no unintended auth/repair
regression. Performance fixes stay a distinct measured proposal. Merge/deployment
remain separately authorised. Until then T010 IN_PROGRESS, T013 PLANNED/preparatory
draft only; no implementation-stage completion inferred.


### Owner branding/signage clarification — 2026-11-29

Current physical sign reads “Care Services”, per owner. There is no permanent RushX
signboard yet; planned replacement reads “RushX | Care Services”. Replacement is
planned, not installed or verified. Relationship/rebranding continuity between the
existing business/profile and RushX needs review before any listing rename/new
profile/address-display decision. No website rename or deployed-copy change is
inferred. Staffing during all stated visiting hours remains unconfirmed separately.


### Owner profile relationship/reception clarification — 2026-11-29

Owner confirms the verified Jamia Nagar and unverified service-area rushx entries
represent the same business. Owner also confirms staff receive customers every day
throughout 08:00–22:00 Asia/Kolkata. This supersedes earlier staffing/relationship
UNKNOWNs, not the current Care Services sign/planned RushX replacement distinction.
No duplicate deletion/merge, profile verification or live field change authorised
by this factual confirmation alone.


## 15. Search site-name and favicon proposal — 2026-11-30

Status: REVIEW PROPOSAL under T011/T017, not implemented or deployed. Owner
requested RushX site-name discussion and approved preparation of a proposal.

Verified source/public observations: frontend/public/index.html has static title
RushX, no WebSite JSON-LD and no rel=icon declaration. Public homepage GET returned
200 HTML matching those omissions; /favicon.ico returned 404. PublicPage.jsx sets
og:site_name=RushX after React rendering. Studio layout already sets the same
site name but no favicon declaration in the inspected shared head. Do not confuse
existing dynamic metadata with its presence in the original HTTP response.

Proposed exact preferred site name: RushX. Canonical homepage URL:
https://evchargerrepair.in/. Add a single WebSite JSON-LD node to the static
frontend head with @context=https://schema.org, @type=WebSite, name=RushX and
url=https://evchargerrepair.in/. No invented alternate brand or LocalBusiness
claims. Shared SPA delivery may expose the node on other app paths; the canonical
site URL remains the root. Do not add a second runtime WebSite node. Add static
og:site_name=RushX and verify PublicPage's existing metadata management leaves
exactly one consistent tag through navigation. Keep accepted route titles intact.

Favicon: derive a 96×96 PNG from frontend/src/assets/brand/rushx-mark.svg without
redrawing or recolouring. Proposed stable public URL /favicon.png; rel=icon with
type=image/png and sizes=96x96 in static frontend head and shared Studio head.
Reuse original square geometry and canonical colours from docs/BRAND_ASSETS.md.
No manifest/PWA framework, generated replacement logo, unrelated UI or dependency
required; choose available deterministic SVG rendering at implementation time.

Acceptance before merge: parse JSON-LD, verify one WebSite node/name/root URL;
validate PNG type/dimensions and visual agreement with canonical mark; check
public icon HTTP status/MIME and crawl access; frontend and Studio head coverage;
one og:site_name after React navigation, unchanged titles/canonicals/auth routes;
relevant unit/build/browser checks. Production verification must distinguish
frontend and backend promotion: Studio head change needs a separately selected,
tested backend release, not an assumed consequence of frontend deployment. A
frontend-first tranche may defer Studio change explicitly without claiming it live.
Rollback uses reviewed revert/prior component releases; no data migration.

Google chooses displayed site names/icons; implementation establishes signals,
not guaranteed display, recrawl timing or rank improvement. Domain stays unchanged.
This website proposal does not rename the Google Business Profile or resolve
physical signage eligibility. City-specific visibility is separate research.

Sources checked 2026-11-30:
- [Google site names](https://developers.google.com/search/docs/appearance/site-names)
- [Google favicon guidance](https://developers.google.com/search/docs/appearance/favicon-in-search)

## Favicon-only owner approval — 2026-11-30

Owner viewed canonical symbol and explicitly instructed “yes just use the square
symbol for favicon”. Selected T011/T017 scope: derive 96×96 PNG from
frontend/src/assets/brand/rushx-mark.svg and declare /favicon.png in static
frontend head. Preserve geometry/colours. This selects favicon only; site-name
JSON-LD and Studio backend head are separate proposed changes. No new brand,
manifest, runtime dependency, profile rename or city page. Acceptance: visual
comparison, PNG dimensions, build copies icon and head declaration; CI checks.
Merge and production release remain separately authorised operations.


## 16. NCR city visibility proposal — 2026-11-30

T010/T011/T013 REVIEW PROPOSAL after owner requested Delhi/Noida/Faridabad/
Gurugram visibility research. Preserve approved five-query primary-v1; KW-003,
KW-010 and KW-011 remain secondary research. No targets promoted or new routes.
Evidence and limitations: competitor-analysis.md NCR sample. Missing fixed-city
measurement prevents a genuine same-setting ranking baseline or causal diagnosis.

Recommended first tranche: expand existing /services pickup section with useful
city coverage information and one FAQ. Keep one real shop address, Jamia Nagar.
Use natural coverage prose, not a repeated city-keyword block. Exact proposed copy:

Heading: “Pickup for charger repair across Delhi NCR”

“RushX offers free pickup for charger repair enquiries in Delhi, Noida, Faridabad
and Gurugram (Gurgaon). Our repair shop is in Jamia Nagar, New Delhi. Share your
area and charger details so we can confirm pickup timing, handling and assessment
arrangements before collection. Repair feasibility depends on the equipment, fault,
parts and safe testing. Return arrangements and any related charges are confirmed
separately.”

FAQ: “Do you have a repair shop in Noida, Faridabad or Gurugram?”

“Our customer-facing shop is in Jamia Nagar, New Delhi. Customers in Noida,
Faridabad and Gurugram can request free pickup, with timing and equipment
arrangements confirmed first. You can also visit our Jamia Nagar shop every day
from 8 am to 10 pm.”

Owner already confirms free NCR pickup; exact named-city copy/mapping needs
review before implementation. No invented local branch, onsite repair, neighbourhood
coverage, fixed turnaround, free return or repair guarantee. Review FAQ placement
in existing FAQ component rather than duplicate markup/framework. Keep current
service title, canonical /services, equipment anchors and enquiry auth boundary.

Sequence and acceptance:
1. T009: retain exact query variants and establish reproducible city/device samples;
   use existing rank protocol, not mixed-location series. Review authorised GSC
   page/query aggregates under existing privacy rules; do not infer searcher city
   from query text or GSC average position.
2. T010/T013: owner review proposed /services assignments for KW-003/010/011 and
   exact copy above. Secondary classification remains unless separately changed.
3. T011/T018: implement approved copy only; test facts, headings/links/canonicals,
   mobile display and booking boundary; then approved merge/staging/release gates.
4. T015/T020: complete verified GBP contact/duplicate/signage work already pending;
   area field proposals are not saved in this task. Do not create city listings or
   treat adding service areas as a promise of Maps visibility.
5. T016/T014: research legitimate local citations and genuine city-specific evidence;
   no outreach or invented cases. Consider separate city pages only if each has
   distinct useful verified content and approved architecture; no automatic quota.
6. T023/T025: weekly comparable observations and qualified organic enquiry
   availability; measure outcomes without claiming guaranteed rankings.

Sources: [Google doorway/keyword-stuffing guidance](https://developers.google.com/search/docs/essentials/spam-policies)
and [local ranking factors](https://support.google.com/business/answer/7091).
Local-pack relevance/distance/prominence differs from organic web ranking.
No naming/favicon claim as a solution for city rankings.


## 17. Owner-expanded NCR acquisition objective — 2026-11-30

Owner explicitly requests first-page visibility for EV charger repair searches
covering Delhi, Delhi NCR, Faridabad, Gurugram, Noida, Greater Noida and “near me”.
This authorises target expansion and strategy preparation, not guaranteed rankings
or unreviewed city-page/profile/publication changes. Canonical register primary-v2
retains five prior targets and adds KW-003/010/011/014/017 (ten total). KW-017 is
new Greater Noida phrase; existing exact queries/IDs preserved. Query variants
with “in”, Gurgaon spelling and owner's typo remain separate observations.
Historical primary-v1 measurements must not be recomputed as a ten-query series.
Mapping proposals for new targets remain UNASSIGNED until reviewed.

Section 16 proposed exact coverage copy is revised to include Greater Noida:

“RushX offers free pickup for charger repair enquiries in Delhi, Noida, Greater
Noida, Faridabad and Gurugram (Gurgaon). Our repair shop is in Jamia Nagar, New
Delhi. Share your area and charger details so we can confirm pickup timing,
handling and assessment arrangements before collection. Repair feasibility depends
on the equipment, fault, parts and safe testing. Return arrangements and any
related charges are confirmed separately.”

Proposed FAQ: “Where is your shop, and can I request pickup from another NCR city?”

“Our shop is at C-29/184, behind Zakir Nagar Post Office, Jamia Nagar, New Delhi
110025. You can visit every day from 8 am to 10 pm. Customers in Noida, Greater
Noida, Faridabad and Gurugram can request free pickup; timing and equipment
arrangements are confirmed before collection.”

First implementation proposal: this services coverage paragraph, one matching
existing FAQ entry and reviewed internal link to /services. No seven near-identical
city pages, invented branches or promise that pickup means nearby premises.
Near-me requires separate point-specific organic and Maps observations in each
intended city; no meaningful single NCR-wide near-me rank. Homepage/services
index status, exact landing pages and GSC aggregates remain T005/T009 evidence
inputs. Track first-page presence by fixed configuration and qualified organic
enquiries when attribution is available. No new analytics installation implied.

Priorities: (1) T010/T013 approve above copy and /services mapping; (2) T018
implement approved coverage tranche and test; (3) T015/T020 resolve verified GBP
contact/signage/duplicate dependencies and review service areas; (4) T014/T016
review useful technical content and legitimate citations; (5) T023 weekly
comparable reporting, T025 month-end assessment and next-cycle prioritisation.
Site-name/favicons support recognition, not proof of better city ranking.


Section 17 owner approval — 2026-11-30: owner answered “yes” to exact coverage
copy and /services assignment for additional targets. Implementation authorised
for services paragraph, replacing existing coverage FAQ with approved wording,
and existing /services internal link. Retains real premises and qualified pickup/
repair/return conditions. No site-name, new route or GBP action selected.


## 18. Owner-approved process-led homepage search presentation — 2026-11-30

Owner explicitly approved: site name RushX, homepage title “EV Charger Repair in
Delhi NCR | RushX”; description “RushX assesses your EV charger, explains the
proposed repair and keeps you informed through inspection, approval, testing and
return.” Homepage visible lead aligns with that wording and New Delhi/NCR coverage.
Compact Assessment → Quotation & approval → Repair & testing → Return summary
links to existing How it works. It is a high-level signpost, not a replacement
for the detailed five-step journey/eight lifecycle states; existing ring remains
on How it works only. No animation, new workflow engine or universal repair claim.

Full accurate address remains visible in shared footer coverage section; section
uses data-nosnippet from initial React render, excluding its address/hours/logistics
text from Google text snippets. No global nosnippet/noindex or address concealment.
Services and FAQ content remain outside this section. Scope concerns organic
homepage listing, not GBP/Maps address removal or guaranteed suppression of
location information from all Google sources.

Static frontend head supplies matching title/description, one WebSite JSON-LD
name RushX/url canonical root and og:site_name; existing public metadata manager
reuses static tag and retains route-specific title/canonical. Shared SPA fallback
means WebSite node also appears on app routes with canonical homepage identity,
not a new per-route website. Existing favicon preserved. Studio backend untouched.

Owner approval: “yes” to exact assistant proposal, after explicitly preferring
process-led organic preview over Jamia Nagar/address-led wording. Earlier section
14 homepage title/lead is superseded only for this selected scope. Merge and
production promotion require separate approval. Google may rewrite previews.


## 19. Visit-section contacts — owner-selected 2026-11-30

Owner requested contact details in the existing visit section. Reuse existing
public support number +91 85280 77908 for tel link and existing WhatsApp chat URL
for text link. Keep contacts inside the data-nosnippet section, preserving exact
home metadata and process copy. No new contact form, customer-data capture,
provider send or additional availability promise. Existing body/link styles
suffice; no separate visual design needed for this scoped addition.
Acceptance: visible phone and clearly named WhatsApp link, correct destinations,
new-tab safety/notice, address exclusion retained, current tests/build pass.


## 20. Noida, Faridabad and Gurugram acquisition execution — 2026-12-01

Owner reiterated page-one objective for these three cities and asked to continue.
Use existing primary-v2 KW-003/010/011 and approved /services mapping; no new
keyword register, city-rank tracker or cloned location-page framework. Rankings
remain objectives; current controlled city ranks remain UNKNOWN.

Verified source: existing services pickup section names Noida, Faridabad and
Gurugram (Gurgaon), and FAQ covers actual free pickup and New Delhi shop.
PR #93 already released this scope; adding the same city names repeatedly is
not the next evidence-backed action. PR #98 visit contact links improve enquiry
access but are not evidence of a ranking improvement.

### Ordered execution within existing tasks

| Order | Existing task | Action and acceptance | Gate / status |
|---|---|---|---|
| 1 | T018/T022 | Finish PR #98 contact-link review, then separately authorised staging/production checks. Preserve current homepage process metadata | Both PR test checks passed at bc69820 before these docs; no merge authorised by city objective |
| 2 | T009 | Obtain reproducible observations for exact KW-003/010/011, same device/language/depth and independently evidenced city point; report organic and Maps separately | No valid city method yet; Google Choose area changes query and IP remains Bhagalpur, so not controlled ranks |
| 3 | T016 | Baseline Search Console Links report and check actual existing RushX listings before any new listing. Review Justdial/IndiaMART audience, exact identity, category and website link | Links report inspected read-only; no export/placement. Focused domain searches did not verify RushX entries; Justdial access blocked by robots. Unknown existence, not absence |
| 4 | T015/T020 | Resolve saved GBP phone/chat pending status and signage/duplicate identity; prepare exact service-area fields for supported cities using real operational model | Existing dated profile evidence only, not fresh manager audit. Any save/support message/duplicate removal requires exact authorisation; no fake local branches |
| 5 | T014/T019 | Owner-review existing useful assessment/charger-type drafts; publish selected content and link naturally to /services and How it works after content acceptance | Technical review pending; genuine case/photos still deferred; no invented case or credential |
| 6 | T016 | Validate real installer/workshop/fleet referral prospects in the three cities. Propose named recipients and customer-useful destination before outreach | No relationship assumed; no outreach/paid placements selected |
| 7 | T005/T023 | Compare complete comparable GSC windows after reprocessing and record qualified enquiry outcomes when permitted attribution exists | No city rank from GSC averages; privacy/attribution decisions remain open; manual review only |

### City content decision

Keep /services as the single city-intent landing page for now. Separate city
pages may be reconsidered only with useful, verified differences (actual intake/
pickup logistics, service constraints, original evidence and customer questions).
Currently these operational differences and genuine case evidence are unavailable.
Do not copy three pages with substituted city names or imply local premises.
Google's doorway-abuse guidance is a reason to require real customer value, not
a blanket prohibition on legitimate location pages:
https://developers.google.com/search/docs/essentials/spam-policies#doorway-abuse

Research discovery examples (not Google rank measurements or verified quality):
[Faridabad competitor service-area page](https://www.gridaneobharat.com/locations/faridabad)
explicitly discloses no walk-in office;
[Gurugram repair provider](https://www.attinelectronics.store/e-car-charger-repair.php)
markets local charger repair. Their existence shows relevant alternatives, not
why RushX ranks at a particular position. Provider query results are not a city
Google baseline. No distinct Noida competitor conclusion made in this sample.

Next concrete operational work: verify existing-listing identity and review exact
profile contact/service-area proposals; next website release is PR #98, not another
unmeasured title rewrite. No new live/account action performed by this plan.


2026-12-01 owner-selected address display: shorten the full public address in
the visit section and matching FAQ to “C-29/184, behind Zakir Nagar Post Office,
New Delhi Delhi 110025.” Preserve data-nosnippet and existing contacts/hours. This is
website display wording, not a shop relocation or Business Profile edit.
Implemented within PR #98; merge/deployment remain separately gated.


2026-12-01 subsequent owner override: remove data-nosnippet from visit/contact
section, making its content eligible for Google snippets again. Corrected full
address: C-29/184, behind Zakir Nagar Post Office, New Delhi Delhi 110025.
This supersedes earlier exclusion acceptance for this section; process-led
metadata remains. Google selects final wording. No Business Profile edit.


## 21. AEO/GEO extension within existing SEO workflow — 2026-12-01

Owner requested discoverability through AI-powered AEO/GEO/SEO and authorised
next audit steps. Reuse T003/T005/T011/T014/T016/T017/T023 and this spec; do not
create a parallel framework or guarantee citations/recommendations. Public access
and identity findings recorded in technical-findings.md.

Execution order:
1. T011: design a minimal readable-first rendering option for existing public
   answers, with React/Studio/backend routing parity and current production backend
   boundary assessed. No implementation or backend release selected in this audit.
2. T014: owner technical review EB01 already prepared; select final copy/page role
   before publication. Keep clear answers on assessment, approval, coverage and
   communications; no invented cases, certifications or service claims.
3. T015/T020: clarify real-world RushX/Care Services branding and pending phone
   support process; schema must reflect verified facts, not conceal mismatch.
4. T016: verify directory identity and genuine editorial/referral opportunities;
   outreach/placements remain separately authorised.
5. T023: manual, separate AI observation pilot using exact fixed prompts, engine/
   mode/date, source citations, stated location and observed outcome. Suggested
   prompts: “Where can I get an EV charger assessed for repair in Noida?”, same
   for Faridabad/Gurugram, and “How does RushX handle charger repair approval?”.
   No prompts executed or AI baseline collected yet. Do not use this assistant's
   project-informed answer as independent discovery evidence. Mentions, citations,
   referral visits and qualified enquiries are different outcomes; record UNKNOWN
   where source/privacy/attribution is unavailable. No recurring job activated.

No rewrite of approved requirements, new metrics denominator or unapproved
tracking script. Google selection and actual AI retrieval remain unverified.


## 22. Readable public HTML — architecture proposal, 2026-12-01

Status: design prepared for owner review, not implemented or activated.
Goal: public service answers/metadata present in first HTTP response for people
and fetchers without JavaScript, with unchanged React navigation/interaction.
This improves extractability; it does not establish AI citations or rankings.

### Verified constraints

frontend/src/index.js uses createRoot and App providers; AuthProvider performs
/api/auth/me on mount. PublicPage manages route metadata in an effect.
Backend Studio already owns blog/sitemap/llms/dynamic pages; SPA routes return
index.html. Existing static hosting intentionally keeps app routes independent
of backend availability. Read-only production Nginx inspection on 2026-12-01
confirms regex public services/about/how-it-works/faq routes use /index.html,
while blog and sitemap/llms proxy to backend. Unknown paths use backend fallback.
No hosting, route or release setting changed.

### Options and recommendation

| Option | Assessment |
|---|---|
| Build-time static rendering of existing public React components | Recommended proof: same content/components, static release artifact, no production Node service or backend content duplication. Requires deterministic server/browser initial tree and route-specific serving |
| Request-time Node/React SSR | Feasible future option but adds production service, caching and operational dependencies; unnecessary for current versioned public copy |
| Python copies of public page text/layout | Reject: duplicates React content and design; Studio remains owner of its current routes |
| Bot-specific snapshots or no-script-only marketing copy | Reject: different crawler/user content or another text source would drift; serve the same public HTML to all clients |
| Move whole application/framework | Defer: broad auth/booking/deployment migration not justified by this audit |

### Proposed implementation contract

1. First prove /services locally, then expand to exact allowlist /, /services,
   /how-it-works, /about, /faq, /privacy-policy and /data-deletion. No generated
   login/app/repair/admin/owner/user-specific pages. No new city routes.
2. Add a build-only renderer using installed React 18 react-dom/server APIs and
   shared public components/content/metadata. Reuse current tokens/assets.
   Isolate browser-only dependencies behind explicit component/provider boundaries;
   do not fake browser globals or run production auth/API/CMS calls during build.
   Assess import graph/bundler compatibility in local proof before choosing a new
   development dependency; no version/API from newer React docs assumed available.
3. Share route metadata between renderer and PublicPage, including unique title,
   description, canonical, site name and existing schema. Preserve latest owner
   address/contact/snippet decisions from PR #98; no new entity/ratings claims.
4. Use hydrateRoot only on explicitly marked pre-rendered public documents; use
   createRoot for ordinary app shell. Initial server and client trees must match.
   Initial auth/loading, theme selection, useId, lifecycle state, animations and
   any year/time values require deterministic handling. Auth fetch/session
   resolution remains client-side after initial parity; no session data embedded.
   Do not suppress hydration warnings as a fix. Unknown-route fallback must not
   hydrate a homepage tree as another route.
5. Separate generic app-shell asset from the generated home document; protected
   routes must never inherit cached public homepage HTML/metadata. Proposed output
   paths inside existing frontend build: index.html (home), app-shell.html,
   services/index.html and matching allowlisted directories. Include revision/
   allowlist metadata only as build/deploy evidence, not product UI.
6. Nginx explicit public-route rules should serve exact generated route documents
   while app routes continue serving generic app-shell.html. Preserve exact-route,
   slash/query/hash behavior deliberately, no accidental directory redirects or
   route takeover. Static assets and existing Studio/proxy/real-404 handling remain.
   Backend SPA fallback must remain compatible with generic shell path; assess
   current FRONTEND_INDEX_HTML dependencies before selecting any config change.
7. Update CI artifact creation/validation for required HTML outputs and both
   release paths. A failed/missing route build fails closed before packaging.
   No network fetch of production customer state. Generated HTML belongs in the
   tested artifact, not hand-edited Git copies.

### Gates and verification

- Local proof: /services raw HTML has one H1, actual service/coverage answers,
  unique canonical/title, working same-origin links and referenced assets with
  JavaScript disabled. API/private content never captured.
- Render parity: enabled JS hydrates without recoverable mismatch/duplicate UI;
  theme/mobile/menu/FAQ/process/normal navigation work. Test signed-out/loading
  and signed-in transitions without embedding auth state.
- Route matrix: direct public/app URLs, hash links, trailing slash/query,
  nested repair paths, Studio blog/page, sitemap/llms, unknown404 and API boundary.
  No generic home snapshot leaks into protected/unknown routes.
- Run applicable frontend tests/build/public browser/accessibility checks plus
  backend route-contract and isolated Nginx routing tests for any changed path.
- Staging deployment only after CI/merge authorization; verify raw HTML and
  browser parity against actual Nginx before owner acceptance.
- Production requires exact selected artifact, any backend/config dependency
  separately identified, explicit approval, backup and coordinated rollback of
  HTML/app-shell plus Nginx/backend fallback. Frontend-only symlink rollback does
  not reverse Nginx changes: preserve prior config and tested restoration steps.

### Proposed change locations (no files created by this design)

Existing frontend/src/pages/public/ owns shared metadata/components; frontend/
scripts/ owns build renderer; frontend/src/index.js owns startup boundary.
Existing e2e/tests verify parity; existing workflows package tested build.
Existing deployment docs/scripts gain route artifact/config preflight only after
scope accepted. Studio backend modified only if a verified fallback dependency
requires it; do not deploy unrelated integration backend.

Next approval: implement local /services proof and document parity/build results,
then decide broader route rollout. No live configuration or deploy implied.
React references (general contract; app stays pinned React 18):
https://react.dev/reference/react-dom/client/createRoot
https://react.dev/reference/react-dom/client/hydrateRoot


## 23. Real route integration and staged activation packet — 2026-12-01

Owner authorised next local route verification and staging preparation.
Local proof client now mounts real App instead of placeholder routes; SSR reuses
AppFrame provider/chrome structure and exact public components. AppFrame extraction
preserves normal App provider order/Toaster and all existing route definitions.
App supports optional initialTheme for deterministic proof only; index.js still
uses createRoot. No rollout switch enabled.

### Artifact contract proposed for the real pipeline (not activated)

- Keep all normal hashed JS/CSS/assets plus dedicated generic app-shell.html.
  Seven public documents must include actual route body and metadata.
- Generated root hydration marker must exactly identify route; generic shell
  must have empty root/no marker and contain no public answer snapshot.
- Add an artifact manifest with exact source SHA, route allowlist, document and
  asset SHA-256 values, build mode (release versus local-proof) and format version.
  Production preflight must reject local-proof markers, proof.js, synthetic API
  fixtures and OS temporary paths. Current proof output is never releasable.
- CI must validate nonempty/missing documents, one H1/title/canonical, safe paths,
  scripts/CSS/image existence, anonymous markup and no credentials/customer data.
  Corrupt/missing/mismatched SHA input must fail packaging, not fall back silently.
- Existing tests.yml stages frontend/build, and deploy-staging.py validates
  index/asset manifest before switching. Extend those existing gates, not a second
  deployment system, after release-renderer design review. Oracle helper/scripts
  must validate the same release contract before production approval.

### Routing change proposal — not installed

Existing public route regex always chooses generic index.html, so generated
files alone are insufficient. First capture live staging config and release
paths; production read-only Nginx snapshot is in section22. Prepared route intent:

| Request | Required target |
|---|---|
| / | Generated home document |
| /services, /about, /how-it-works, /faq, /privacy-policy, /data-deletion | Corresponding generated route document |
| Public trailing slash | Deliberate canonical redirect, retaining query; test status/Location before selecting301/308 |
| /login, /app, /app/..., /repairs, /repairs/..., /owner, /admin | Generic app-shell.html; never homepage HTML |
| /api/... | Existing unchanged backend proxy/auth boundary |
| /blog, /blog/..., sitemap.xml, llms.txt, Studio paths | Existing backend ownership |
| Unknown URLs and missing static assets | Preserve verified real404 contract, never a public snapshot |

Prototype server demonstrates exact route/document separation but is not an Nginx
emulator. Before merge activating rendering, run isolated Nginx configuration/
precedence tests covering exact/regex/named fallback, slash/case/query/encoded
paths and assets. Update backend FRONTEND_INDEX_HTML fallback explicitly if needed
to point at generic shell, without changing unrelated backend revision. No Nginx
copy/paste into production from this conceptual table.

### Staging activation sequence and rollback

1. Finish release renderer/startup/manifest and isolated serving tests. Current
   local proof remains outside normal artifact, not staging-ready by itself.
2. Owner selects merge scope, CI passes exact head; normal staging CD may deploy
   ordinary CSR changes, but does not activate HTML generation automatically yet.
3. Obtain explicit approval for staging routing/config changes before changing
   Nginx/environment. Capture existing frontend/backend/config hashes and backups;
   verify release candidate assets and generic shell before switch.
4. Deploy exact tested candidate and staged routing as a coordinated pair; nginx-t
   before reload. Check raw HTML (JS off), all public metadata and direct/browser
   hydration, anonymous/login/booking/auth-failure boundaries, themes/mobile,
   Studio and unknown/API routing. No production data/provider sends.
5. If a check fails, restore both prior release target and saved Nginx/fallback
   configuration, test syntax/reload, then verify old pages/app/API/Studio health.
   Existing symlink-only rollback does not restore Nginx; do not claim otherwise.
6. Record exact frontend/backend and config/artifact fingerprints in existing
   validation/tracker. Production remains separately approved with its own paired
   rollback rehearsal/evidence. No migration, DNS/TLS or paid tool needed.

Local real-route proof passed selected entry boundaries, not complete auth/payment/
backend behavior. No implementation-ready production artifact or live config is
claimed. Next engineering scope is release-artifact/startup integration plus
isolated Nginx tests; then exact staging activation review.


## 24. Compatible staging package — 2026-12-01

The activation package refines section23's direct-root proposal: retain the
ordinary CSR frontend at the release root, put the existing validated rendered
component in frontend/public-html, and use the same release symlink/deployment
helper. This makes a future merged package compatible with current Nginx until
explicit configuration activation. It adds no memory or deployment framework.

The activation preview switches Nginx's root to the nested component and keeps an
exact parent /release.json target. FastAPI fallback selects nested app-shell.html.
Existing TLS/API/Studio/payment/noindex ownership remains. Root selection, service
fallback and release target require coordinated rollback under the existing lock.
The helper's source/byte/inventory gate and active.json required-component flag
prevent future incomplete packages with the updated installed helper. Installing
it is a prerequisite; current installed behavior must not be assumed updated.
See docs/STAGING_CD.md for the current contract and operator sequence. No live
configuration, helper installation or activation is performed by this change.


## 2026-12-03 — owner-approved homepage search wording

Owner approved restoring the homepage title **Transparent EV charger repair in Delhi NCR | RushX** and description **RushX assesses your EV charger, explains the findings and quotation, and seeks approval before repair—with clear progress updates throughout the repair lifecycle.**. This supersedes the earlier homepage metadata selection only. Shared route metadata supplies both React and pre-rendered public HTML; the static fallback head matches. Existing process summary, visit/contact details and snippet eligibility remain intact. Google may rewrite search results; no ranking outcome is claimed. Implementation is on feature/seo-transparent-homepage-title from fetched origin/repair-mvp at 9c3f923. Merge and production promotion require separate approval.


### 2026-12-03 — owner-approved vehicle focus

Owner accepted: “RushX assesses and repairs chargers for electric scooters, e-rickshaws and cars, subject to technical feasibility.” Homepage/Services copy and Services metadata now focus on these categories; truck section removed from public marketing. This supersedes earlier commercial truck copy, not the historical owner-reported capability. Historical requirements/research evidence is retained; truck targeting is deferred, outside current acquisition priorities. No application booking eligibility or technical acceptance policy changed. Included in PR #101; merge/deployment approval remains separate.


## 2026-12-03 — owner-approved Home navigation

Owner approved a visible Home link first in the public navigation, shared by desktop/mobile. Existing NavLink styling supplies the active indicator; Home uses exact-root matching. Existing logo-to-home and menu-close behavior retained. Shared footer list also includes Home consistently. No route, booking/auth or metadata changes. Branch feature/public-home-navigation from latest fetched origin/repair-mvp at cbcabb2; merge and production promotion remain separately gated.


### 2026-12-03 — navbar booking action

Owner explicitly selected replacing only the navbar Track a repair link with Request a repair, pointing to existing /repairs/new. Sign In/My account and footer tracking link retained. Shared desktop/mobile menu closes on selection; existing login/booking destination handling reused. Included with Home navigation in PR103. No auth or repair API change.


## 2026-12-04 — owner-approved matching Services title

Owner explicitly requested /services use the same title as homepage: **Transparent EV charger repair in Delhi NCR | RushX**. Shared route metadata supplies React document/Open Graph and pre-rendered HTML titles. Services description/content remain unchanged. This supersedes prior unique-title preference for these two routes only; Google can select different search wording. Branch feature/services-transparent-title originates from fetched origin/repair-mvp at80e4301. Merge and deployment remain separately gated.
