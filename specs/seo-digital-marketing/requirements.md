# SEO-000.03 — SEO and Digital Marketing Requirements

**Revision:** 2
**Date:** 28 November 2026, Asia/Kolkata
**Status:** REQUIREMENTS SCOPE APPROVED — CANONICAL PERSISTENCE UNDER PR REVIEW
**Canonical path:** `specs/seo-digital-marketing/requirements.md`

The owner approved revision 2 requirements scope on 28 November 2026 after independent PASS. This approval does not authorize master strategy, executable tasks, implementation, tracking configuration, account changes, private data collection, publication or deployment.

SEO-001–SEO-014 are parent workstreams, not approved executable task tickets.

## 1. Purpose and evidence status

RushX operates [evchargerrepair.in](https://evchargerrepair.in). Its primary geographic acquisition market is Delhi NCR.

The owner-directed business objective is to improve relevant organic search visibility, compete for first-page Google rankings where realistically achievable, and generate qualified organic repair enquiries.

**Rankings are objectives, never guaranteed outcomes.** Numeric growth targets, budgets and delivery timelines remain unapproved.

### 1.1 Evidence classifications

| Classification | Meaning |
|---|---|
| Verified repository facts | Source and documents previously inspected at integration SHA `8cf7cb8ac837b658bfd6dc9746d909705f2ad783`. These are revision-specific observations, not current runtime verification. |
| Owner-directed objectives and constraints | Explicit instructions supplied by the owner. They do not constitute approval of every detailed requirement proposed here. |
| Approved requirements scope | REQ-SEO-001–018 were owner-approved as revision 2 scope. Operational defaults, design/implementation choices and optional M17/M18 activation remain unapproved. |
| Unknown | Missing business facts, account access, operational configuration, baseline measurements or other unverified information. |

Previously verified repository facts include:

- `AGENTS.md` and six `context/` files provide the existing recovery entrypoint.
- `specs/README.md` prescribes requirements, design and task review.
- React/FastAPI and Growth Studio provide the existing application and publishing architecture.
- Existing CMS code implements server-rendered Studio content, sitemap, `llms.txt`, revalidation and route contracts.
- React public metadata and SEO regression tests already exist.
- Public privacy and data-deletion routes exist.
- Legacy Emergent/PostHog runtime tracking was removed.
- At the inspected integration revision, the lifecycle presentation follows the five-step `/how-it-works` journey and is absent from the homepage.

No new repository-baseline audit or live-state check was performed for this remediation.

### 1.2 Historical review provenance

- SEO-000.02 received an owner-relayed independent **PASS** for PR head `03158c402968d7777f97225e546f83a28b4902bc`, subject to later revisions and separate owner merge authorization.
- SEO-000.03 revision 1 received **CONDITIONAL PASS**.
- This revision addresses F-001–F-005 and the requested owner decision process.
- Revision 2 received owner-relayed independent **PASS**, with F-001–F-005 resolved. The owner explicitly approved revision 2 requirements scope in the subsequent “SEO-000.03 — Requirements Approval and Canonical Persistence” instruction, dated 28 November 2026. This is approval provenance from this chat, not a GitHub review submission.

### 1.3 Owner-directed constraints

The workstream must:

- Reuse the existing harness, specification lifecycle, recovery and verification mechanisms.
- Preserve React/FastAPI, Growth Studio, sitemap/robots mechanisms and repair workflows.
- Preserve privacy, consent, product integrity and deployment approval controls.
- Keep secrets, customer PII and raw sensitive analytics outside Git.
- Avoid fabricated reviews, rankings, traffic, service areas, facilities or manufacturer authorization.
- Prohibit spam backlinks, keyword stuffing, doorway pages and misleading structured data.
- Require separate authorization for live changes, publication, outreach, account configuration and deployment.

## 2. Requirement and dependency conventions

All requirements below are **approved as revision 2 requirements scope**. Proposed operating defaults and optional measurement activation are not approved by scope approval.

| Priority | Meaning |
|---|---|
| P0 | Governance, evidence or measurement foundation |
| P1 | Core SEO program requirement |
| P2 | Subsequent optimization |

Priority does not authorize execution.

### 2.1 Four relationship types

1. **Hard prerequisites:** specific evidence outputs needed for the dependent activity.
2. **Related requirements:** coordination relationships that do not block completion.
3. **Ongoing governance constraints:** controls that apply throughout work.
4. **Implementation-stage dependencies:** approvals and design outputs required before particular changes are executed.

A hard dependency on another requirement means its **specified evidence milestone**, not completion of its entire research, implementation, deployment and measurement lifecycle.

Future executable tasks must define and validate their own stage-specific dependency graph. They must not convert every related requirement into a blocking dependency.

### 2.2 Lifecycle acceptance gates

| Gate | Acceptance evidence | Does not establish |
|---|---|---|
| **RA — Requirements approved** | Owner accepts the identified version, scope, acceptance criteria and explicit deferrals | Research completion, design approval or execution authorization |
| **RC — Research completed** | Authorized scoped investigation has reviewed evidence, methods, limitations and missingness | Implementation or publication |
| **DA — Design approved** | Owner accepts the proposed strategy, technical or measurement design and trade-offs | Task or deployment authorization |
| **IC — Implementation completed** | Separately approved tasks deliver changes at an identified revision | Validation, deployment or business impact |
| **VP — Validation passed** | Applicable exact-revision checks and reviews pass, with limitations recorded | Live deployment or marketing improvement |
| **DV — Deployment verified** | Authorized release, publication or profile change is verified live with appropriate identity and rollback evidence | Ranking, lead or revenue improvement |
| **BM — Business impact measured** | A defined observation window is evaluated using comparable data, maturity, coverage and uncertainty | Causation, guaranteed improvement or target attainment |

Use the existing task and validation documents to record these distinctions. Do not introduce another state-management framework.

Authorized read-only baseline research may inform design **before master-strategy design approval or SEO implementation**. Access authorization, collection limits and evidence safety still apply.

Use `PARTIAL`, `BLOCKED`, `UNKNOWN` and `NOT AVAILABLE` where appropriate. Documentation completion does not imply operational completion.

For research-only outputs, implementation or deployment may be `NOT APPLICABLE` with a reason. Lack of authorization is `NOT STARTED` or `BLOCKED`, not `NOT APPLICABLE`.

## 3. Hard-prerequisite graph

Identifiers in this table are abbreviated REQ-SEO IDs.

| Requirement | Hard prerequisites and required evidence milestone |
|---|---|
| 001 | None. A scoped public baseline can begin with explicit read-only authorization. |
| 002 | None. Metric definitions and an access inventory can be drafted before source collection. |
| 003 | 001: relevant technical inventory and findings, not all private-source measurements |
| 004 | 001: relevant public/service inventory |
| 005 | 001: URL inventory; 004: reviewed intent clusters |
| 006 | 005: reviewed page mapping; 009: evidence supporting proposed claims |
| 007 | 001: URL inventory and intended-public scope |
| 008 | 004: relevant local-intent research; 009: verified local business facts |
| 009 | 001: existing claims/content inventory |
| 010 | 004: intent research; 005: reviewed mapping; 009: claim/reviewer evidence |
| 011 | 004: competitor/relevance research; 009: verified identity and claims |
| 012 | 001: current funnel inventory; 002: metric definitions and availability assessment |
| 013 | 001: baseline inventory/status; 002: reviewed metric definitions and availability |
| 014 | 013: at least one report with explicit availability and uncertainty |
| 015 | None |
| 016 | None |
| 017 | None |
| 018 | None. Integrity policy definition does not require a completed claims inventory. |

Governance requirements 015–018 apply from the outset. Completion of future governance tooling is not a prerequisite for read-only research.

Owner decisions and access authorizations are external stage gates, not hidden requirement-graph edges.

```mermaid
graph LR
  R001[REQ-SEO-001] --> R003[REQ-SEO-003]
  R001 --> R004[REQ-SEO-004]
  R001 --> R005[REQ-SEO-005]
  R001 --> R007[REQ-SEO-007]
  R001 --> R009[REQ-SEO-009]
  R001 --> R012[REQ-SEO-012]
  R001 --> R013[REQ-SEO-013]

  R002[REQ-SEO-002] --> R012
  R002 --> R013

  R004 --> R005
  R004 --> R008[REQ-SEO-008]
  R004 --> R010[REQ-SEO-010]
  R004 --> R011[REQ-SEO-011]

  R005 --> R006[REQ-SEO-006]
  R005 --> R010

  R009 --> R006
  R009 --> R008
  R009 --> R010
  R009 --> R011

  R013 --> R014[REQ-SEO-014]

  R015[REQ-SEO-015 governance]
  R016[REQ-SEO-016 privacy]
  R017[REQ-SEO-017 verification]
  R018[REQ-SEO-018 integrity]
```

### 3.1 Valid topological ordering

One verified ordering is:

**015 → 016 → 017 → 018 → 001 → 002 → 003 → 004 → 007 → 009 → 005 → 008 → 011 → 012 → 013 → 014 → 006 → 010**

This orders evidence handoffs. It is not an implementation schedule.

### 3.2 Original dependency audit

All 18 original requirement relationship blocks were inspected.

The original numbered graph had one nontrivial strongly connected component:

**REQ-SEO-003, REQ-SEO-005, REQ-SEO-007**

It contained:

- 003 ↔ 005
- 003 ↔ 007
- Transitive cycle 003 → 007 → 005 → 003, using dependent-to-prerequisite direction

No other independent numerical cyclic group was identified.

Generic “approved design/tasks before execution” wording also risked blocking research if interpreted as a prerequisite for every requirement. It is now explicitly an implementation-stage gate.

## 4. Requirements

Source keys:

- **O:** owner instructions and business objectives.
- **V:** revision-specific repository evidence.
- **G1–G6:** primary guidance listed in section 13.

Evidence statements describe required evidence, not findings already collected.

### REQ-SEO-001 — Website baseline audit

- **Statement:** Establish a dated, reproducible baseline of public URLs, templates, content, rendering, crawling/indexing, mobile performance, conversion journeys, local presence and available off-page evidence.
- **Rationale:** Prevent decisions based on stale documentation and establish the pre-change condition.
- **Priority:** P0.
- **Acceptance:** Inventory public React pages, Studio content and privacy routes. Record canonical URL/status, raw/rendered inspection, metadata, headings, internal links, index directives, structured-data presence and key journeys. Findings include stable ID, severity, affected URLs, date, method, evidence, confidence and candidate verification. Missing sources remain explicit.
- **Hard prerequisites:** None.
- **Related requirements:** 002–014 supply specialist evidence without blocking the initial inventory.
- **Governance:** 015–018 apply.
- **Implementation-stage dependencies:** Any crawl, private account or operational-data access needs its specific authorization. No SEO implementation is required for baseline research.
- **Acceptance stage:** RC; later corrections use their owning requirement’s DA/IC/VP/DV gates.
- **Evidence/source:** O, V, G1/G2; reproducible audit records tied to observed URLs and revisions.
- **Assumptions/decisions:** Audit owner, sample, crawl limits and access scope require agreement. Repository inspection alone is not a deployed-site baseline.

### REQ-SEO-002 — Analytics and measurement foundation

- **Statement:** Define trustworthy measurement for search visibility, traffic, rankings, performance, local visibility and qualified enquiries.
- **Rationale:** Support comparable decisions rather than vanity metrics.
- **Priority:** P0.
- **Acceptance:** Define M01–M16 and assess optional M17/M18 feasibility. Record source ownership/access, property scope, timezone, collection method, coverage, attribution and exclusions. Demonstrate authorized collection or mark the affected capability blocked. New tracking requires separate privacy/design approval.
- **Hard prerequisites:** None for contract/access-inventory drafting.
- **Related requirements:** 001, 007, 012–014.
- **Governance:** 015–018 apply.
- **Implementation-stage dependencies:** D02–D05 and approved design/tasks before new collection or instrumentation. M17/M18 require separate opt-in.
- **Acceptance stage:** RC source feasibility; DA measurement design; IC/VP/DV only for authorized collection/integration.
- **Evidence/source:** O, V privacy decisions, G3/G4; safe coverage and accuracy evidence.
- **Assumptions/decisions:** No analytics platform, GSC ownership or attribution capability is presumed.

### REQ-SEO-003 — Technical SEO

- **Statement:** Translate verified technical findings into reviewed corrections compatible with React/FastAPI/Studio.
- **Rationale:** Improve accessible public content, canonical identity and usability without breaking operations.
- **Priority:** P1.
- **Acceptance:** Assess initial/rendered HTML, redirects/statuses, canonicals, duplicates, pagination, robots/noindex, sitemap, structured data, mobile accessibility, assets and performance. Changes have scoped acceptance and negative regression checks. Robots is not an authorization mechanism.
- **Hard prerequisites:** 001 relevant technical findings.
- **Related requirements:** 005 and 007 coordinate canonical, route and indexing design.
- **Governance:** 015–018 apply.
- **Implementation-stage dependencies:** Relevant approved mapping/index-policy outputs from 005/007 before URL, canonical or indexing changes. Unrelated mapping need not block isolated fixes. Architecture changes require separate design approval.
- **Acceptance stage:** RC → DA → authorized IC → VP → DV; later measurable technical/business outcomes.
- **Evidence/source:** V source/tests, G1/G2/G5; before/after checks.
- **Assumptions/decisions:** No framework migration, SSR replacement or performance budget is preapproved.

### REQ-SEO-004 — Keyword and competitor research

- **Statement:** Research relevant Delhi NCR commercial and informational repair intent, equipment/fault terms, languages/devices and organic/local competitors.
- **Rationale:** Prioritize relevant, realistically addressable demand.
- **Priority:** P1.
- **Acceptance:** Produce dated keyword/competitor evidence with intent, commercial relevance, settings, source and uncertainty. Populate the canonical register in section 5. Distinguish candidate terms from owner-approved targets. Record volumes/difficulty only where actually available.
- **Hard prerequisites:** 001 relevant public/service inventory.
- **Related requirements:** 002, 005, 008, 010.
- **Governance:** 015–018 apply.
- **Implementation-stage dependencies:** D01/D02/D06 before approval and measurement of fixed primary targets.
- **Acceptance stage:** RC research; DA owner-approved target cohort. Research completion does not authorize publication.
- **Evidence/source:** O, G1; authorized tools and dated SERP observations.
- **Assumptions/decisions:** Competitors, search volumes, difficulty and target assignments remain unknown.

### REQ-SEO-005 — Information architecture and keyword-to-page mapping

- **Statement:** Map researched intent to existing or proposed canonical pages and useful internal-link relationships.
- **Rationale:** Reduce cannibalization, duplication and doorway-page risk.
- **Priority:** P1.
- **Acceptance:** Each priority cluster has a preferred page or deferred gap, stable keyword references, unique value, audience, link role, owner and rationale. Proposed redirects/consolidations include migration implications. Unassigned mappings remain explicit.
- **Hard prerequisites:** 001 URL inventory; 004 reviewed intent clusters.
- **Related requirements:** 003 and 007 provide technical/indexing coordination.
- **Governance:** 015–018 apply.
- **Implementation-stage dependencies:** Relevant approved 003/007 design before routing, canonical or redirect changes.
- **Acceptance stage:** RC current architecture; DA mapping; IC/VP/DV only for authorized changes.
- **Evidence/source:** V, G1/G2; versioned keyword/page mapping.
- **Assumptions/decisions:** No page count, migration or CMS replacement is preapproved.

### REQ-SEO-006 — On-page SEO and commercial landing pages

- **Statement:** Specify useful, truthful commercial pages and metadata with clear qualified-enquiry journeys.
- **Rationale:** Match commercial intent without unsupported repair promises.
- **Priority:** P1.
- **Acceptance:** Each page has an approved brief, distinct purpose, title/H1, description, canonical, useful copy, internal links, accessible assets and CTA. Claims are evidenced. Structured data matches visible facts. Relevant browser/mobile/regression checks pass.
- **Hard prerequisites:** 005 reviewed mapping; 009 supporting claims evidence.
- **Related requirements:** 003, 007, 010, 012.
- **Governance:** 015–018 apply.
- **Implementation-stage dependencies:** Approved page design, claim review, relevant technical contracts and publication authorization.
- **Acceptance stage:** DA briefs → authorized IC → VP → DV; BM after a defined observation window.
- **Evidence/source:** O, V product rules, G1/G2; briefs, claim evidence and checks.
- **Assumptions/decisions:** D01/D07 service facts and reviewers remain required. No near-duplicate city pages.

### REQ-SEO-007 — Crawling, indexing and discovery

- **Statement:** Maintain consistent crawl/index/discovery behavior using existing robots, sitemap, CMS and authorized search-engine tools.
- **Rationale:** Make intended public content discoverable without exposing private application flows.
- **Priority:** P1.
- **Acceptance:** Document intended indexed/excluded sets and reasons. Eligible canonical URLs appear in the appropriate sitemap. New routes update contracts/tests. Distinguish submission, discovery, crawling and indexing. No guaranteed indexing or unsupported `llms.txt` ranking claim.
- **Hard prerequisites:** 001 URL inventory/intended-public scope.
- **Related requirements:** 002, 003, 005.
- **Governance:** 015–018 apply.
- **Implementation-stage dependencies:** Authorized submissions/configuration and relevant approved technical/mapping design.
- **Acceptance stage:** RC audit → DA policy/fixes → authorized IC/VP/DV. Indexing is a later observation.
- **Evidence/source:** V CMS/robots/tests, G1/G3.
- **Assumptions/decisions:** GSC access, current submissions and live index state remain unknown.

### REQ-SEO-008 — Local SEO and Google Business Profile

- **Statement:** Propose an accurate Delhi NCR local presence after verifying business facts, ownership and GBP eligibility.
- **Rationale:** Attract serviceable enquiries without misleading geography.
- **Priority:** P1.
- **Acceptance:** Verify name, contact details, hours, actual service model/areas and eligible profile type. Audit existing profile/citations and propose evidence-backed categories/services and a genuine review process. No invented premises, virtual locations, duplicate profiles or fabricated reviews.
- **Hard prerequisites:** 004 relevant local research; 009 local business facts.
- **Related requirements:** 001, 002, 005, 011, 013.
- **Governance:** 015–018 apply.
- **Implementation-stage dependencies:** D01/D08 and separate profile/citation-change authorization.
- **Acceptance stage:** RC eligibility/audit → DA plan → authorized IC/VP/DV → BM visibility/lead observations.
- **Evidence/source:** O, G6; owner-confirmed facts and authorized profile evidence.
- **Assumptions/decisions:** Existing profile, eligibility and storefront/service model are unknown.

### REQ-SEO-009 — Trust, credibility and E-E-A-T-related signals

- **Statement:** Establish verifiable identity, expertise, process transparency and honest customer decision evidence.
- **Rationale:** Improve trust and information quality without inventing an E-E-A-T score.
- **Priority:** P1.
- **Acceptance:** Maintain a claims/provenance inventory with reviewer/source and expiry where relevant. Technical content receives competent review. Real images/case studies have permission and redaction. Illustrative imagery is labelled. No fabricated results, reviews or manufacturer authorization.
- **Hard prerequisites:** 001 claims/content inventory.
- **Related requirements:** 008, 010, 018.
- **Governance:** 015–018 apply.
- **Implementation-stage dependencies:** D07 evidence and permissions before publication.
- **Acceptance stage:** RC evidence → DA content → authorized IC/VP/DV; later outcome assessment without a fabricated trust metric.
- **Evidence/source:** O, V integrity/privacy rules, G1.
- **Assumptions/decisions:** Reviewer capacity, genuine case material and permissions remain unknown.

### REQ-SEO-010 — Content strategy and topical authority

- **Statement:** Require a research-backed, maintained editorial program using existing CMS capabilities.
- **Rationale:** Answer relevant questions and guide appropriate repair enquiries.
- **Priority:** P1.
- **Acceptance:** Reviewed briefs identify intent, audience, sources, author/reviewer, canonical destination, links, safety limits and refresh criteria. Assess updates/consolidation before new content. Prohibit mass low-value pages, copying and unsafe repair advice.
- **Hard prerequisites:** 004 research; 005 mapping; 009 claims/reviewer evidence.
- **Related requirements:** 006, 007, 013.
- **Governance:** 015–018 apply.
- **Implementation-stage dependencies:** Approved briefs, D07 reviewer, D09 capacity and separate publishing authorization.
- **Acceptance stage:** RC gaps → DA editorial plan → authorized IC/VP/DV → BM after the agreed window.
- **Evidence/source:** O, V Studio, G1/G2.
- **Assumptions/decisions:** Language, cadence, staffing and budget are unapproved.

### REQ-SEO-011 — Backlinks and off-page authority

- **Statement:** Research legitimate reputation, citation and referring-domain opportunities without manipulative execution.
- **Rationale:** Build relevant authority while controlling spam and brand risk.
- **Priority:** P2.
- **Acceptance:** Baseline states tool coverage. Opportunities include relevance, editorial rationale, source, costs/disclosures and approval status. Prohibit spam networks, purchased ranking links, fabricated endorsements and automated spam.
- **Hard prerequisites:** 004 relevance/competitor research; 009 identity/claim evidence.
- **Related requirements:** 008 and 013; completed GBP work is not a prerequisite.
- **Governance:** 015–018 apply.
- **Implementation-stage dependencies:** Separate outreach, placement or disavow authorization and D09 resources.
- **Acceptance stage:** RC research → DA plan → authorized IC/VP; DV for actual placements where applicable; later BM.
- **Evidence/source:** O, G2; dated link/citation evidence.
- **Assumptions/decisions:** Partners, tools and outreach budget remain unknown.

### REQ-SEO-012 — Conversion rate optimization

- **Statement:** Measure and propose improvements to the organic enquiry journey while preserving protected flows and consent.
- **Rationale:** Optimize qualified demand rather than clicks alone.
- **Priority:** P1.
- **Acceptance:** Define enquiries, qualification, attribution, exclusions and funnel stages. Separate CTA/WhatsApp/call clicks from real submissions. Experiments define hypothesis, metrics, guardrails, sample limitations, stopping criteria and rollback. Inconclusive results remain inconclusive.
- **Hard prerequisites:** 001 funnel inventory; 002 metric/availability assessment.
- **Related requirements:** 006, 009, 013.
- **Governance:** 015–018 apply.
- **Implementation-stage dependencies:** D03–D05, approved experiment/instrumentation design, tasks and launch authorization.
- **Acceptance stage:** RC assessment → DA experiment → authorized IC/VP/DV → BM mature results.
- **Evidence/source:** O, V protected flows; synthetic checks and safe aggregates.
- **Assumptions/decisions:** No existing attribution or sufficient experiment volume is presumed.

### REQ-SEO-013 — Performance monitoring and reporting

- **Statement:** Require consistent baseline, weekly and monthly reporting with sustainable collection and historical provenance.
- **Rationale:** Preserve useful evidence across sessions and detect regressions.
- **Priority:** P1.
- **Acceptance:** Reports satisfy sections 6–8, including primary-keyword progress, source freshness, limitations and next actions. Design evaluates monitoring automation and manual fallback. No fabricated backfill or success claim from deployment alone.
- **Hard prerequisites:** 001 baseline/status; 002 reviewed metric definitions/availability.
- **Related requirements:** 004, 007, 008, 011, 012 supply available evidence.
- **Governance:** 015–018 apply.
- **Implementation-stage dependencies:** Approved monitoring design/tasks, access/privacy decisions and ownership before automation.
- **Acceptance stage:** RC availability/template evidence → DA monitoring design → authorized manual-process or automation IC/VP; DV only if deployed integration; BM only where data supports it.
- **Evidence/source:** O, G3–G5; reproducible reports and calculations.
- **Assumptions/decisions:** Missing sources do not block an honest availability report, but block their operational measurement acceptance.

### REQ-SEO-014 — Continuous optimization

- **Statement:** Review evidence and recommend reprioritization through the existing spec/checkpoint workflow.
- **Rationale:** Adapt to results, regressions and changing constraints.
- **Priority:** P2.
- **Acceptance:** Reviews record evidence, hypothesis, alternatives, effort/risk, dependencies, recommendation and owner decision. Preserve history and distinguish urgent regressions from speculative ranking optimization.
- **Hard prerequisites:** 013 report with explicit evidence availability.
- **Related requirements:** 003–012 may receive recommendations.
- **Governance:** 015–018 apply.
- **Implementation-stage dependencies:** Each recommended change needs its own approved design/tasks and authorization.
- **Acceptance stage:** RC review → DA decisions; no automatic IC/DV; BM only from adequate observation.
- **Evidence/source:** O, V workflow; review and decision records.
- **Assumptions/decisions:** D09/D10 capacity, targets and escalation remain open.

### REQ-SEO-015 — Canonical persistence and recovery

- **Statement:** Preserve strategy, phase, next action, approved tasks/dependencies, research, reports, decisions, risks and evidence in the existing harness.
- **Rationale:** Allow independent ChatGPT and Codex sessions to recover equivalent context.
- **Priority:** P0.
- **Acceptance:** Use the ownership table below; shared documents link instead of copying. Dates, revisions, approvals and evidence are explicit. Independent cold-start walkthroughs recover the same task, blockers, boundaries and next action. Create supporting files only when populated.
- **Hard prerequisites:** None.
- **Related requirements:** All workstreams.
- **Governance:** Privacy, integrity and existing repository controls apply.
- **Implementation-stage dependencies:** Separate authorization to persist requirements or other documents.
- **Acceptance stage:** RC existing harness → DA ownership → authorized documentation IC → VP links/cold starts. Runtime deployment N/A.
- **Evidence/source:** O, V harness; recovery records.
- **Assumptions/decisions:** ChatGPT requires repository access or a dated snapshot. No automatic synchronization or adopted ADR framework is presumed.

| Information | Canonical location within `specs/seo-digital-marketing/` |
|---|---|
| Discovery/reconciliation | `discovery.md` |
| Requirements and approvals | `requirements.md` |
| Complete approved master strategy, phases, decisions, assumptions and risks | `design.md` |
| Approved execution backlog, dependencies, status and next action | `tasks.md` |
| Verification, implementation and deployment evidence | `validation.md` |
| Detailed audit/research | Supporting populated documents |
| Canonical keyword research | `keyword-research.csv` |
| Page assignment references | `keyword-page-map.csv` |
| Safe historical aggregates/rank observations | `metrics/` |
| Weekly/monthly reports | `reports/` |

### REQ-SEO-016 — Privacy, consent and evidence safety

- **Statement:** Classify and minimize evidence before collection/storage; keep sensitive data outside Git.
- **Rationale:** SEO measurement must not reverse existing privacy decisions.
- **Priority:** P0.
- **Acceptance:** Define permitted aggregates, redaction, small-cell rules, private references, access, retention and deletion. Inspect reports, CSVs, screenshots, queries and URL parameters. No raw customer conversions, identifiers, recordings, credentials or sensitive exports in Git.
- **Hard prerequisites:** None for policy drafting.
- **Related requirements:** 002, 009, 015.
- **Governance:** Existing security/privacy rules apply immediately.
- **Implementation-stage dependencies:** Resolve source-specific D02/D05 decisions before relevant access, storage or tracking changes.
- **Acceptance stage:** RC inventory → DA controls → authorized IC if needed → VP; DV only for approved deployed controls.
- **Evidence/source:** O, V privacy rules; safe examples and reviews.
- **Assumptions/decisions:** Storage, retention and suppression thresholds remain unapproved.

### REQ-SEO-017 — Verification, architecture and release controls

- **Statement:** Preserve application behavior and explicit authorization through existing review, test, CI and release mechanisms.
- **Rationale:** Prevent SEO work from breaking operations or silently deploying.
- **Priority:** P0.
- **Acceptance:** Requirements/design/tasks are reviewed in order. Later changes link to real source/tests and exact-head CI. Protect auth, OTP, repairs, payments, consent, CMS, design tokens and accessibility. Record exact commands, failures and unexecuted checks. Deployment evidence identifies components and rollback.
- **Hard prerequisites:** None for documenting controls.
- **Related requirements:** All workstreams.
- **Governance:** Existing owner authorization and deployment rules remain authoritative.
- **Implementation-stage dependencies:** Approved design/tasks before implementation; validation before authorized release. These do not block specifically authorized read-only research.
- **Acceptance stage:** RC existing gates → DA scoped plan; IC/VP/DV attach to authorized changes.
- **Evidence/source:** O, V standards/workflows/deployment policy.
- **Assumptions/decisions:** Verify runtime and branch protection when relevant; do not infer them from YAML. Documentation merges can trigger staging CD.

### REQ-SEO-018 — Integrity and prohibited practices

- **Statement:** Require truthful, useful and policy-compatible marketing activity.
- **Rationale:** Protect customers, reputation and search eligibility.
- **Priority:** P0.
- **Acceptance:** Reject fabricated reviews/results/rankings, false coverage/facilities/authorization, spam links, stuffing, doorway pages and misleading structured data. Unsupported claims block publication.
- **Hard prerequisites:** None for defining the policy.
- **Related requirements:** 009 supplies claim-specific evidence.
- **Governance:** Existing privacy, safety and release rules apply.
- **Implementation-stage dependencies:** D01/D07 facts and specific reviews before publication.
- **Acceptance stage:** RC risks → DA review rules → authorized corrections IC/VP/DV where needed.
- **Evidence/source:** O, V integrity rules, G1/G2/G6.
- **Assumptions/decisions:** No ranking guarantee or invented business proof.

## 5. Canonical primary-target keyword register

REQ-SEO-004 owns research, 005 owns mapping, and 002/013 own measurement/reporting against the same register.

Extend the proposed canonical `keyword-research.csv`; do not create another keyword tracker. Page mappings reference stable keyword IDs. Rank history resides in versioned `metrics/` observations keyed to keyword/cohort/settings.

Baseline, current and historical-best rank must be reproducible from those observations, not independently edited copies. Design must select one canonical page-assignment source and join display fields.

### 5.1 Required fields

Each keyword and measurement configuration must include:

- Stable keyword ID.
- Exact query.
- Primary/secondary classification.
- Candidate versus owner-approved targeting status and approval provenance.
- Search intent.
- Commercial relevance and rationale.
- Geography.
- Language.
- Device.
- Search engine.
- Organic-web versus local-pack classification.
- Assigned canonical landing page or `UNASSIGNED`.
- Mapping version/reference.
- Baseline rank.
- Current rank.
- Historical best **observed** rank and covered period.
- Ranking objective, explicitly not a guarantee.
- Measurement date, source, settings and observation depth.
- Cohort version.
- Availability and limitations.

Classification may remain `UNDECIDED` during research. Candidate inclusion does not make a term primary.

Changing exact query or measurement geography/device/engine/result type requires explicit versioning or a new measurement configuration. Do not mix local-pack and organic-web positions.

Record `NOT OBSERVED WITHIN DEPTH` separately from `UNKNOWN` or collection failure. None becomes rank zero.

### 5.2 Owner-supplied unvalidated candidates

| Exact candidate query | Status | Volumes, competition, ranks and landing page |
|---|---|---|
| EV charger repair in Delhi NCR | Unvalidated candidate | UNKNOWN / UNASSIGNED |
| EV charger repair Delhi | Unvalidated candidate | UNKNOWN / UNASSIGNED |
| EV charger repair Noida | Unvalidated candidate | UNKNOWN / UNASSIGNED |
| EV charging station repair | Unvalidated candidate | UNKNOWN / UNASSIGNED |
| DC fast charger repair | Unvalidated candidate | UNKNOWN / UNASSIGNED |

These are not approved targeting decisions.

### 5.3 Primary commercial keyword progress

Weekly/monthly reports must show each owner-approved primary keyword’s:

- ID, query and measurement configuration.
- Objective and canonical landing assignment.
- Baseline, current and best observed rank.
- Movement from the previous comparable sample and baseline.
- Observation date, source, cohort version and availability.
- Limitations and recommended action.

Report fixed-cohort cumulative top 3/10/20 counts and denominator for primary targets, with secondary targets separately. Preserve missing terms in the cohort and record cohort changes.

GSC average position is not a substitute for exact configured keyword observations.

## 6. Measurement contracts

### 6.1 Common contract envelope

All M01–M18 retain:

1. Source/provider and property scope.
2. Collection method and tool/version.
3. Source period and timezone.
4. UTC collection timestamp and Asia/Kolkata display.
5. Filters, geography, language, device and aggregation.
6. Definition, schema and cohort version.
7. Actual source-data date, freshness and preliminary status.
8. Baseline availability and coverage.
9. Limitations and comparison method.
10. Privacy classification and safe provenance.

All baseline measurements currently remain **UNKNOWN**. M17/M18 additionally remain **OPTIONAL — NOT APPROVED**.

Proposed reporting periods:

- Complete Monday–Sunday weeks.
- Calendar months.
- Comparable rolling 28-day periods.
- YoY comparisons only where comparable history exists.

Retain native GSC daily PT boundaries and other providers’ verified timezones. Do not relabel daily source data as IST. Explain cross-source alignment limitations.

Proposed collection targets are within three business days after weekly close and five after monthly close. Provider latency and preliminary data must be flagged, not forced complete. These are proposed operating targets, not approved SLAs.

Compare consistent source, definition, cohort, filters and period. Show absolute differences; percentage change is N/A when the denominator is zero or unavailable. Do not average averages or sum nonadditive totals.

Missing information is `UNKNOWN` or `NOT AVAILABLE`, never zero.

### 6.2 M01–M16 retained

| ID / definition | Source and collection | Window, timezone and freshness | Limitations and comparison |
|---|---|---|---|
| **M01 Search impressions** | Authorized GSC Search Results export/API; defined property/Web scope and dimensions | Native daily PT; complete week/month/28 days; actual lag/preliminary flags | Query suppression, row limits and aggregation differences; identical filters and safe brand/nonbrand segmentation |
| **M02 Organic Google clicks** | Same GSC scope | Same as M01 | Not sessions or all-engine organic traffic |
| **M03 CTR** | Matching clicks ÷ impressions ×100 | Same as M01 | Recompute from totals; no mean of row CTRs; zero denominator → N/A |
| **M04 Average position** | GSC source-defined average position | Same as M01 | Not an exact Delhi keyword rank; preserve aggregation and weighting |
| **M05 Indexed/excluded URLs** | Authorized Page Indexing export, sitemap inventory and URL Inspection samples | Weekly snapshots/monthly summary; source update date and UTC extraction | Exclusions may be intentional; coverage may lag; compare consistent URL cohorts/reasons |
| **M06 Keyword rankings** | Approved provider or documented manual observations keyed to the canonical register | Weekly same configuration; UTC observation/IST display; monthly history | Engine/location/device/language/result type/depth fixed; missing collection differs from outside-depth result |
| **M07 Top 3/10/20 counts** | Derived cumulative counts from M06 | Same dated samples/cohort | Fixed denominator; primary/secondary and organic/local-pack separated; version cohort changes |
| **M08 Organic traffic** | Privacy-approved analytics exports/API using approved session/user/channel definitions | Verified source timezone; complete week/month/28 days; actual lag | Consent, blockers, bots and attribution gaps; no presumed analytics platform |
| **M09 Organic landing-page performance** | M08 grouped by canonicalized first landing page | Same as M08 | Redact query parameters; document SPA/canonical grouping; users may be nonadditive |
| **M10 Field Core Web Vitals** | CrUX/PSI field data or authorized GSC CWV, retaining URL/origin/device scope | Provider rolling window, actual update date; weekly snapshots/monthly trends | Insufficient traffic → unavailable; origin is not URL proof; overlapping windows noted |
| **M11 Mobile laboratory performance** | Controlled PSI/Lighthouse mobile runs with tool/config/network/device recorded | Audit/release checks and proposed weekly sample; at least three comparable runs, median reported | Lab is not field proof; retain LCP/CLS/TBT and approved budgets; no lab-INP claim |
| **M12 GBP visibility/actions** | Authorized eligible-profile performance export/API | Provider period/timezone/granularity; weekly only where supported; monthly summary | Not universal map rank; actions are not leads; thresholds and source delays disclosed |
| **M13 Backlinks/referring domains** | Approved link index/export; optional GSC Links snapshots; stated dedup rules | Monthly timestamped snapshot and provider index date | Incomplete/different indexes and discovery lag; compare same provider/method |
| **M14 Repair enquiries** | Authorized aggregate operational report, approved exclusions and attribution where feasible | Weekly/monthly UTC events grouped IST; extraction lag | Distinct real submissions; retries/tests/spam excluded under approved rules; clicks are separate proxies |
| **M15 Qualified repair leads** | Authorized aggregate review outcomes against owner-approved criteria | IST enquiry cohorts; pending/provisional versus mature outcomes | Qualification judgement/lag; safe aggregate reasons only; qualification definition unresolved |
| **M16 Organic conversion rates** | Attributed organic enquiries ÷ matching sessions; qualified organic leads ÷ same cohort sessions, separately | Aligned timezone/window/attribution and maturity | Unavailable without feasible linkage/denominator; never derive from GSC clicks alone |

For M10, proposed “good” field targets are LCP ≤2.5 seconds, INP ≤200 milliseconds and CLS ≤0.1 at the 75th percentile, retaining device/scope distinctions. These are proposed acceptance targets, not RushX performance claims. Revalidate guidance before implementation. [Web Vitals guidance](https://web.dev/articles/vitals)

### 6.3 Optional M17 — Converted repair customers attributable to organic acquisition

- **Status:** Optional, not approved.
- **Definition:** Distinct customers reaching an owner-approved commercial milestone attributable to organic acquisition. Signup alone does not imply conversion.
- **Source:** Authorized aggregate customer/repair outcome reporting plus demonstrated privacy-compatible attribution.
- **Collection:** Separately approved reporting process; no live query is authorized by this draft.
- **Attribution:** D04 must define model, window, channel and permitted matching. Report unmatched/unknown attribution separately.
- **Deduplication:** Count unique customers under an approved rule; separately report repeat repairs where useful. Do not confuse repair count with customer count.
- **Window/timezone:** Acquisition/enquiry cohort, UTC source events and IST reporting; retain the approved attribution window.
- **Maturity/freshness:** Weekly provisional and monthly matured reporting, with owner-defined maturation and explicit late-outcome revisions.
- **Privacy:** Customer identifiers remain in approved controlled systems; Git receives only permitted aggregates.
- **Availability:** `NOT APPROVED / UNKNOWN` until owner opt-in, definitions and demonstrated feasibility.
- **Comparison:** Same milestone, cohort, model, window and deduplication. Disclose cross-device/offline gaps and pending outcomes.
- **Dependencies:** D03–D05 and approved measurement design.
- **Acceptance:** Operational only when authorized collection and reconciliation work; not complete merely because this contract exists.

### 6.4 Optional M18 — Revenue attributable to organic acquisition

- **Status:** Optional, not approved.
- **Definition:** Revenue attributable to organic acquisition under an owner-approved finance and attribution policy.
- **Source:** Authorized aggregate finance reporting reconciled with permitted organic attribution.
- **Collection:** Separately approved aggregate reporting; no live operational/finance query authorized here.
- **Attribution:** Same documented acquisition cohort/model as M17 unless a reviewed difference is explicitly recorded.
- **Finance definition:** Specify currency, gross/net treatment, tax, discounts, cancellations, refunds and recognition timing. Distinguish receipts from recognized revenue.
- **Deduplication:** Approved source process prevents duplicate transactions/refunds, repeated repair attribution and cumulative-snapshot double counting.
- **Window/timezone:** Preserve both acquisition cohort and separately labelled revenue-recognition period; source timezone and IST presentation explicit.
- **Maturity/freshness:** Proposed monthly matured reporting; provisional amounts and late refunds use labelled revisions.
- **Privacy:** No customer-level finance exports, payment identifiers or sensitive records in Git.
- **Availability:** `NOT APPROVED / UNKNOWN` until finance definitions, separate owner opt-in and attribution feasibility are established.
- **Comparison:** Same currency, finance policy, cohort and attribution method. Unmatched revenue and partial coverage remain separate.
- **Limitations:** No fabricated attribution, revenue or ROI.
- **Dependencies:** D03–D05 and finance-definition approval.

**Qualified repair leads remain a primary business outcome whether or not M17/M18 are adopted.**

### 6.5 Updated metric coverage matrix

Workstream IDs are abbreviated SEO-NNN.

| Metric | Workstream coverage | Critical acceptance condition |
|---|---|---|
| M01 | 001, 002, 004, 006, 010, 013, 014 | Authorized matching GSC scope |
| M02 | 001, 002, 004, 006, 010, 013, 014 | Same scope; not sessions |
| M03 | 002, 004, 006, 010, 013, 014 | Matching numerator/denominator |
| M04 | 002, 004, 006, 010, 013, 014 | Correct source aggregation |
| M05 | 001, 003, 005, 007, 013, 014 | Dated intent/cohort and source access |
| M06 | 002, 004, 005, 006, 008, 010, 013, 014 | Stable keyword/configuration register |
| M07 | 002, 004, 006, 008, 010, 013, 014 | Fixed primary/secondary cohorts |
| M08 | 001, 002, 012, 013, 014 | Approved channel/source/privacy |
| M09 | 001, 002, 005, 006, 010, 012, 013, 014 | Canonical landing aggregation |
| M10 | 001, 002, 003, 013, 014 | Field coverage and scope disclosed |
| M11 | 001, 002, 003, 012, 013, 014 | Reproducible laboratory settings |
| M12 | 001, 002, 008, 013, 014 | Eligibility, ownership and availability |
| M13 | 001, 002, 011, 013, 014 | Consistent link index/method |
| M14 | 001, 002, 006, 012, 013, 014 | Approved enquiry/exclusion rules |
| M15 | 001, 002, 006, 009, 012, 013, 014 | Qualification and maturity defined |
| M16 | 002, 006, 012, 013, 014 | Feasible attribution and denominator |
| M17 | 002, 012, 013, 014 | Optional approval and feasibility |
| M18 | 002, 012, 013, 014 | Optional finance/attribution approval |

## 7. Reporting requirements

### 7.1 Initial baseline report

Include:

- Audit scope, collection dates and inspected revision/release evidence.
- Source coverage and availability for every metric.
- Public URL/template and funnel inventory.
- Technical, content, local and off-page findings.
- Candidate keyword register status and approved-cohort status.
- Risks, limitations, access gaps and next decisions.

A repository review alone must not be labelled a complete live website audit.

### 7.2 Weekly reporting

Include:

- Complete reporting period, timezone and source filters.
- Collection timestamps and actual data dates.
- Available M01–M16 and availability status for blocked sources.
- Optional M17/M18 only after approval; otherwise show `NOT APPROVED`.
- Individual primary commercial keyword progress and top 3/10/20 counts.
- Technical/index/performance regressions.
- Enquiry and qualified-lead outcomes, including maturity.
- Deployments/content/profile changes and their evidence.
- Absolute/rate comparisons, limitations, blockers and next recommended actions.

Monthly-only sources are marked not due or stale, not converted into invented weekly observations.

### 7.3 Monthly reporting

Include longer trends, comparable month/28-day/YoY views, landing pages, intent/brand/device/geography segments, qualified leads and optional approved commercial outcomes.

Include content/local/link progress, implementation history, capacity/cost information where approved, hypothesis assessment and decision requests.

Maintain historical definitions and labelled corrections. Explain inconsistent source totals rather than averaging them.

### 7.4 Implementation versus impact

For each relevant change, record:

- Exact revision/component identities and verification.
- Deployment/publication date.
- Expected mechanism and observation window.
- Comparable cohort and source definitions.
- Confounders, other releases, seasonality and attribution gaps.
- Observed results, including neutral or inconclusive outcomes.

Deployment success is not proof of business impact. Observational correlation is not automatically causation.

## 8. Sustainable monitoring design requirement

REQ-SEO-013 design must evaluate:

1. A manual reporting pilot.
2. Reuse of existing operational infrastructure and harness.
3. Limited automation where evidence justifies its cost and maintenance.

Prefer existing/free capabilities before paid subscriptions. Existing preview cron files and CI/CD workflows must not be presumed suitable or active.

No scheduler, integration, dashboard or analytics pipeline is implemented or authorized here.

### 8.1 Required design evaluation

| Capability | Design acceptance |
|---|---|
| Collection | Authorized sources, quotas, permitted scopes and safe extraction documented |
| Report generation | Weekly/monthly periods, timezone rules, completeness and partial-source behavior |
| Historical persistence | Existing `metrics/` and `reports/` conventions; permitted aggregates only |
| Retry/failure handling | Bounded retries/backoff, rate limits, failure records and safe escalation |
| Stale data | Compare both collection timestamp and actual source-data date |
| Missing periods | Reconcile expected weeks/months against completed records |
| Duplicate prevention | Idempotency keyed by report type, period, source/scope and schema/cohort version |
| Corrections | Superseding revisions with provenance; no silent history overwrite |
| Metric schemas | Versioning, compatibility, migration/recomputation and definition-change policy |
| Checkpoints | Collection, calculation, review and publication evidence in existing mechanisms |
| Manual fallback | Same definitions, provenance, deduplication and missingness rules |
| Cost/maintenance | Owner, operating effort, quotas, dependencies, security updates, cost and exit plan |

Operational validation must cover source outage, quota error, stale/partial data, missing period, duplicate/concurrent run, late revision and secret redaction.

Requirements approval accepts the need to evaluate these capabilities. Design selection, implementation and deployment remain separate gates. No automated commit, push, publication or schedule activation is authorized.

## 9. Workstream coverage matrix

Requirement numbers are abbreviated REQ-SEO-NNN.

| Parent workstream | Primary requirement | Shared coverage |
|---|---|---|
| SEO-001 Website baseline | 001 | 002, 015–018; metric availability |
| SEO-002 Measurement | 002 | 013, 015–017; M01–M16, optional M17/M18 |
| SEO-003 Technical SEO | 003 | 001, 005, 007, 017; M05/M10/M11 |
| SEO-004 Keywords/competitors | 004 | Register, 001, 016, 018; M01–M07 |
| SEO-005 Architecture/mapping | 005 | 003/004/007 coordination; mapping/register |
| SEO-006 On-page/commercial | 006 | 005, 009, 017/018; landing/lead outcomes |
| SEO-007 Crawl/index/discovery | 007 | 001–003/005 coordination; M05 |
| SEO-008 Local/GBP | 008 | 004, 009, 016/018; M06/M07/M12 |
| SEO-009 Trust/E-E-A-T signals | 009 | 016–018; claim evidence |
| SEO-010 Content/topical authority | 010 | 004–007, 009, 015–018 |
| SEO-011 Backlinks/off-page | 011 | 004, 008/009 coordination, 016/018; M13 |
| SEO-012 Conversion | 012 | 002, 006, 016/017; M08/M09/M14–M16; optional M17/M18 |
| SEO-013 Monitoring/reporting | 013 | Sections 6–8, all metric availability and governance |
| SEO-014 Optimization | 014 | 013, 015–018; evidence-based decisions |

Relationships in this coverage matrix do not add hard-prerequisite edges.

## 10. Owner decision register

**All defaults are recommendations, not owner approvals.**

Requirements-scope approval may explicitly defer operational decisions. Each deferral must identify its blocked activity, mandatory stage and next action.

### D01 — Business scope

- **Question:** Which equipment/services and Delhi NCR locations can RushX actually accept, with what exclusions and logistics?
- **Recommended default:** Retain evidence-backed current repair scope and Delhi NCR focus; confirm a factual service matrix before approving targets/pages.
- **Alternatives:** Narrow service/area scope; later evidence-backed expansion.
- **Consequences:** Changes keywords, qualification, pages and claims.
- **Mandatory by:** Primary-target approval, commercial design or local claims.
- **Safe while unresolved:** Public inventory, technical audit and explicitly unvalidated candidate research.

### D02 — Source access and tools

- **Question:** Which GSC, analytics, GBP and research accounts exist, who owns them, and what read-only access is authorized?
- **Recommended default:** Inventory existing/free GSC, PSI/CrUX, eligible existing GBP and documented manual samples first. No new tracker.
- **Alternatives:** Authorized existing paid tools; separately approved subscriptions/integrations.
- **Consequences:** Missing sources limit measurement; paid tools add cost and maintenance.
- **Mandatory by:** Private collection; tool choice before measurement design approval.
- **Safe while unresolved:** Public audit, metric/template drafting and access questions without credentials.

### D03 — Enquiry, qualification and optional customer outcomes

- **Question:** What counts as an enquiry, qualified lead and optional converted customer; how are retries, spam, tests and pending outcomes handled?
- **Recommended default:** Distinct real submitted repairs; propose owner-reviewed serviceable intent for qualification; pending separately; M17/M18 disabled.
- **Alternatives:** Stricter technical-acceptance qualification; paid/completed milestone for optional conversion.
- **Consequences:** Changes counts, maturity and comparability.
- **Mandatory by:** Lead measurement operational acceptance and CRO success criteria; optional conversion definition before M17.
- **Safe while unresolved:** Funnel inspection, synthetic scenarios and provisional taxonomy.

### D04 — Attribution

- **Question:** Which channel definitions, attribution model/window and consent-safe matching are permitted, including calls, WhatsApp and offline outcomes?
- **Recommended default:** Use an existing supported model only after feasibility/privacy review; otherwise attribution is `NOT AVAILABLE`.
- **Alternatives:** Approved first/last-touch model or separately reviewed new collection.
- **Consequences:** Different coverage and comparability; no retrospective attribution invention.
- **Mandatory by:** Attribution design approval, linked collection, M16 or optional M17/M18.
- **Safe while unresolved:** GSC analysis, unattributed definitions and feasibility proposals without live queries.

### D05 — Data governance

- **Question:** Which aggregates may be stored, where may private evidence reside, and what access, retention and small-cell controls apply?
- **Recommended default:** No sensitive Git exports; use existing approved controlled storage; suppress uncertain/sensitive cells pending policy.
- **Alternatives:** Explicit approved anonymization/retention thresholds and secure storage choices.
- **Consequences:** May limit reporting detail; protects customer information.
- **Mandatory by:** Relevant private/sensitive collection, persistence or new tracking design.
- **Safe while unresolved:** Public facts, nonsensitive templates and classification work.

### D06 — Audiences and keyword cohorts

- **Question:** Which NCR subareas, languages, devices and commercial candidates should research prioritize?
- **Recommended default:** Research Delhi NCR, initially English candidates, with exact locations and mobile/desktop samples separate; no targeting commitment.
- **Alternatives:** Owner-prioritized cities/languages or later expansion.
- **Consequences:** Changes cohorts, research effort and page needs.
- **Mandatory by:** Fixed primary-cohort approval and audience-specific design.
- **Safe while unresolved:** Exploratory candidate research labelled unapproved.

### D07 — Editorial and claim verification

- **Question:** Who verifies technical claims, reviews copy and approves photographs, case studies, contact facts and permissions?
- **Recommended default:** Owner nominates a competent technical reviewer; preserve qualified claims and labelled illustrative assets.
- **Alternatives:** Approved specialist reviewer or reduced evidence-backed publishing scope.
- **Consequences:** Unsupported claims block publishing; capacity limits cadence.
- **Mandatory by:** Commercial/editorial design approval or new public claims.
- **Safe while unresolved:** Claims inventory, research and unreviewed briefs.

### D08 — GBP eligibility and facts

- **Question:** Is RushX eligible, who owns any profile, and what address/service model, hours and categories are evidenced?
- **Recommended default:** Eligibility/existing-profile audit first; no edits until confirmed.
- **Alternatives:** Evidence-backed eligible storefront/hybrid/service-area model; no profile if ineligible.
- **Consequences:** Local implementation may remain blocked.
- **Mandatory by:** GBP design approval or profile/account actions.
- **Safe while unresolved:** Public listing research and eligibility questions.

### D09 — Capacity, budget and maintenance

- **Question:** Who owns reporting/content/maintenance, what resources are available, and what publication/outreach permissions exist?
- **Recommended default:** Existing/free tools, manual reporting pilot and named owner; automate only when justified.
- **Alternatives:** Approved automation or paid tools with a budget and exit plan.
- **Consequences:** Determines sustainable cadence, operating cost and maintenance.
- **Mandatory by:** Strategy capacity/cost commitments or monitoring design approval; separate authorization before spend/outreach.
- **Safe while unresolved:** Research, templates and cost/options evaluation.

### D10 — Targets and escalation

- **Question:** What baseline-informed targets, review cadence, thresholds and response owner are acceptable?
- **Recommended default:** Qualified leads primary; fixed-primary-keyword progress diagnostic; no numerical promises. Propose weekly review/monthly trends after baseline.
- **Alternatives:** Approved measurable improvement targets/timeframes and stricter alerts.
- **Consequences:** Determines assessment and escalation; insufficient data may prevent conclusions.
- **Mandatory by:** Strategy KPI approval, alert activation or evaluating performance against targets.
- **Safe while unresolved:** Baseline research, availability reports and target options.

## 11. Acceptance process and remaining blockers

### 11.1 Requirements acceptance

1. Independent reviewer checks this revision’s scope, typed dependencies, lifecycle stages, register, metrics, privacy and coverage.
2. Owner accepts or revises requirements scope explicitly.
3. D01–D10 may be resolved or explicitly deferred with blocked stages recorded.
4. Only separately authorized persistence places requirements in a new branch/PR under existing conventions.
5. Do not add requirements to discovery PR #86.
6. Master strategy design and executable tasks remain later separately authorized stages.

### 11.2 Research and operational acceptance

- Authorized read-only research can proceed within its specific scope without waiting for SEO implementation.
- RC needs reproducible evidence and explicit missingness.
- DA needs documented design and unresolved decisions affecting that design resolved or blocked.
- IC requires approved tasks.
- VP requires actual checks, not documentary claims.
- DV requires authorized live verification.
- BM requires adequate comparable and mature observations; neutral results are valid.

### 11.3 Remaining blockers and risks

- Independent review and separate merge authorization for this persistence PR; requirements-scope approval itself is complete.
- Source ownership/access and owner decisions at their mandatory stages.
- Attribution feasibility, especially cross-device/offline outcomes.
- Insufficient field traffic or keyword observations.
- Privacy restrictions limiting granularity.
- Reporting ownership, quota, cost and maintenance constraints.
- Cohort/definition changes invalidating comparisons.
- SERP variability, seasonality and concurrent releases.
- No guaranteed ranking, enquiry or revenue improvement.

## 12. Remediation matrix and changes from revision 1

| Finding | Revision 2 remediation | Verification/residual |
|---|---|---|
| **F-001 — Circular dependencies** | All 18 relationships typed; evidence DAG separated from coordination/governance/implementation gates | Original cyclic group identified; revised graph and published ordering programmatically checked acyclic. Future tasks require their own DAG. |
| **F-002 — Lifecycle gates** | Seven explicit gates, requirement-specific stage assignments, partial/N/A rules and read-only research allowance | Documentation and operational completion cannot be treated as equivalent. |
| **F-003 — Keyword register** | Canonical versioned register, complete fields, primary-target approval and per-keyword reporting | Candidate list remains unvalidated; no ranks, volumes, competition or assignments invented. |
| **F-004 — Commercial outcomes** | Optional M17/M18 with attribution, deduplication, maturity, privacy and finance definitions | Separate opt-in and demonstrated feasibility required; no live query; qualified leads remain primary. |
| **F-005 — Recurring monitoring** | Design must evaluate collection, reporting, history, retries, freshness, missing periods, duplication, schemas, provenance, fallback and cost | Evaluation only; no scheduler, integration, dashboard or pipeline created. |
| **Owner decision process** | D01–D10 retain IDs and add question, default, alternatives, consequences, mandatory stage and safe parallel work | Defaults unapproved; staged deferral allowed; existing/free tools preferred. |

All 18 requirement IDs and M01–M16 identities are preserved. No fundamental scope rewrite was performed.

The material changes are typed dependencies, explicit lifecycle gates, primary commercial keyword tracking, optional customer/revenue measurement, sustainable monitoring design evaluation and a stage-aware owner decision register.

## 13. Sources and provenance

Repository observations retain their historical inspected revision. External references inform proposed controls; they are not evidence of RushX compliance, performance, rankings or account configuration.

- **V — Repository:** [revision-specific source tree](https://github.com/izafar22/voltx/tree/8cf7cb8ac837b658bfd6dc9746d909705f2ad783), [discovery PR #86](https://github.com/izafar22/voltx/pull/86).
- **G1:** [Google Search Essentials](https://developers.google.com/search/docs/essentials).
- **G2:** [Google Search spam policies](https://developers.google.com/search/docs/essentials/spam-policies).
- **G3:** [Search Console performance reporting](https://support.google.com/webmasters/answer/7576553/performance-report-search), [metric definitions](https://support.google.com/webmasters/answer/7042828), [timezone discrepancies](https://support.google.com/webmasters/answer/17010575).
- **G4:** [Search Console preliminary data](https://support.google.com/webmasters/answer/17011364).
- **G5:** [Web Vitals](https://web.dev/articles/vitals), [threshold methodology](https://web.dev/articles/defining-core-web-vitals-thresholds).
- **G6:** [GBP eligibility](https://support.google.com/business/answer/13763036), [representing your business](https://support.google.com/business/answer/3038177).

Primary references were consulted during preparation of revision 1 on 28 November 2026. Product-specific guidance must be revalidated before execution.

## 14. Approval, persistence checkpoint and next safe action

Revision 2 requirements scope: **independent PASS and owner-approved on 28 November 2026**. Approval provenance is the owner's explicit “SEO-000.03 — Requirements Approval and Canonical Persistence” instruction in this chat, after review of the complete revision 2 response. All findings F-001–F-005 were reported resolved. The source is an owner-relayed independent review, not an automated agent self-approval or a GitHub approval review.

D01–D10 are explicitly **DEFERRED** until their documented mandatory stages unless separately supported by explicit owner approval. No recommended default has been converted into an operational decision. Delhi NCR remains the initial acquisition market; prefer existing/free tools. M17/M18 remain **OPTIONAL — DISABLED — SEPARATE APPROVAL REQUIRED**.

Requirements scope approval (RA) is recorded. This document's canonical persistence is proposed through a draft PR; merge acceptance is separate. RC, DA, IC, VP, DV and BM for operational SEO work are not claimed passed. Documentation verification is not operational SEO validation.

### Integration reconciliation

- Original inspected integration SHA: `8cf7cb8ac837b658bfd6dc9746d909705f2ad783`.
- Current fetched integration baseline at branch creation: `52dcbc9ea64a05000b58c3dc412a74a36e27f3bf`.
- Reconciliation date: 28 November 2026, Asia/Kolkata.
- Discovery [PR #86](https://github.com/izafar22/voltx/pull/86) was merged on 28 November 2026 at 15:57:47 UTC (21:27:47 IST), merge commit `52dcbc9ea64a05000b58c3dc412a74a36e27f3bf`. This persistence task did not perform that merge.
- The intervening diff only adds the discovery document and its registry/progress/handover references. No application code, CMS, SEO functionality, deployment workflow or policy changed in that interval. No approved requirement is invalidated.
- The original approved review text was recovered from the complete prior assistant response in this chat, not the different expanded working artifact. Requirement bodies, dependency graph/order, metric identities, lifecycle gates, keyword register, owner decision register, privacy controls, coverage and remediation evidence are preserved. Only approval/status/next-action wording and this dated checkpoint are updated.
- The separately owner-approved permanent branching policy is maintained in [the canonical workflow rules](../../context/ai-workflow-rules.md#2-branch-discipline), referenced by AGENTS.md; its full policy text is not duplicated here.

Remaining blockers: persistence PR review, exact-head CI and separate owner merge authorization; deferred decisions and data/access feasibility at their respective mandatory operational stages. Current risks remain those in section 11.3. No master strategy or SEO implementation has started.

Next safe action: independently review the documentation-only persistence PR, including approval provenance and the separately authorized workflow policy update. Resolve review findings and obtain separate merge authorization. Do not start SEO-000.04/master strategy or SEO-001–SEO-014 execution, collect private data, configure accounts, publish, conduct outreach or deploy without separate authorization.

### Documentation verification for canonical persistence

Executed on 28 November 2026 before commit:

- `python3 /tmp/check-rushx-seo-persistence.py` — passed. This one-off documentation check compared the requirements/keyword/metric/monitoring/coverage/decision sections, hard-prerequisite graph/order, lifecycle gates and remediation/source sections verbatim against the approved chat response. It independently extracted all 18 hard-prerequisite declarations, checked acyclicity and the published topological order, 14 workstreams, M01–M18, seven gates and D01–D10. It also checked the exact six-Markdown-file allowlist, 48 relative/pinned reference occurrences, unrelated progress preservation and original customer-profile checkout branch/HEAD/status/binary-diff fingerprint.
- Approved chat document SHA-256 before status/checkpoint edits: `31e0fc515b9a6a20f16c7795406b52b4a8967534293c8e07faa4ca8fe490a0e6`.
- The initial staged whitespace check caught three Markdown hard-break trailing spaces in the copied approval header. These were removed in a follow-up documentation commit; `git diff --check 52dcbc9ea64a05000b58c3dc412a74a36e27f3bf` then passed across the complete change. Added text was reviewed for secrets, customer PII and sensitive exports; no analytics data or customer records are included.
- No dedicated repository Markdown/link-check command was identified in the inspected workflows/scripts. The temporary verification script is not a new committed harness or task tracker.
- Application/backend/frontend/browser/deployment tests were not run locally for these documentation-only changes. Exact-head CI and PR base/review status are reported in the persistence PR; no operational acceptance is implied.
