# RushX SEO execution task plan

Revision: 1. Status: **OWNER ACCEPTED TASK PLAN FOR INITIAL PUBLIC TRANCHE; LATER EXECUTION GATED**.
Prepared 2026-11-29 (Asia/Kolkata) from [approved requirements](requirements.md) and the [strategy/design](design.md).

## Authority and activation

The owner said “ok lets move ahead to the next stage” after the concrete strategy review packet. This is recorded as acceptance of strategy direction for task planning and authorization to prepare this backlog. Subsequent owner “ok proceed” accepted this task plan for the initial public-only T001–T004 tranche; see validation.md for provenance. It is not approval of unresolved operational defaults, merge, publication, accounts, private collection, code implementation or deployment. Independent strategy review has not been supplied. PR #89 is still open; no merge is performed here.

Parent IDs SEO-001–SEO-014 remain workstreams. SEO-T001–SEO-T026 below are proposed executable tickets. Requirements evidence dependencies are not copied as full-workstream completion blockers. Hard task edges below are independently checked acyclic. T001–T004 now record scoped completion; T004 is the owner-fact intake, not independent capability/profile verification. T005 is IN_PROGRESS after authenticated access and T006 IN_PROGRESS following owner continuation; T007/T008 are DONE for research/assessment; T009/T010 are IN_PROGRESS on proposals; T012 is IN_PROGRESS on its satisfied T003/T004 prerequisites; other tasks remain PLANNED and unactivated; external gates may block activation without blocking authorized independent work.

## Owners, states and evidence rules

Roles below are proposed; no unnamed operator/reviewer is assumed available. Owner confirms capacity and any delegated authority before activation. Use existing statuses PLANNED / IN_PROGRESS / BLOCKED / DONE / PARKED. Record blocked reason, responsible role, missing input, next action and last check date; do not claim DONE from a draft artifact. Preserve RA/RC/DA/IC/VP/DV/BM distinctions from requirements. Evidence targets are future populated files/sections, not files created now. No second tracker or state engine.

D01–D10 remain deferred except the owner-confirmed category/shop/pickup/Delhi NCR/workflow facts in design section 2. The owner has supplied public address/visits, shop-hour window, 24/7 website availability, technical-reviewer nomination and GSC/GBP access (design section 2). The owner also confirmed daily shop opening and free Delhi NCR pickup. Exact property/profile and agent access, appointment/handling/scheduling/holiday exceptions, qualification/attribution and other detailed decisions remain unresolved where applicable. M17/M18 remain optional and disabled. Relative days are planning windows, not calendar commitments or automatic future work. Day 1 starts only after plan/scope activation, not this document commit.

## Sequence and hard dependencies

| Task | Deliverable | Hard predecessors | Proposed days | Status |
|---|---|---|---|---|
| SEO-T001 | Plan activation and execution checkpoint | — | 1 | DONE |
| SEO-T002 | Public URL, rendering and funnel baseline | SEO-T001 | 1–3 | DONE |
| SEO-T003 | Source access inventory and privacy classification | SEO-T001 | 1–3 | DONE |
| SEO-T004 | Business facts and reviewer confirmation | SEO-T001 | 1–3 | DONE |
| SEO-T005 | Authorized GSC indexing and search baseline | SEO-T003 | 2–5 | IN_PROGRESS |
| SEO-T006 | Mobile and performance baseline | SEO-T002 | 2–5 | IN_PROGRESS |
| SEO-T007 | Keyword, intent and competitor research | SEO-T002, SEO-T004 | 4–7 | DONE |
| SEO-T008 | Trust and claims evidence assessment | SEO-T002, SEO-T004 | 4–7 | DONE |
| SEO-T009 | Primary keyword register and rank protocol | SEO-T007 | 6–10 | IN_PROGRESS |
| SEO-T010 | Canonical page mapping and research-backed design checkpoint | SEO-T007, SEO-T008 | 8–10 | IN_PROGRESS |
| SEO-T011 | Prioritized findings and scoped change selection | SEO-T002, SEO-T006, SEO-T010 | 8–14 | IN_PROGRESS (copy subset selected; technical gaps open) |
| SEO-T012 | Enquiry qualification and attribution design | SEO-T003, SEO-T004 | 4–10 | IN_PROGRESS |
| SEO-T013 | Commercial page copy and UX specifications | SEO-T010, SEO-T008 | 8–14 | IN_PROGRESS (home/services accepted; broader copy pending) |
| SEO-T014 | Repair-focused editorial briefs | SEO-T007, SEO-T010, SEO-T008 | 8–14 | IN_PROGRESS (selected draft briefs) |
| SEO-T015 | Local eligibility and presence plan | SEO-T004, SEO-T008 | 8–14 | IN_PROGRESS |
| SEO-T016 | Legitimate link and citation opportunity research | SEO-T007, SEO-T008 | 10–20 | PLANNED |
| SEO-T017 | Selected technical changes | SEO-T011 | 15–21 conditional | IN_PROGRESS (owner-selected favicon only) |
| SEO-T018 | Approved commercial page implementation | SEO-T013, SEO-T011 | 15–21 conditional | DONE (selected copy; production verified) |
| SEO-T019 | Approved editorial implementation | SEO-T014 | 15–26 conditional | PLANNED |
| SEO-T020 | Authorized local presence changes | SEO-T015 | 22–26 conditional | IN_PROGRESS (hours only) |
| SEO-T021 | Approved conversion/measurement pilot | SEO-T012, SEO-T013 | 22–26 conditional | PLANNED |
| SEO-T022 | Selected release and live verification | SEO-T011 | 15–26 conditional | DONE (selected T018 production release) |
| SEO-T023 | Manual weekly reports and checkpoint reconciliation | SEO-T002, SEO-T003 | weekly after activation | IN_PROGRESS |
| SEO-T024 | Sustainable monitoring design and manual fallback | SEO-T003, SEO-T023 | 10–26 | PLANNED |
| SEO-T025 | Monthly evidence and commercial outcome review | SEO-T023 | 27–30 | PLANNED |
| SEO-T026 | Next-cycle prioritization and handoff | SEO-T025 | 30 | PLANNED |

One valid topological order is SEO-T001 through SEO-T026 in numeric order. Proposed day windows allow independent tracks to run concurrently; they do not override prerequisites or approvals.

### Conditional selected-release dependencies

T022 additionally requires the exact selected predecessor set drawn from T017/T018/T019/T020/T021 (as applicable) to be recorded before release. All selected tasks must have applicable IC/VP and authorization. An empty or unrecorded selection blocks release. These candidate predecessors are all earlier IDs and do not depend on T022; adding any new dependency requires a fresh DAG check. Unselected changes do not block a selected release. A CMS/profile publication performed within an authorized specialist task records its own DV; T022 applies when a paired app release is needed.

## Task acceptance records

### SEO-T001 — Plan activation and execution checkpoint
- Status: DONE. Proposed role(s): Owner: approve plan/scope; Codex: maintain checkpoint.
- Requirements: REQ-SEO-015–018.
- Hard predecessors: None.
- External gates: Task-plan approval; explicitly scoped execution authorization.
- Work: Record approved plan revision, permitted first tranche, reviewers/available capacity and a relative Day 1. List deferred decisions and allowed independent work; do not start a calendar clock or scheduler from drafting.
- Acceptance: An independent session identifies active task, scope, dependencies, approvals and next action; no operational task is marked done from plan preparation.
- Evidence: tasks.md execution checkpoint and validation.md approval record when authorized.

Scoped completion/evidence: [validation.md](validation.md); completion does not establish later operational gates.

### SEO-T002 — Public URL, rendering and funnel baseline
- Status: DONE. Proposed role(s): Codex analyst; owner validates business assumptions.
- Requirements: REQ-SEO-001/003/007/012.
- Hard predecessors: SEO-T001.
- External gates: Scoped read-only baseline authorization; no production submissions.
- Work: Inspect representative home/services/how-it-works/about/FAQ, Studio and privacy URLs. Record HTTP/redirect/canonical/index directives, initial versus rendered content, links and read-only enquiry journey; inspect sitemap/robots and genuine unknown routes. Do not submit repairs, login or send messages.
- Acceptance: Dated inventory/findings identify URL, method, raw/rendered distinction, confidence and reproducible evidence. Private-source coverage is UNKNOWN where inaccessible; no index count inferred from site search.
- Evidence: baseline-audit.md and technical-findings.md; validation.md evidence index.

Scoped completion/evidence: [validation.md](validation.md); completion does not establish later operational gates.

### SEO-T003 — Source access inventory and privacy classification
- Status: DONE. Proposed role(s): Owner: authorize access/data rules; Codex: document.
- Requirements: REQ-SEO-002/013/016.
- Hard predecessors: SEO-T001.
- External gates: D02/D05 before private collection or storage.
- Work: Inventory GSC/analytics/GBP availability without credentials; define permitted public evidence, safe aggregate handling and private-reference boundaries. Existing/free tools first. Record unavailable sources and owner/action.
- Acceptance: All M01–M18 availability is explicit; M17/M18 disabled. No tracker/configuration, sensitive export, personal URL/query or credential enters Git. Public evidence can proceed while private sources are blocked.
- Evidence: validation.md source capability/privacy sections; metric definitions when populated.

Scoped completion/evidence: [validation.md](validation.md); completion does not establish later operational gates.

### SEO-T004 — Business facts and reviewer confirmation
- Status: DONE. Proposed role(s): Owner: facts/reviewer; Codex: safe claims inventory.
- Requirements: REQ-SEO-006/008/009/018.
- Hard predecessors: SEO-T001.
- External gates: D01/D07/D08 facts and permissions; no inferred address.
- Work: Confirm public shop details/visitation/hours, pickup terms/areas, supported charger distinctions, permitted real evidence and technical reviewer. Preserve owner-confirmed vehicle categories/Delhi NCR/WhatsApp workflow as owner-reported.
- Acceptance: Each claim is confirmed, qualified or UNKNOWN with provenance; no universal repair guarantee, unsupported pickup terms, all-brand authorization or GBP eligibility inferred. Free Delhi NCR pickup is explicitly owner-confirmed, not inferred. Missing facts block affected claims only.
- Evidence: design.md owner-input/decision references and supporting claims research when populated.

Completed owner-fact intake on 2026-11-29: category/shop/address/visits, daily 08:00–22:00 shop hours, 24/7 website availability, free Delhi NCR pickup, owner technical-reviewer nomination and owner GSC/GBP access. Remaining case/technical review, profile verification, agent access and specific handling/timing/holiday exceptions are UNKNOWN or separate downstream gates, not fabricated facts. Evidence: [validation.md](validation.md).

### SEO-T005 — Authorized GSC indexing and search baseline
- Status: IN_PROGRESS (2026-11-29: authenticated domain access and sampled index/search evidence verified; safe private baseline retention/window and remaining coverage outstanding). Proposed role(s): Owner: access; Codex: approved read-only analysis.
- Requirements: REQ-SEO-001/002/007/013.
- Hard predecessors: SEO-T003.
- External gates: Read-only GSC authorization and permitted aggregate extraction; no account setup/submission.
- Work: Inspect available performance/page-indexing/URL Inspection evidence for representative URLs, preserving source dates/PT scope. Separate indexed and live-test results; do not request indexing or change settings.
- Acceptance: Source/property/window/filter/availability documented; M01–M05 baseline is reproducible or blocked, never invented. Google rendering findings distinguish URL eligibility from commercial rankings.
- Evidence: baseline-audit.md; safe metrics snapshot and validation.md.

### SEO-T006 — Mobile and performance baseline
- Status: IN_PROGRESS (2026-11-29: partial home/services PSI evidence; independent three-run median and remaining coverage outstanding). Proposed role(s): Codex analyst.
- Requirements: REQ-SEO-001/003.
- Hard predecessors: SEO-T002.
- External gates: Public-only measurement scope; no installed tracking.
- Work: Measure representative templates with existing/free public tools, repeat controlled mobile lab samples, record versions/settings and field coverage. Keep historical snapshots separate from current tests.
- Acceptance: M10/M11 disclose URL/origin/device scope, median comparable lab runs and field missingness; no lab INP or estimated field success. Findings have source-specific acceptance targets.
- Evidence: technical-findings.md and validation.md; safe performance aggregates.

### SEO-T007 — Keyword, intent and competitor research
- Status: DONE for candidate research (2026-11-29: source/intent/settings/unknowns recorded; controlled ranks and cohort approval belong to T009, not research completion). Proposed role(s): Codex researcher; owner confirms service relevance.
- Requirements: REQ-SEO-004.
- Hard predecessors: SEO-T002, SEO-T004.
- External gates: D01/D06 before target approval; evidence tool permissions.
- Work: Research e-rickshaw/scooter/car/truck charger demand, repair/service versus battery/vehicle/installation intent, Delhi NCR settings and actual SERP competitors. Use available GSC evidence only if T005 is permitted; otherwise mark that source absent.
- Acceptance: Candidate queries have intent/commercial rationale, geography/language/device/result-type, dated sources and uncertainty; no invented volumes/difficulty or approved targeting status.
- Evidence: keyword-research.csv and competitor-analysis.md when populated.

### SEO-T008 — Trust and claims evidence assessment
- Status: DONE for claims assessment (2026-11-29: all claims classified; case/images deferred and excluded. Specific future copy/case review remains a publication gate). Proposed role(s): Owner/technical reviewer: evidence; Codex: inventory.
- Requirements: REQ-SEO-009/018.
- Hard predecessors: SEO-T002, SEO-T004.
- External gates: D07 permissions and technical review; no customer PII.
- Work: Assess process transparency, genuine reviewer/capability evidence, case-study availability, illustrative-image disclosures and public business consistency. No new facilities/qualification/test-result claims.
- Acceptance: Evidence-backed versus owner-reported versus unknown claims are labelled; permitted case material is redacted and technically reviewed before any brief uses it.
- Evidence: [trust-claims-assessment.md](trust-claims-assessment.md) and validation.md.

### SEO-T009 — Primary keyword register and rank protocol
- Status: IN_PROGRESS (2026-11-29: protocol/cohort proposal; owner approved five-query primary-v1; reproducible rank configuration pending). Proposed role(s): Owner: approve cohort/objectives; Codex: register.
- Requirements: REQ-SEO-002/004/013.
- Hard predecessors: SEO-T007.
- External gates: D02/D06/D10 and fixed-cohort approval before target measurement claims.
- Work: Define stable query/config IDs and all required register fields; propose primary/secondary set for owner review. Link safe rank observations, cohort version, depth, landing reference and availability.
- Acceptance: Owner decision/provenance recorded before calling a term primary. Baseline/current/best are derived from same-config history; organic/local-pack separate; unknown versus outside-depth distinguished.
- Evidence: keyword-research.csv, metrics rank observations and approved mapping references. Preparatory [rank-measurement-protocol.md](rank-measurement-protocol.md) is unapproved; T009 is IN_PROGRESS.

### SEO-T010 — Canonical page mapping and research-backed design checkpoint
- Status: IN_PROGRESS (2026-11-29: candidate-only draft map prepared; target/mapping review pending). Proposed role(s): Codex: mapping; owner/reviewer: design decisions.
- Requirements: REQ-SEO-005/006/007.
- Hard predecessors: SEO-T007, SEO-T008.
- External gates: D01/D07 and reviewed clusters; new routes/architecture require design review.
- Work: Map clusters to existing pages first, identify gaps/cannibalization and one canonical assignment source. Reassess technical route/index feasibility with T002 findings, not a requirement completion cycle.
- Acceptance: Mapping has rationale, unique value and deferred gaps; primary assignments require T009 cohort approval. Any proposed new service/city page has distinct evidence and no doorway duplication.
- Evidence: keyword-page-map.csv and design.md reviewed decisions.

### SEO-T011 — Prioritized findings and scoped change selection
- Status: PLANNED. Proposed role(s): Owner: select scope; Codex: effort/risk/dependencies.
- Requirements: REQ-SEO-003/005/014/017.
- Hard predecessors: SEO-T002, SEO-T006, SEO-T010.
- External gates: Reviewed design for affected changes; no silent strategy changes.
- Work: Prioritize actual indexability/protected-flow/usable-content blockers, then commercially relevant opportunities. Define exact before/after acceptance, affected components, baseline and rollback for the selected tranche.
- Acceptance: Owner-selected change scope and dependencies recorded, including joint 003/005/007 decisions where relevant. Assumptions and deviations need evidence and owner decision; no broad redesign.
- Evidence: tasks.md selected tranche; technical-findings.md; validation.md.

### SEO-T012 — Enquiry qualification and attribution design
- Status: IN_PROGRESS (2026-11-29: owner qualification definition approved; source feasibility/design in design.md section 13; D04/D05 and detailed operational rules pending). Proposed role(s): Owner: definitions/privacy; Codex: feasible design.
- Requirements: REQ-SEO-002/012/013/016.
- Hard predecessors: SEO-T003, SEO-T004.
- External gates: D03–D05; no production data query or tracking changes.
- Work: Propose submitted-enquiry/qualified-lead definitions, test/spam/retry exclusions, pending/maturity rules, organic attribution and source availability. No inferred linkage from GSC clicks.
- Acceptance: Definitions/model/window/privacy approved before operational metrics; infeasible attribution stays NOT AVAILABLE. M17/M18 optional/disabled; no lead database or new tracker implied.
- Evidence: design.md measurement decisions and populated metrics definitions.

### SEO-T013 — Commercial page copy and UX specifications
- Status: PLANNED. Proposed role(s): Codex: draft; owner/technical reviewer: approve claims.
- Requirements: REQ-SEO-006/009/012.
- Hard predecessors: SEO-T010, SEO-T008.
- External gates: Relevant D01/D07 facts and mapping review.
- Work: Draft home/services/process/about/FAQ changes using owner category/pickup/workflow facts and current technical contracts; mark unresolved pickup/address/fees explicitly. Reuse existing CTA and sign-in journey.
- Acceptance: Exact copy/metadata/links/CTA acceptance reviewed; no unsupported rating/brand/turnaround/warranty/repairability claim. This task ends with reviewable copy, not publication.
- Evidence: supporting populated commercial brief; design.md approval reference.

### SEO-T014 — Repair-focused editorial briefs
- Status: IN_PROGRESS (three selected draft briefs; technical/page review pending). Proposed role(s): Codex: briefs; technical reviewer/owner: approve.
- Requirements: REQ-SEO-010.
- Hard predecessors: SEO-T007, SEO-T010, SEO-T008.
- External gates: D07 reviewer and D09 capacity before committed cadence.
- Work: Prepare safe charger-fault intake and repair-versus-replacement briefs, assess existing article reuse, include audience/intent/sources/reviewer/canonical/link/CTA and refresh rule.
- Acceptance: No mass page quota, unsafe DIY advice, copied content or invented real repairs. Update/consolidation recommendations are evidence-based; no unapproved deletion/noindex.
- Evidence: content-strategy.md or populated editorial briefs.

### SEO-T015 — Local eligibility and presence plan
- Status: IN_PROGRESS (2026-11-29: local-seo.md prepared; actual profile/signage/staffing evidence pending). Proposed role(s): Owner: facts/account; Codex: read-only plan.
- Requirements: REQ-SEO-008.
- Hard predecessors: SEO-T004, SEO-T008.
- External gates: D08 ownership/eligibility; no profile edits.
- Work: Review actual shop/visit/pickup model and existing public citations. If authorized, inspect existing GBP read-only; propose accurate category/hours/contact consistency and neutral genuine-review process.
- Acceptance: Eligible profile type is evidence-backed or unresolved; no virtual address/fake review/incentive/review gating. Ineligibility does not block organic page work.
- Evidence: local-seo.md; validation.md source/eligibility evidence.

### SEO-T016 — Legitimate link and citation opportunity research
- Status: IN_PROGRESS (2026-11-30 initial evidence/candidate evaluation; link baseline and prospect validation pending). Proposed role(s): Codex researcher; owner reviews cost/outreach.
- Requirements: REQ-SEO-011.
- Hard predecessors: SEO-T007, SEO-T008.
- External gates: D09; research only, no messages/spend/placements.
- Work: Inventory real relevant business/installer/operator references and opportunities, with source, audience fit, editorial purpose, risk and any cost/disclosure. Paid tools require approval.
- Acceptance: No spam/network/purchased-ranking links, automated submissions or fabricated endorsements; opportunities remain uncontacted until specific authorization.
- Evidence: backlink-strategy.md and safe reference inventory.

### SEO-T017 — Selected technical changes
- Status: PLANNED. Proposed role(s): Codex engineer; owner approves scope.
- Requirements: REQ-SEO-003/007/017.
- Hard predecessors: SEO-T011.
- External gates: Task-plan plus exact implementation-scope approval; relevant route/index/routing design; operational runbooks before hosting changes.
- Work: Implement only selected verified technical corrections in isolated branches from latest origin/repair-mvp. Extend existing metadata/CMS/sitemap/route mechanisms and relevant regression tests.
- Acceptance: Applicable exact-head tests/build/browser/security negatives pass; diff and rollback reviewed; no unrelated application/parked-flow change. Completion is IC/VP, not production DV.
- Evidence: implementation PRs to repair-mvp and validation.md commands/results.

### SEO-T018 — Approved commercial page implementation
- Status: DONE for selected copy; production release 1.4.1 verified on 2026-11-29; see validation.md. Proposed role(s): Codex engineer; owner/technical reviewer approve copy.
- Requirements: REQ-SEO-006/012/017.
- Hard predecessors: SEO-T013, SEO-T011.
- External gates: Exact copy/design/task scope approval and evidence-backed claims.
- Work: Implement approved page/copy/navigation changes in existing public components/tokens; preserve sign-in, forms, theme, mobile and accessibility. No new enquiry framework.
- Acceptance: Approved content/metadata/canonical/internal links checked; relevant frontend/build/browser and protected-flow tests pass at exact head; no publication or traffic success inferred.
- Evidence: implementation PR and validation.md evidence.

### SEO-T019 — Approved editorial implementation
- Status: PLANNED. Proposed role(s): Authorized editor; technical reviewer/owner.
- Requirements: REQ-SEO-010/017/018.
- Hard predecessors: SEO-T014.
- External gates: Explicit article implementation scope; separate CMS publication authorization.
- Work: Prepare reviewed content via existing Studio path; verify source claims, safety, links and metadata. Treat CMS save/publish/unpublish/revalidation as external mutations requiring appropriate authorization.
- Acceptance: Reviewed article artifact exists; any authorized publish has live canonical/content/sitemap verification. Unpublished draft is not DV or indexed content.
- Evidence: content review evidence and validation.md; no empty placeholders.

### SEO-T020 — Authorized local presence changes
- Status: IN_PROGRESS (authorised hours saved-state verified; other local actions unactivated). Proposed role(s): Owner/authorized operator.
- Requirements: REQ-SEO-008/017/018.
- Hard predecessors: SEO-T015.
- External gates: Specific account/profile/citation-change authorization, facts and permissions.
- Work: Execute only separately approved local profile/citation corrections; any review invitations/outreach need explicit recipient/purpose authorization. Do not infer blanket consent from plan approval.
- Acceptance: Visible accurate changes verified and dated; no fabricated identity/location/reviews; source state and prior state recorded. No local ranking guarantee.
- Evidence: local-seo.md outcome references and validation.md.

### SEO-T021 — Approved conversion/measurement pilot
- Status: PLANNED. Proposed role(s): Owner: privacy/experiment; Codex: scoped changes/checks.
- Requirements: REQ-SEO-002/012/016/017.
- Hard predecessors: SEO-T012, SEO-T013.
- External gates: D03–D05, approved pilot design/task/scope and test environment.
- Work: Implement only a separately approved minimal measurement or UX pilot; synthetic test accounts/requests only with authorization, no production submissions or messages by implication.
- Acceptance: M14/M15 accuracy/dedup/qualification and permitted attribution demonstrated or blocked; no M17/M18 activation; guardrails/stopping/rollback and limited-sample uncertainty explicit.
- Evidence: pilot PR/check evidence and validation.md.

### SEO-T022 — Selected release and live verification
- Status: PLANNED. Proposed role(s): Owner: merge/release approvals; authorized operator: rollout.
- Requirements: REQ-SEO-007/017.
- Hard predecessors: SEO-T011.
- External gates: Additional selected implementation dependencies must be recorded before execution; exact-head CI/explicit merge and production release approvals.
- Work: Release only the owner-selected tested combination, record component identities/artifact, previous release and smoke/rollback. Existing integration merges may trigger staging automatically; never bypass gates.
- Acceptance: Selected predecessor implementation tasks pass their scoped IC/VP; frontend/backend and public content verified separately when relevant. Live release recorded only after observation, never from PR merge.
- Evidence: validation.md deployment history/run/component/rollback references.

### SEO-T023 — Manual weekly reports and checkpoint reconciliation
- Status: IN_PROGRESS (initial checkpoint populated; recurring full-window reports pending). Proposed role(s): Reporting owner TBD; Codex drafts approved aggregates.
- Requirements: REQ-SEO-013/015/016.
- Hard predecessors: SEO-T002, SEO-T003.
- External gates: Public/manual reporting scope; source-specific access/privacy approval.
- Work: Create due weekly reports using available evidence and metric contracts; mark missing sources/periods and late data. Primary-keyword reporting uses T009 approved cohort if present; otherwise label not approved.
- Acceptance: Period/timezone/source dates/coverage/schema/cohort and comparable changes recorded; unavailable is not zero. No deployed improvement or organic qualification inferred; report/checkpoint does not enable a scheduler.
- Evidence: reports/weekly-YYYY-MM-DD.md; safe metrics snapshots.

### SEO-T024 — Sustainable monitoring design and manual fallback
- Status: PLANNED. Proposed role(s): Codex: proposal; owner: capacity/cost/design.
- Requirements: REQ-SEO-002/013/015/016.
- Hard predecessors: SEO-T003, SEO-T023.
- External gates: D09 ownership/resources; no new integration authorization.
- Work: Evaluate existing/free/manual versus limited automation: source quotas, retries/backoff, partial failures, stale/missing periods, report idempotency, correction/schema history, checkpoints, cost/security/maintenance and manual fallback.
- Acceptance: Reviewable design and failure-case plan; no scheduler/dashboard/pipeline/account installed or configured. Automated implementation requires a later separately approved task.
- Evidence: design.md reviewed monitoring proposal and validation plan.

### SEO-T025 — Monthly evidence and commercial outcome review
- Status: PLANNED. Proposed role(s): Codex drafts; owner reviews.
- Requirements: REQ-SEO-013/014.
- Hard predecessors: SEO-T023.
- External gates: Available approved source aggregates; mature windows for qualified/attributed claims.
- Work: Compile comparable month/28-day evidence, primary cohort/rank movement, technical/index/mobile history, shipped-versus-observed state, qualified lead availability, blockers and costs/capacity.
- Acceptance: Actual coverage/maturity/source limitations and confounders disclosed; M17/M18 disabled unless separately approved later. Partial initial period is not fabricated full-month history; no causal/ranking guarantee.
- Evidence: reports/monthly-YYYY-MM.md and linked validation evidence.

### SEO-T026 — Next-cycle prioritization and handoff
- Status: PLANNED. Proposed role(s): Owner: next scope; Codex: recommendations.
- Requirements: REQ-SEO-014/015/017.
- Hard predecessors: SEO-T025.
- External gates: Owner decision for changes/new priorities; no automatic execution.
- Work: Assess hypotheses against evidence, preserve successful/failed/inconclusive outcomes, propose effort/risk/dependencies and update recovery checkpoint with next safe action.
- Acceptance: Changes to strategy/cohort/definitions explicitly versioned with owner decision; missing data prompts investigation, not fabricated success or unreviewed pivot.
- Evidence: design.md decisions, tasks.md checkpoint and report recommendations.

## Workstream coverage

| Parent workstream | Proposed task coverage |
|---|---|
| SEO-001 | SEO-T002, SEO-T005, SEO-T006 |
| SEO-002 | SEO-T003, SEO-T005, SEO-T009, SEO-T012, SEO-T021, SEO-T024 |
| SEO-003 | SEO-T002, SEO-T006, SEO-T011, SEO-T017 |
| SEO-004 | SEO-T007, SEO-T009 |
| SEO-005 | SEO-T010 |
| SEO-006 | SEO-T013, SEO-T018 |
| SEO-007 | SEO-T002, SEO-T005, SEO-T010, SEO-T017, SEO-T022 |
| SEO-008 | SEO-T004, SEO-T015, SEO-T020 |
| SEO-009 | SEO-T004, SEO-T008, SEO-T013 |
| SEO-010 | SEO-T014, SEO-T019 |
| SEO-011 | SEO-T016 |
| SEO-012 | SEO-T002, SEO-T012, SEO-T013, SEO-T018, SEO-T021 |
| SEO-013 | SEO-T003, SEO-T005, SEO-T006, SEO-T009, SEO-T023, SEO-T024, SEO-T025 |
| SEO-014 | SEO-T011, SEO-T025, SEO-T026 |

REQ-SEO-015–018 constrain every task, especially T001/T003/T008/T022–T026. T001 gates activation; T003 data safety and T004 facts gate specific later actions. These controls are external requirements, not cycles requiring every governance deliverable complete before public read-only work.

## 30-day milestones and blocked-path behavior

| Window | Target evidence, subject to access/capacity | Approval boundary |
|---|---|---|
| Days 1–3 | T001–T004 activated/available, public inventory and missing-source facts | Task plan and explicit read-only scope first |
| Days 4–7 | T005–T008 accessible research/performance/claims evidence | Private sources separately gated |
| Days 8–10 | T009–T015 reviewable cohorts/mapping/briefs/local/measurement decisions | Owners approve targets/claims/design before execution |
| Days 11–14 | T011 selected tranche and implementation-ready review | No code changes from plan approval alone |
| Days 15–21 | Authorized T017–T019 selected work and scoped checks | Merge/publication/release require separate approvals |
| Days 22–26 | Authorized T020/T021, selected T022, research T016 and monitoring design T024 | No profile/outreach/tracking/deployment implication |
| Days 27–30 | T025/T026 honest report and next cycle | No required positive ranking/traffic result |

T023 reports weekly after activation using available data; it need not wait for all campaigns or private sources. If implementation is blocked, proceed only with separately authorized independent research/review, otherwise record BLOCKED. Do not substitute broad traffic content, geography expansion, fake metrics or unnecessary tooling. Never silently move the baseline or cohort to manufacture improvement.

## Historical activation checkpoint — 2026-11-29

- Activation: owner “ok proceed” after the concrete task plan; scoped Day 1 is 2026-11-29 IST. Evidence/provenance: [validation.md](validation.md).
- Completed: T001 activation, T002 public sample baseline, T003 availability/privacy inventory and T004 owner business-fact/reviewer intake. Not a completed full audit, analytics foundation, independent premises/capability verification or implementation.
- No remaining missing owner input blocks the T004 fact inventory. Daily shop opening and free Delhi NCR pickup are now explicit. Downstream technical claim review, account authorization and any task-specific scheduling/handling/holiday questions retain their applicable gates.
- Other tasks: PLANNED, not activated. T005 private GSC requires scoped read-only authorization; T006 public performance not run; T007/T008 owner-fact predecessor T004 is satisfied; their research scope and technical/claims evidence gates still apply.
- Evidence: [public baseline](baseline-audit.md), [findings](technical-findings.md), [source/business/validation record](validation.md). HTTP snapshot is linked from baseline.
- Plan accepted for the initial public tranche only; independent review/PR merge and all future operational scope approvals remain separate. M17/M18 disabled; no scheduler or automatic calendar commitment.
- Next safe action: resolve outstanding facts/source availability; review findings, then continue specifically authorized tasks without bypassing their gates. No website/account/publishing/outreach/private-data/release change is authorized by the research checkpoint.

## Verification of this planning change

Documentation-only: validate every task ID, reference, predecessor, topological order, selected-release candidate edges, 14-workstream coverage, links, authorization/status boundaries, original local-edit preservation and git diff whitespace. Relevant application/SEO tests are planned in future affected tasks, not claimed executed by this document. No operational data or secrets are included. CI evidence is tied to the exact PR head separately.


## Owner-selected staging tranche — 2026-11-29

Owner merge/staging instruction accepts design section 14 and primary-v1 /services
mapping. T010 primary subset and T013 exact copy have owner review; broader secondary
mapping remains IN_PROGRESS. T011 selects only T018 commercial copy; performance
and rank gaps remain open and are not release fixes. T018 IN_PROGRESS, selected T022
predecessor = T018. This explicit selection supersedes the earlier proposed-day
windows for this approved copy scope, without activating unrelated tasks. No
production promotion, tracking, new routes or infrastructure changes authorised.


Staging completion checkpoint 2026-11-29: T018 and selected T022 staging tranche
verified at 8ed76435a0f14fd8969192b41f7893a75261bbeb; details/limits in validation.md.
Earlier started/pending notes are historical. Production remains separately gated.


Owner visual staging acceptance 2026-11-29: “seems good lets continue” accepts
staging presentation, not production promotion. T015 started on satisfied T004/T008
inputs; actual profile/eligibility fields pending, no T020 live action activated.


Owner authorised verified-profile hours-only T020 tranche on 2026-11-29 following
concrete T015 evidence/proposal. Daily 08:00–22:00 submitted, Google review pending;
no full T015 completion or broader profile changes inferred. See validation.md.


Batched continuation 2026-11-29: T015 duplicate/posts/link preflight and support/
area proposals, T014 three selected draft briefs and T023 initial checkpoint
prepared under owner request to advance multiple actions. Primary mapping and claims
inputs are available for these drafts; no new URL assignment approved. T017/T019
remain PLANNED; T020 hours saved-state verified only, other local mutations pending.
Actual Ads dependency checks and permanent-removal confirmation remain separate.


## Current execution checkpoint — 2026-11-30

This checkpoint supersedes earlier activation/staging-only statements for the
selected copy scope. T018 implementation and selected T022 production verification
are DONE: frontend release 1.4.1 at 8689b3b; backend retained at 0d82d7a. Full
release evidence is in validation.md. Other task statuses remain scoped; no full
SEO completion or commercial uplift inferred. PR #91 is open/draft, both test
checks passed after failed push job rerun; no merge authority inferred.

T023 reconciliation: owner city-search observations recorded in validation.md;
not imported into fixed-cohort rank history. T009 measurement configuration and
T010 secondary city mapping remain incomplete. Delhi/Noida/Faridabad/Gurugram
requirements await owner detail; no new city pages or primary targets approved.

Next selected preparation: T011 review of branding proposal in design.md section
15, with prospective T017 implementation. Only proposal preparation authorised
in this batch. Exact design acceptance precedes code changes; merge/release remain
separate gates. T005/T009/T012 measurement, T014 technical content review and
T015 unmatched Ads asset remain subsequent priorities.

2026-11-30: owner selected canonical square RushX mark as favicon after preview.
T017 favicon-only implementation prepared in feature/rushx-favicon, from fetched
origin/repair-mvp 8689b3b. Other technical corrections remain unactivated.


## NCR visibility research checkpoint — 2026-11-30

Owner authorised city-query research/proposal. T007 follow-up samples and T010/
T011/T013 exact proposed coverage copy are recorded in competitor-analysis.md
and design.md section 16. No new primary cohort, route, account edit or copy
implementation. Next: owner review section 16 named-city copy and proposed
/services mapping for existing secondary KW-003/010/011. Fixed-location rank
configuration remains unresolved under T009. PR #91 merged at 8223ef3 and #92
merged at 6485ad6; favicon integration completion is not production deployment.


2026-11-30 expanded owner objective: T009 primary-v2 target cohort approved, ten
queries retaining prior five plus five NCR/near-me targets. T009 configuration
remains IN_PROGRESS; T010 new assignments remain proposals. Greater Noida added
as KW-017. T013 exact coverage/FAQ draft now in design section 17 for review.
Owner screenshot confirms Noida page 2 in personalised Bhagalpur session, not a
fixed-city baseline. Next: exact copy/mapping review, then scoped implementation
and normal release gates. Research/strategy does not establish first-page success.


2026-11-30 section 17 acceptance: owner approved exact city coverage/FAQ and
/services mapping. T010 new geographic/near-me assignments approved; T018 second
copy tranche implemented in existing public services/FAQ components, verification
IN_PROGRESS until CI/review. Prior T018 release remains DONE for its own scope.
T009 fixed-location measurement remains unresolved, not completed by copy changes.


2026-11-30 second-copy staging completion: PR #93 merged f3bff3f, integration
CI and automatic staging deployment run 46363226747/662 passed. T018 NCR copy
tranche and selected T022 staging verification DONE; services/FAQ/mobile/link/
metadata/enquiry-boundary/icon evidence in validation.md. Favicon T017 integrated
tranche now staging verified too; other technical tasks remain open. Production
copy/favicons promotion and search outcome verification remain separate gates.


2026-11-30 production checkpoint: owner-authorised frontend promotion through
PR #93 complete, release 1.4.2 at f3bff3f; NCR copy and favicon production
verification passed. Selected T017/T018/T022 tranche DONE; other scope stays
open. Backend remains active at 0d82d7a, previous frontend 8689b3b retained.
Detailed artifact/HTTP/browser/rollback evidence in validation.md. Next work
remains measurement/local-presence/content; no new production scope inferred.


2026-11-30 measurement follow-up: T005 existing GSC property read-only recheck
complete for source window and stored home/services index status. Data ends
28 Nov, before releases; stored HTML has older services asset. No post-release
outcome established. T009 protocol reconciled to primary-v2, but controlled city
configuration/retention decisions remain open. No indexing request submitted.
See validation.md and current rank-measurement-protocol.md checkpoint.


2026-11-30 authorised follow-up: homepage and /services indexing requests
submitted once each after owner approval; both Google priority-queue confirmations
verified. T005 fresh index content/outcomes still pending, not DONE from request
acceptance. See validation.md; no repeated submissions or new automation.


## Process-led homepage preview tranche — 2026-11-30

Owner approved exact process description/title, compact four-part summary and
address snippet exclusion after comparing old/new Google screenshots. T011
selects section 18 design; T013 exact copy approved; T017/T018 IN_PROGRESS for
this tranche only. Implemented homepage metadata/lead/summary, WebSite/site-name
signal and shared-footer data-nosnippet. Earlier production tranches remain DONE.
No GBP action or new lifecycle engine; T022 staging/production verification
requires CI/merge/release gates. Evidence in validation.md.


## Process-led preview production acceptance — 2026-11-30

PR #96 merged at 8646215; exact integration CI and staging deployment passed.
Owner accepted staging and authorised production. Selected T017/T018/T022
process-preview tranche DONE: release_20261130_version1.4.3, same tested frontend
artifact, live metadata/summary/address exclusion/link verified. Other task scope
remains open. T005 next action: read-only stored crawl/asset freshness check after
Google reprocessing; no new indexing request performed. Search appearance/ranks
and organic-enquiry outcomes are not established by deployment. Details and
rollback in validation.md.

2026-11-30 owner-selected visit-contact tranche: T018 IN_PROGRESS for public
phone/WhatsApp links in the existing snippet-excluded section (design section 19).
T016 initial evaluation recorded in [backlink strategy](backlink-strategy.md);
no acquired links or outreach. Merge/staging/production remain separate gates.


2026-12-01: owner reaffirmed Noida/Faridabad/Gurugram first-page objective.
Execution order and gates recorded in design section 20 using existing T009,
T014–T016, T018–T023. T016 read-only Links-report availability check complete;
prospect/listing validation and placements remain open. No valid city rank
baseline or backlink-caused gain. PR #98 contact checks green; merge not selected.


2026-12-01 four-priority execution: T015 fresh verified-shop audit complete,
T020 phone/chat support and five-city area changes remain proposed pending
owner facts/exact authorisation. T009 repeatable pilot packet prepared but
observer/provider not validated. T016 official publication candidates/unsent
pitch added; directory identity unresolved. T014 EB01 technical approval next;
T019 publication not activated. Evidence in local-seo, rank protocol, backlink
strategy, content briefs and validation; no parallel tracker.


2026-12-01 AEO/GEO audit: existing public crawler endpoints reachable; wildcard
robots policy allows public content. Main SPA initial HTML lacks service answers,
while blog is server-rendered. Potential non-JS retrieval limitation, not proof
of Google rendering failure. Existing SEO technical-findings/design section 21
records audit and ordered rendering/content/identity/reference/measurement work.
No code, crawler policy, live account, new metric automation or deployment change.


2026-12-01 readable-public-HTML design: existing SEO design section 22 recommends
a local build-time /services rendering proof reusing React components, deterministic
hydration and separate generic app shell. Live Nginx public-route fallback inspected
read-only; configuration/rollback dependency explicitly included. No renderer,
startup, application, server configuration or release change implemented. T011
design prepared; T017 local proof awaits exact scope acceptance. Documentation
diff check passed; unchanged application tests not rerun for this design.


2026-12-01 owner-authorised local rendering proof: /services body generates
readable HTML from ServicesStory and shared metadata; HTTP checks and local
browser hydration complete without captured errors. Existing 210 frontend tests
and normal build pass. Prototype isolated outside deployment pipeline; full public
shell/theme/auth and cross-page parity remain open (not deployment-ready).
See existing SEO validation and frontend/scripts/public-html-proof/README.md.
No hosting/backend/startup change or production deployment.


2026-12-01 full local public-shell proof: seven routes now share actual PublicPage
and providers, with synthetic loopback auth only. Anonymous HTML, delayed account
transition, theme restoration/toggle, mobile menu/FAQ and direct lifecycle controls
verified locally; 211 frontend tests/build pass. Optional deterministic theme
initialisation added, normal startup unchanged. Existing SEO validation records
remaining protected-route, routing/artifact and deployment gates. No live change.


2026-12-01 real-app local integration: shared AppFrame preserves actual providers/
Toaster; proof client mounts real App. Public hydration, signed-out booking/login,
client-only shell reload, synthetic customer form entry and503 retry boundary
verified. 211 frontend tests/normal build and proof HTTP checks pass. Prototype
compiler env error fixed locally; no secrets inherited. SEO design section23
contains artifact/routing/coordinated rollback plan. Normal pipeline still CSR;
no live routing/environment/deploy change. Release activation implementation open.


2026-12-01 local normal-bundle artifact candidate: seven public HTML documents and
separate empty app shell generated outside frontend/build. Normal startup now
validates explicit public route markers before hydration; unmarked builds retain
createRoot. Manifest inventory/checksums, metadata/reference checks and negative
tests implemented. SVG manifest loader fixes invalid logo URL caught by validator.
21 frontend suites/225 tests, normal build and8 artifact tests pass. Normal hashed
bundle browser check passed synthetic account resolution, logo load, theme toggle
and public navigation without captured errors/warnings. Local candidate records
dirty source state; release mode rejects it. CI/CD/Nginx activation and coordinated
rollback remain open. No live change or merge. See SEO validation and proof README.


2026-12-01 CI public-HTML gate prepared: existing Tests workflow now generates an
isolated candidate after the normal build, requires clean checkout/exact GITHUB_SHA,
runs artifact regressions and disposable loopback Nginx routing checks, then uploads
a separate review tarball. Staging packaging still copies ordinary frontend/build;
no candidate activation or installed helper/config change. Routing fixture covers
seven public pages, queries, slash redirects, empty private shells, static files,
URI-preserving API/Studio proxy and unknown404. It is an isolated proposed contract,
not the current live Nginx configuration. Local candidate regeneration and8 artifact
tests pass; syntax/diff checks pass. Mac has no Nginx and Docker daemon is unavailable,
so actual Nginx execution is delegated to disposable CI and remains pending.
Next: inspect exact-head CI, reconcile proposed route fixture with current staging
configuration, prepare paired config/artifact rollback and obtain activation review.


2026-12-01 CI evidence: run46633147151 passed for implementation head
93faff3b93b638f61fbae8d018d80459e4dafac7. Frontend21 suites/225 tests,
8 artifact regressions, normal build, isolated Nginx routing and existing backend,
public browser and Storybook gates passed. Review archive uploaded separately;
deploy-staging skipped. No live activation. This evidence identifies the tested
implementation SHA; later documentation-only commits have their own CI status.
https://github.com/izafar22/voltx/actions/runs/46633147151

Read-only current staging site inspection confirms root
/var/www/rushx-staging/staging, public regex fallback to index.html, API prefix
proxy preserved, blog/sitemap/llms backend ownership and generic named backend
fallback. Preserve existing global X-Robots-Tag noindex/nofollow/noarchive, isolated
payment asset alias, blocked docs prefix and proxy snippets during any activation.
The isolated routing fixture is a proposed subset, not a drop-in live configuration
or proof of actual FastAPI/Studio/auth behavior. No system configuration changed.
Next: prepare paired artifact/config activation and rollback against this snapshot;
review/explicit staging configuration approval still required before live switch.


2026-12-01 staging activation packet preparation: previous PR head4bf0a9c passed
push CI46681350896 and PR CI46681372662 (PR archive uses synthetic merge SHA).
Fresh read-only staging check finds frontend/backend8646215, backend active PID166406;
no release/config change. Offline preparer validates clean CI artifact/source,
patches only known public/app routing and writes fingerprinted before/proposed
configs to OS temporary storage. Actual4bf0a9c push artifact and fresh snapshot
rehearsal passed; seven configuration regressions pass. Shared public-location
builder now canonicalises encoded public URLs without rejecting encoded Studio
paths globally. Updated isolated Nginx tests await new exact-head CI.

Existing STAGING_CD runbook now specifies paired release/config/fallback rollback,
existing deployment lock, drift checks and failure acceptance. Critical activation
prerequisite: existing CD packaging/helper must enforce the compatible public HTML
contract for future deployments, and FastAPI FRONTEND_INDEX_HTML must select the
generic shell. Review archives are not deployment releases. Full Nginx include/
backend/live rollback rehearsal and owner configuration approval remain required.


2026-12-01 packet verification complete: push CI46684451465 passed implementation
SHAe1ffdeca069c0e391e59423a25cc7a705996b088, including225 frontend tests,
15 artifact/config checks, shared public-location Nginx checks, backend, public
browser and Storybook gates. Review archive uploaded; deployment skipped.
https://github.com/izafar22/voltx/actions/runs/46684451465
Read-only running-process lookup confirms current backend FRONTEND_INDEX_HTML is
/var/www/rushx-staging/staging/index.html (only that variable inspected/output).
Paired rollback must restore that selection as well as config and release link.
No live mutations. Next engineering task: compatible staging-release packaging and
existing helper validation before configuration activation; full included-config/
real backend/paired staging failure rehearsal remains. Later docs-only head CI
is separate from the verified implementation SHA above.


2026-12-01 compatible staging package/helper implementation (not installed):
existing mainline packaging retains the normal CSR frontend root and adds the
validated candidate at frontend/public-html. Updated existing Python helper
checks contract/source/clean flag/routes/inventory/checksums before installation
or switching. Successful compatible releases persist public_html_required in
existing active.json; future missing/legacy components are rejected. Failed
candidate recovery preserves the previous release and guard; no new lock/service.
Activation preview now selects the nested root with parent release.json exception,
and nested generic shell for FastAPI fallback. Earlier direct-root proposal is
superseded; standalone review archives are still not deployment releases.
Local7 deployment tests (including7 negative subcases) and19 Node artifact/config/
packaging tests pass; historical clean4bf0a9c CI artifact packaged and accepted by
VM validator locally. Updated CI includes nested Nginx/VM validator interoperability.
Exact-head CI pending; helper installation, actual full config checks, paired live
failure rehearsal and owner activation approval remain. No live config/deploy.


2026-12-01 compatible-package verification: push CI46690589635 passed implementation
SHA2687d69498aa89d3989f4ea45665ef5791304bf9. Seven staging deployment tests,
19 artifact/config/packaging checks, real generated-component Python-validator
interoperability, nested Nginx/release.json routing, frontend225 tests/build,
backend and public browser/Storybook gates passed. Deployment skipped.
https://github.com/izafar22/voltx/actions/runs/46690589635
No live helper/config/release changed. Read-only installed-helper fingerprint is
c38a22c4f956c1bd378c2aeb908a8dcdfd9851b5e56442deb4a15bf59126074c,
matching origin/repair-mvp's previous helper. Reviewed new helper fingerprint is
82fc5604029f08116d08934f29f3d6ea713f9d71a1f7eff2cc8afa621f1542ac.
Runbook adds helper-only upgrade preserving existing keys/sudoers/environment;
rerunning the broader installer would overwrite those files. Next: review/merge
scope, approved helper-only installation, then exact compatible staging release
and separately approved paired configuration activation/rollback rehearsal.
Later documentation-only head CI is separate from the implementation evidence.


2026-12-01 owner explicitly authorised merging PRs97 and98. PR97 merged into
repair-mvp at12c8bb5b964bf545afbb0eeac49189e170f80670. PR98 reconciles the
three overlapping documentation appendices, preserving production1.4.3 evidence
before later checkpoints. No application/deployment source changed during
reconciliation. Fresh CI must pass before the authorised PR98 merge; automatic
staging CD follows. No helper installation or rendering activation authorised
by the merge request. Production remains unchanged.


## 2026-12-02 — PR97/98 merged and staging verified

PR97 merged at12c8bb5; PR98 atc18469a. Post-merge run46696464973/run719
passed CI and automatic staging deployment. Read-only SSH/HTTPS confirms both
components atc18469a, active backend, matching70-file rendered component and
preserved CSR root. Detailed evidence: SEO validation checkpoint of this date.
Next: owner staging UI acceptance, then reviewed helper-only installation and
separately approved paired rendering activation/rollback. Old helper and live
routing remain unchanged; no production changes or ranking gain claimed.


## 2026-12-02 — staging rendering activated

Owner explicitly authorised activation. Tested c18469a/run719 remains the frontend/
backend source. Reviewed helper installed; Nginx and FastAPI select nested rendered
pages/generic app shell, with compatible-package guard enabled. Actual configuration
restoration rehearsal and reactivation passed. Seven raw document/asset checks,
HTTP/API/private/Studio checks and selected live browser/mobile checks passed.
See SEO validation and STAGING_CD for fingerprints and restricted backup location.
Next: owner staging acceptance; production selection/promotion requires separate
approval. No production changes or ranking gains claimed.


2026-12-02 fresh owner-requested staging evaluation:7/7 raw pre-rendered pages,
17/17 referenced asset hashes and12/12 internal destination HTTP responses pass;
selected browser hydration/theme/navigation/login checks pass. Detailed scope and
limits in validation. Staging noindex retained; no production changes. Next remains
owner staging acceptance and a separately authorised exact production selection.


## 2026-12-02 — production rendering1.4.4 verified

Owner authorised PR99 merge and production promotion with rollback. PR99 merged
at9c3f923. Production frontend now c18469a (release_20261202_version1.4.4);
backend remains0d82d7a, active PID173834 without restart/environment change.
Exact existing frontend artifact passed production-backend compatibility CI46836113783.
Seven public pages and17 assets verified; production hydration/navigation/login
checks passed. Previous frontend8646215 plus matching Nginx config and root-only
rollback script retained. Full evidence/recovery procedure: SEO validation and
ORACLE_PRODUCTION_DEPLOYMENT checkpoint below. Next: owner production acceptance,
then read-only crawl/acquisition monitoring; no ranking improvement claimed.


### 2026-12-21 — Nexon equipment-intent landing subtask

Owner requested the complete Nexon charger repair landing. Canonical requirements,
design, tasks, measured validation and rollout gates live in
[the feature spec](../nexon-ev-charger-repair/tasks.md); reuse this workstream's
existing recovery/checkpoint rules. This is not a new strategy or memory system.
No traffic, conversion, ranking, Ads approval or live publication result is claimed.
