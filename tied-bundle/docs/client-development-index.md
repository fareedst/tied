# Client development index — minimal CITDP + LEAP + TIED

**Audience**: Engineers and AI agents in a **TIED client project** (after `tied-install.sh`).

**Purpose**: One page that names the **smallest document set** needed to apply the **vocabulary layer** (shared domain language), **TIED** (traceable REQ → ARCH → IMPL → tests → code), **CITDP** (structured change analysis), and **LEAP** (keep docs and code aligned) on every development task.

**Process spine**: `[PROC-AGENT_REQ_CHECKLIST]` in [agent-req-implementation-checklist.md](agent-req-implementation-checklist.md).

---

## The three pieces (30 seconds)

| Piece | Client nickname | What it does |
| --- | --- | --- |
| **Vocabulary** | **Shared language** | Resolves sponsor terms, routes pre-read context, records naming bridges, and validates names across artifacts. |
| **TIED** | **Traceability stack** | Records intent in YAML tokens and IMPL pseudo-code; links requirements, design, tests, and code using vocabulary terms. |
| **CITDP** | **Change analysis** | Before code: define the change, blast radius, risks, test plan; after: persist `tied-project/citdp/CITDP-*.yaml`. |
| **LEAP** | **Stack sync** | When tests or code disagree with IMPL, update **IMPL first**, then ARCH/REQ if scope changed—not silent drift. |

**Mandatory build order**: complete IMPL pseudo-code (with block token comments) → failing tests → minimal code → composition → E2E only when required → validate and sync the stack.

---

## Core seven — read these for every project

Use these **nicknames** in tickets, PRs, and agent prompts.

| # | Nickname | File | Read when |
| --- | --- | --- | --- |
| 1 | **Rules** | [`../../AGENTS.md`](../../AGENTS.md) | Session start; defines obligations, MCP base path, vocab touchpoints. |
| 2 | **Vocabulary** | Client [`../../tied-project/vocab/routing.md`](../../tied-project/vocab/routing.md) → methodology [`../vocab/routing.md`](../vocab/routing.md) → matched glossaries (roles: [`../../tied-project/vocab/sponsor-agent-relationship.md`](../../tied-project/vocab/sponsor-agent-relationship.md) or methodology copy) | **Before** reading TIED, source, or tests; resolve and preload terms across ownership layers, then record new names and validate before commit. |
| 3 | **Checklist** | [agent-req-implementation-checklist.md](agent-req-implementation-checklist.md) | **Every** new feature, change, or bug fix — the executable procedure. |
| 4 | **Tracker** | [agent-req-implementation-checklist.yaml](agent-req-implementation-checklist.yaml) | Copy to a working folder per task; record step completion (see YAML header). |
| 5 | **Processes** | [processes.md](processes.md) | Need the **definition** behind a checklist step. Read these sections only: `[PROC-CITDP]`, `[PROC-LEAP]`, `[PROC-TIED_DEV_CYCLE]`, `[PROC-IMPL_CODE_TEST_SYNC]`, `[PROC-TEST_STRATEGY]`, `[PROC-QUALITY_ASSURANCE]`, `[PROC-QUALITY_EVIDENCE_PROVENANCE]`, `[PROC-TEST_ADEQUACY]`, `[PROC-VOCABULARY_INDEX]`. |
| 6 | **Pseudo-code** | [pseudocode-writing-and-validation.md](pseudocode-writing-and-validation.md) | Authoring or repairing IMPL `essence_pseudocode`; three layers A/B/C; three-way alignment; LEAP micro-cycle. **New client projects** default to `Grammar-Version: v2` in the canonical sidecar template ([pseudocode-grammar-v2-migration.md](pseudocode-grammar-v2-migration.md)); optional grammar reads: [pseudocode-grammar.v1.md](pseudocode-grammar.v1.md), [pseudocode-grammar.v2.md](pseudocode-grammar.v2.md). |
| 7 | **Change records** | [citdp-policy.md](citdp-policy.md) + [citdp-record-template.yaml](citdp-record-template.yaml) | When to write a CITDP file; shape for `tied-project/citdp/CITDP-*.yaml`, quality evidence matrix, and residual-risk decisions. |

Quality assurance references: [quality-assurance-commands.md](quality-assurance-commands.md), [quality-evidence-manifest.md](quality-evidence-manifest.md), [quality-assurance-pilot.md](quality-assurance-pilot.md), [composition-coverage.md](composition-coverage.md), and [evidence-chain-profile.md](evidence-chain-profile.md) (`evidence_chain_profile_generate`, Path B manual, and the TIED-source offline **evidence chain statistics report** CLI).

**Inherited after refresh (phase 1 QMM corpus):** methodology indexes and detail files for Loop 3 **methodology learning experiment**, **conformance–effectiveness pairing**, **Kaizen→methodology bridge**, **production-system enrollment**, and **methodology surface experiment gate** (`QMM_METHODOLOGY_REQUIRED_FILES` bootstrap gate). **W4 QA batch report** stack (`REQ-EVIDENCE_CHAIN_REPORT`, `QA_EVIDENCE_CHAIN_METHODOLOGY_REQUIRED_FILES`) documents cohort statistics from existing profiles; MCP/CLI behavior ships in rebuilt `mcp-server/dist`, not in YAML alone.

**Not inherited until later promotion:** **methodology learning cohort export** (`QMM_COHORT_EXPORT_METHODOLOGY_REQUIRED_FILES`, phase 2 — sponsor **traceable-commit** gate) and **request evidence envelope** (`REQ-REQUEST_EVIDENCE_ENVELOPE`, still store-only while Planned).

**Session pairing**: read **Rules** and [ai-principles.md](ai-principles.md) (**Principles**) together at bootstrap — Principles expands the same mandates in checklist form.

---

## Quick reads (optional, ~15 minutes)

| Nickname | File | Why |
| --- | --- | --- |
| **LEAP overview** | [LEAP.md](LEAP.md) | Short rationale for why IMPL beats hunting source files. |
| **Diagrams** | [methodology-diagrams.md](methodology-diagrams.md) | Visual stack, LEAP loop, TDD inner loop, CITDP flow. |
| **Build order** | [implementation-order.md](implementation-order.md) | One-page mandatory sequence (also inside **Processes** § `[PROC-TIED_DEV_CYCLE]`). |
| **Working artifact placement** | [working-artifact-placement.md](working-artifact-placement.md) | Commit vs ignore: `tied-project/working/` vs `tied-bundle/working/` vs tooling scratch. **Store only:** committed-working regenerable gitignore ([REQ-TIED_COMMITTED_WORKING_GIT_HYGIENE]) — see install matrix store row in `tied-project/working/REQ-TIED_LAYERED_CLIENT_INSTALL/install-resource-matrix.md`. |
| **Mode B adversarial inquiry (clients)** | [../../docs/adversarial-inquiry-client-checklist.md](../../docs/adversarial-inquiry-client-checklist.md) | Linked **store MCP** setup, per-language `test_path`, IMPL `S-nn` spec, Mode B run, troubleshooting; deep reference [adversarial-inquiry-adoption.md](../../docs/adversarial-inquiry-adoption.md). |
| **Sponsor–agent roles** | [sponsor-agent-relationship.md](sponsor-agent-relationship.md) | Consequence ladder, hinge fields, over-asking / instrumentalizing spot checks; pairs with **Vocabulary** row 5j. |
| **Sponsor two-lane delivery** | [sponsor-two-lane-delivery.md](sponsor-two-lane-delivery.md) | Charter vs **selection lane**, **selection_evidence**, **mid-lane deferral** (warn-only advisory); [REQ-TIED_SPONSOR_TWO_LANE_DELIVERY](../../tied-project/requirements/REQ-TIED_SPONSOR_TWO_LANE_DELIVERY.yaml). |
| **Pre-handoff charter** | [pre-handoff-verification-charter.md](pre-handoff-verification-charter.md) | Before PR/commit/handoff: executable checks and evidence (Loop 1; doc-only—no new MCP authority). |
| **Session handoff structure** | [session-handoff-structure.md](../../tools/bundled-prompt-type-skills/prompt-shared/session-handoff-structure.md) | Normative `@handoff` log sections, pending-prior-requests carry-forward, environment/deps; template [session-handoff.v1.template.md](../templates/session-handoff.v1.template.md) ([REQ-TIED_SESSION_HANDOFF_SKILL](../../tied-project/requirements/REQ-TIED_SESSION_HANDOFF_SKILL.yaml)). |
| **Program task register** | [program-task-register.md](program-task-register.md) | Optional multi-REQ **pending/planned** rollup at `tied-project/working/PROGRAM-TASK-REGISTER.md`; template [program-task-register.v1.template.md](../templates/program-task-register.v1.template.md) ([REQ-TIED_PROGRAM_TASK_REGISTER](../../tied-project/requirements/REQ-TIED_PROGRAM_TASK_REGISTER.yaml)). |
| **Improvement pending queue** | [tied-improvement-pending-work-queue.md](tied-improvement-pending-work-queue.md) | Private `TIQ-*` operator index for cross-REQ improvement/maintenance arcs; live data under `tied-bundle/working/` (not MCP `tied_backlog`). |
| **Harness trace observation** | [harness-trace-observation-loop.md](harness-trace-observation-loop.md) | After a session batch: **`@harness-trace-review`** (Loop 2) or **`@harness-trace-analyzer`** (multi-failure outer-loop compose) → **`tied_feedback_capture_observation`** ([REQ-TIED_HARNESS_TRACE_OBSERVATION_LOOP](../../tied-project/requirements/REQ-TIED_HARNESS_TRACE_OBSERVATION_LOOP.yaml), [REQ-TIED_HARNESS_LANGCHAIN_PHASE3](../../tied-project/requirements/REQ-TIED_HARNESS_LANGCHAIN_PHASE3.yaml)). |
| **HTOL learning pilot (Loop 3)** | [harness-trace-learning-experiment-charter.md](harness-trace-learning-experiment-charter.md) | Optional sponsor-run effectiveness pilot: charter (policy/bounds) + [cohort runbook](htol-pilot-cohort-runbook.md) (enroll → **`htol-v1`** captures → **`tied_feedback_pilot_run`**); **`tied_methodology_learning_experiment_upsert`**; compose Phase 1 HTOL ([REQ-TIED_HARNESS_TRACE_LEARNING_PILOT](../../tied-project/requirements/REQ-TIED_HARNESS_TRACE_LEARNING_PILOT.yaml), [REQ-TIED_HTOL_PILOT_COHORT_RUNBOOK](../../tied-project/requirements/REQ-TIED_HTOL_PILOT_COHORT_RUNBOOK.yaml)). |
| **External service three-wave comparison** | [external-service-three-wave-comparison-template.md](external-service-three-wave-comparison-template.md) | Ingest vendor articles: **`@external-service-comparison`** → Wave 1 capture → Wave 2 × TIED analysis → Wave 3 improve TIED (doc, skill, or REQ); examples LangChain/Cursor/Open Ontologies comparisons ([REQ-TIED_EXTERNAL_SERVICE_COMPARISON](../../tied-project/requirements/REQ-TIED_EXTERNAL_SERVICE_COMPARISON.yaml)). |
| **Sponsor risk-tier playbook** | [sponsor-risk-tier-playbook.md](sponsor-risk-tier-playbook.md) | Map assurance profile and `depth_tier` to sponsor/reviewer attention (Loop 1 Phase 2; advisory—never auto-approve costly choices). |
| **Review convergence policy** | [review-convergence-policy.md](review-convergence-policy.md) | Multi-round review norms: round cap, diff-only re-review, class-level fixes, repeated-finding suppression (Loop 2 Phase 3; measure via operational observations). |
| **Incident/revert eval corpus** | [incident-revert-evaluation-corpus.md](incident-revert-evaluation-corpus.md) | Loop 3 guide for bounded `evaluation-corpus.v1` rows (incidents, reverts, review false positives) with denominators and pilot stop criteria (Phase 4; no new MCP authority). |
| **Client DevOps appendix** | [client-devops-integration-appendix.md](client-devops-integration-appendix.md) | Client-owned PR/CI/release field guidance composing with Phases 1–4 (Phase 5; not TIED core authority). |
| **Hosted Git cloud extension** | [client-hosted-git-extension-appendix.md](client-hosted-git-extension-appendix.md) | Provider-agnostic **PR/MR + env identity** guidance that composes with the Client DevOps appendix; Bitbucket/GitHub/GitLab as examples only (not TIED core authority). |
| **Path-scoped review guidance** | [path-scoped-review-guidance.md](path-scoped-review-guidance.md) | Optional `REVIEW.md` / `tied-project/review/` client pattern (post-compose; not TIED core authority). |
| **EDPC methodology** | [EDPC_Methodology_and_Workflows.md](./EDPC_Methodology_and_Workflows.md) | Workflows A–G, `evidence_access_tier`, file-based SCM shell; pairs with **Vocabulary** [edpc-comprehension.md](../vocab/edpc-comprehension.md) and `[PROC-EDPC_COMPREHENSION]` in **Processes**. |
| **Comprehension presentation backlog** | [IMPLEMENTATION-BACKLOG.md](../../tied-project/non-tied-plans/code-understanding-presentation-catalog/IMPLEMENTATION-BACKLOG.md) · [CATALOG.md](../../tied-project/non-tied-plans/code-understanding-presentation-catalog/CATALOG.md) | Store dogfood queue for visualizations and reports (`status` is not `tied_verify`); inventory vs prioritized implementation ([REQ-TIED_VISUALIZATION_REPORT_BACKLOG](../../tied-project/requirements/REQ-TIED_VISUALIZATION_REPORT_BACKLOG.yaml)). |
| **Claude review comparison** | [claude-code-team-code-review-vs-tied.md](../../docs/comparisons/claude-code-team-code-review-vs-tied.md) | Outreach map + [compose snapshot](../../docs/comparisons/claude-code-team-code-review-vs-tied.md#compose-status-snapshot) for Anthropic PR-review layers × TIED (Phases 1–5 guides; store **`fb-mvclklsa-t5gzbo`**). |
| **Anthropic formal verification comparison** | [anthropic-llm-formal-verification-vs-tied-agent-management.md](../../docs/comparisons/anthropic-llm-formal-verification-vs-tied-agent-management.md) | Outreach map for LLM-scale binary/Verus proofs × TIED; Wave 3 Phase 1 compose: [tests vs checker-backed claims](tests-vs-checker-backed-claims.md) ([REQ-TIED_TESTS_CHECKER_CLAIM_COMPOSE](../../tied-project/requirements/REQ-TIED_TESTS_CHECKER_CLAIM_COMPOSE.yaml)). |
| **Bend proof-laws language × TIED** | [tests-vs-checker-backed-claims.md](tests-vs-checker-backed-claims.md#law-files-and-productized-proof-gates-bend-literacy) | Law files + fast checker literacy on shared tests-checker guide; pair [Bend × TIED](../../docs/comparisons/bend-lang-proof-laws-language-vs-tied-agent-management.md) + [Anthropic FV compose](tests-vs-checker-backed-claims.md) ([REQ-TIED_BEND_PROOF_LAWS_WAVE3](../../tied-project/requirements/REQ-TIED_BEND_PROOF_LAWS_WAVE3.yaml)). |
| **Plannotator review & Inbox × TIED** | [plannotator-sponsor-review-plane-compose.md](plannotator-sponsor-review-plane-compose.md) | Sponsor review plane (hooks, Inbox, dual MCP) vs checklist gates; pair [Plannotator × TIED](../../docs/comparisons/plannotator-review-inbox-vs-tied-agent-management.md) + [harness platform taxonomy](../../tied-project/vocab/harness-platform-taxonomy.md) ([REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3](../../tied-project/requirements/REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3.yaml)). |
| **AWS MCHC harness arena × TIED** | [aws-mchc-harness-arena-compose.md](aws-mchc-harness-arena-compose.md) | Three-harness Strands bench vs **`tied_verify`**; pair [MCHC × TIED](../../docs/comparisons/aws-multi-coding-harness-compare-vs-tied-agent-management.md) + [HMEP vocab](../../tied-project/vocab/harness-model-eval.md) ([REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3](../../tied-project/requirements/REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3.yaml)). |
| **Hide This provable vs attributed × TIED proof boundary** | [provable-attributed-proof-boundary-compose.md](provable-attributed-proof-boundary-compose.md) | Provable vs attributed claim-class literacy; pair [Hide This × TIED](../../docs/comparisons/hide-this-content-addressed-trust-graph-vs-tied-agent-management.md) + [Open Governance compose](governance-sensing-proof-boundary-compose.md) ([REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3](../../tied-project/requirements/REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3.yaml)). |
| **Open Governance sensing × TIED proof boundary** | [governance-sensing-proof-boundary-compose.md](governance-sensing-proof-boundary-compose.md) | Odourless-zone literacy for the software-delivery slice; pair [Open Governance × TIED](../../docs/comparisons/open-governance-cannot-sense-vs-tied-agent-management.md) + [Ludanyi × TIED](../../docs/comparisons/andras-ludanyi-illusion-of-measurement-judgment-cooperation-vs-tied-agent-management.md) ([REQ-TIED_OPEN_GOVERNANCE_SENSING_WAVE3](../../tied-project/requirements/REQ-TIED_OPEN_GOVERNANCE_SENSING_WAVE3.yaml)). |
| **DeFragment provenance labels × TIED harness claims** | [defragment-provenance-labels-compose.md](defragment-provenance-labels-compose.md) | RIG Tier A/B analog for harness output, **MCP-read**, and comparison prose; pair [DeFragment × TIED](../../docs/comparisons/defragment-genai-safety-whole-endeavor-vs-tied-agent-management.md) + [OGS compose](governance-sensing-proof-boundary-compose.md) + [provable-attributed compose](provable-attributed-proof-boundary-compose.md) ([REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3](../../tied-project/requirements/REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3.yaml)). |
| **DeFragment deployment variance × envelope** | [defragment-deployment-variance-envelope-compose.md](defragment-deployment-variance-envelope-compose.md) | Optional `deployment_context_variances[]` for reported-vs-observed and FDE sustainment locators; pair [DeFragment deployment × TIED](../../docs/comparisons/defragment-simplifying-genai-technology-deployment-vs-tied-agent-management.md) + [provenance compose](defragment-provenance-labels-compose.md) + [pre-handoff charter](pre-handoff-verification-charter.md) ([REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3](../../tied-project/requirements/REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3.yaml)). |
| **LangChain goal engineering × TIED feedback scope** | [goal-engineering-feedback-scope-compose.md](goal-engineering-feedback-scope-compose.md) | Goal-aligned scope + tacit-context literacy; pair [goal × TIED](../../docs/comparisons/langchain-goal-engineering-vs-tied-agent-management.md) + [harness × TIED (row 15)](../../docs/comparisons/langchain-harness-engineering-vs-tied-agent-management.md) ([REQ-TIED_LANGCHAIN_GOAL_ENGINEERING_WAVE3](../../tied-project/requirements/REQ-TIED_LANGCHAIN_GOAL_ENGINEERING_WAVE3.yaml)). |
| **Furmanov factory profile × TIED** | [furmanov-factory-profile-compose.md](furmanov-factory-profile-compose.md) | PASS vs structure + **check-trace** literacy; pair [Furmanov × TIED](../../docs/comparisons/afurmanov-harness-profiler-vs-tied-agent-management.md) + [harness rows 14–15](../../docs/comparisons/cursor-harness-engineering-vs-tied-agent-management.md) ([REQ-TIED_FURMANOV_FACTORY_PROFILE_WAVE3](../../tied-project/requirements/REQ-TIED_FURMANOV_FACTORY_PROFILE_WAVE3.yaml)). |
| **Meta Astryx design system × TIED** | [meta-astryx-ds-agent-plane-compose.md](meta-astryx-ds-agent-plane-compose.md) | Dual-plane literacy (**AGENTS.md**, **`current`** records, vibe-tests vs gates); pair [Meta Astryx × TIED](../../docs/comparisons/meta-astryx-design-system-vs-tied-agent-management.md) + [harness taxonomy](../../tied-project/vocab/harness-platform-taxonomy.md) ([REQ-TIED_META_ASTRYX_DESIGN_SYSTEM_WAVE3](../../tied-project/requirements/REQ-TIED_META_ASTRYX_DESIGN_SYSTEM_WAVE3.yaml)). |
| **Breunig prompt debt × TIED** | [breunig-prompt-debt-compose.md](breunig-prompt-debt-compose.md) | Dual contract (AGENTS/skills procedure vs REQ/tests specification); pair [client eval playbook](prompt-debt-client-eval-playbook.md) + [Breunig × TIED](../../docs/comparisons/dbreunig-prompt-debt-vs-tied-agent-management.md) + MCM row **22** ([REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3](../../tied-project/requirements/REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3.yaml)). |
| **Farley executable spec × TIED** | [farley-executable-spec-compose.md](farley-executable-spec-compose.md) | Acceptance/BDD product plane vs TIED token + pseudo-code + gates; pair [Farley × TIED](../../docs/comparisons/dave-farley-spec-must-be-executable-vs-tied-agent-management.md) + [AI-SDLC factory](../../docs/comparisons/ai-sdlc-atdd-software-factory-vs-tied.md) + MCM row **6** ([REQ-TIED_FARLEY_EXECUTABLE_SPEC_WAVE3](../../tied-project/requirements/REQ-TIED_FARLEY_EXECUTABLE_SPEC_WAVE3.yaml)). |
| **Tornhill AI-first workflow × TIED** | [farley-executable-spec-compose.md](farley-executable-spec-compose.md#inspectable-boundary-tests-tornhill-literacy) | Inspectable boundary + E2E-as-design tension + client commit guard on shared Farley compose; pair [Tornhill × TIED](../../docs/comparisons/adamtornhill-ai-first-workflows-strategic-weapon-vs-tied-agent-management.md) + [AI-SDLC factory](../../docs/comparisons/ai-sdlc-atdd-software-factory-vs-tied.md) ([REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3](../../tied-project/requirements/REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3.yaml)). |
| **HackerNoon observability contract × TIED intent/verify** | [hackernoon-observability-contract-compose.md](hackernoon-observability-contract-compose.md) | Observably-dead literacy + opt-in **receipt contract** CI; pair [HackerNoon × TIED](../../docs/comparisons/hackernoon-observability-contract-ci-vs-tied-agent-management.md) + [Open Governance compose](governance-sensing-proof-boundary-compose.md) ([REQ-TIED_HACKERNOON_OBSERVABILITY_CONTRACT_WAVE3](../../tied-project/requirements/REQ-TIED_HACKERNOON_OBSERVABILITY_CONTRACT_WAVE3.yaml)). |
| **XY.AI agent credential scope × TIED** | [agent-credential-scope-compose.md](agent-credential-scope-compose.md) | Names-in-scope (no values) for production credentials; prefer short-lived scoped agent tokens per client policy; pair [XY.AI × TIED](../../docs/comparisons/xy-ai-securing-agentic-ai-era-vs-tied-agent-management.md) + [XY.AI capture](../../docs/comparisons/xy-ai-securing-agentic-ai-era.md) ([REQ-TIED_XY_AI_AGENT_CREDENTIAL_SCOPE_WAVE3](../../tied-project/requirements/REQ-TIED_XY_AI_AGENT_CREDENTIAL_SCOPE_WAVE3.yaml)). |
| **Netflix observability ontology comparison** | [netflix-ontology-driven-observability-vs-tied-agent-management.md](../../docs/comparisons/netflix-ontology-driven-observability-vs-tied-agent-management.md) | Operational identity graph × TIED vocabulary/PRELOAD compose; Wave 3: matrix §2 row 17, [vocabulary-layer operational identity](vocabulary-layer-tied-leap-citdp.md#operational-identity-vs-meaning-ownership-compose), HTOL Netflix source study ([REQ-TIED_NETFLIX_ONTOLOGY_OBSERVABILITY_WAVE3](../../tied-project/requirements/REQ-TIED_NETFLIX_ONTOLOGY_OBSERVABILITY_WAVE3.yaml)). |
| **LangWatch agent refactor compose** | [langwatch-bounded-operator-skim.md](../../tied-project/working/REQ-TIED_LANGWATCH_AGENT_REFACTOR_WAVE3/langwatch-bounded-operator-skim.md) | Bounded operator Wave 3: matrix §2 row 18, [port backlog](../../tools/bundled-prompt-type-skills/prompt-shared/session-handoff-structure.md#port-backlog-optional--long-agent-branches), eval framework narrative control, **`merge_miss`** corpus ([REQ-TIED_LANGWATCH_AGENT_REFACTOR_WAVE3](../../tied-project/requirements/REQ-TIED_LANGWATCH_AGENT_REFACTOR_WAVE3.yaml)); Wave 2 analysis may be operator-local. |
| **Tests vs checker-backed claims** | [tests-vs-checker-backed-claims.md](tests-vs-checker-backed-claims.md) | Claim-class table (tests, **`pseudocode_validate`**, gates, external proof checkers); compose from Anthropic FV appendix — doc-only, no new MCP authority. |
| **morluto/rea reverse engineering comparison** | [morluto-rea-reverse-engineering-vs-tied-agent-management.md](../../docs/comparisons/morluto-rea-reverse-engineering-vs-tied-agent-management.md) | **Start:** [rea-with-tied-operator-guide.md](../../tied-project/working/DOC-MORLUTO-REA-COMPARISON/rea-with-tied-operator-guide.md); skim [dual-mcp-operator-checklist.md](../../tied-project/working/DOC-MORLUTO-REA-COMPARISON/dual-mcp-operator-checklist.md) before sessions; findings → **`@add-feature` to the TIED system**; [Wave 1 capture](../../docs/comparisons/morluto-rea-reverse-engineering.md); [matrix §2 row 19](../../docs/comparisons/methodology-composition-matrix.md#section-2-layer-c-adjacent-frameworks). |

---

## Scenario → start here

| Situation | Start at | Also open |
| --- | --- | --- |
| Compact feature in Cursor (store README) | Root [README.md](../../README.md#compact-feature-rhythm) → **Compact feature rhythm** | [Multi-harness entry matrix](#multi-harness-entry-matrix-cursor-vs-claude-code); **Checklist** for REQ semantics |
| New requirement | **Checklist** → `session-bootstrap` | **Pseudo-code** Track A; project YAML indexes below |
| Multi-REQ program oversight | **Program task register** → copy template to `working/PROGRAM-TASK-REGISTER.md` | **Checklist** per REQ unchanged; advisory `sub-program-register-reconcile` at close-out when register exists |
| Proposed concept (impact, risks, costs before costly work) | [**Concept impact inquiry**](../../docs/tied-concept-impact-inquiry.md) | RESOLVE via **Vocabulary**; escalate to **Checklist** / CITDP when sponsor proceeds |
| External workflows, integrators, undocumented ops behavior (brownfield externalities) | [**Operating environment externalities**](../../docs/tied-operating-environment-externalities.md) | **Vocabulary** `operating-environment-externalities.md`; BBCE + brownfield intent elevation; then **Checklist** / CITDP |
| External vendor article or product methodology (capture → compare → improve) | [**External service three-wave comparison**](external-service-three-wave-comparison-template.md) | Wave 1–2: `non-tied-plan` under `docs/comparisons/`; Wave 3: bundle doc/skill or **`add-feature`** when behavior changes; **Harness trace observation** when trace/metrics compose applies |
| Program comprehension (EDPC umbrella) | [EDPC_Methodology_and_Workflows.md](./EDPC_Methodology_and_Workflows.md) | **Vocabulary** [edpc-comprehension.md](../vocab/edpc-comprehension.md); Tracker `brownfield_intent_elevation.engagement: edpc_full` with `mode: pilot` or `strict`; optional `edpc_engagement` (tier, charter, access matrix, target repo); `[PROC-EDPC_COMPREHENSION]`; MCP `tied_edpc_*` (see **EDPC orchestration** below); optional **`@workflow-visualization`** → `docs/<project>-workflows.md`; store program [PLAN.md](../../tied-project/working/REQ-TIED_EDPC_COMPREHENSION/PLAN.md) |
| Legacy / architecture recovery (EASAR receipts — workflow **B**) | [evidence-assured-software-architecture-recovery.md](../../docs/methodologies/evidence-assured-software-architecture-recovery.md) §7 | **Vocabulary** [easar-recovery.md](../../tied-project/vocab/easar-recovery.md) → prefer **EDPC** row for new engagements; `[PROC-EASAR_RECOVERY]` nested under EDPC baseline; Tracker `easar_full` is a **deprecated alias** of `edpc_full`; brownfield intent elevation doc |
| Certifiability / external appraisal readiness (EDSE) | [TIED Experience Hub — sponsor lens](../../docs/tied-experience/sponsor-lens.md) · [engineer lens](../../docs/tied-experience/engineer-agent-lens.md) | **Vocabulary** [process-certification-readiness.md](../../tied-project/vocab/process-certification-readiness.md); [certification-of-workflows.md](../../docs/methodologies/certification-of-workflows.md); `[REQ-TIED_PROCESS_CERTIFICATION_READINESS]` MCP/CLI (`tied certification …`) |
| Change existing behavior | **Checklist** → `change-definition` | **Processes** § `[PROC-CITDP]`; **Change records** |
| Fresh store clone / deliver TIED to a client | Root [README.md](../../README.md) § Quick start → **Primary operator delivery path** | [tools/bootstrap/README.md](../../tools/bootstrap/README.md); `how install-matrix` after `source scripts/build-commands.sh` |
| Initial repo overview (post-install) | [client-project-overview-writing.md](client-project-overview-writing.md) → **`@project-overview`** | Template [project-overview.v1.template.md](../templates/project-overview.v1.template.md); advisory checklist slug `client-project-overview`; then **Checklist** for first REQ |
| Polyglot repo / second implementation language | [multi-language-client-implementation.md](multi-language-client-implementation.md) | Glossary [multi-language-implementation.md](../vocab/multi-language-implementation.md); template [multi-language-test-strategy.v1.template.md](../templates/multi-language-test-strategy.v1.template.md); `[PROC-MULTI_LANGUAGE_CLIENT]` |
| Upgrade TIED methodology | **methodology-migration.md** → Phase 0 | **Rules**, refreshed TIED YAML MCP, and the per-request Tracker |
| TIED already updated; code/tests lag | [tied-first-implementation-procedure.md](tied-first-implementation-procedure.md) (**TIED-first**) | **Checklist** with verify-only REQ/ARCH/IMPL steps |
| Bug fix | **Checklist** → `session-bootstrap` | Add REQ at `author-requirement` if missing |
| Anthropic-style review compose (charters, convergence, eval corpus, DevOps appendix) | **Claude review comparison** → [compose snapshot](../../docs/comparisons/claude-code-team-code-review-vs-tied.md#compose-status-snapshot) | Quick reads: pre-handoff charter, risk-tier playbook, review convergence, incident/revert corpus, client DevOps appendix; **Vocabulary** `review convergence` in [quality-assurance.md](../../tied-project/vocab/quality-assurance.md) |
| Fidelity research | **tied-fidelity-research.md** | Read-only stages 0–4 audit; preserve evidence; promote only after adjudication |
| New staged feature | **tied-feature-onboarding.md** → `tied init` | `.cursor/skills/tied-yaml/scripts/tied.sh feature new`; use the feature-orchestration MCP tools for lifecycle work |
| Tests/code diverged from IMPL | **Pseudo-code** § LEAP micro-cycle | **Processes** § `[PROC-LEAP]`; checklist `sub-leap-micro-cycle` |
| Repair without full new REQ | **Checklist** + **Pseudo-code** Track B or C | Same LEAP order |
| Claude Code client bootstrap | **Multi-harness entry matrix** (below) → **Rules** + **Checklist** `session-bootstrap` | [Claude Code × TIED multi-harness plan](../../docs/comparisons/claude-code-tied-multi-harness-plan.md); run `./tied-install.sh` (installs `.claude/skills/`, repo-root `.mcp.json` safe-merge for `tied-yaml`) |

---

## Multi-harness entry matrix (Cursor vs Claude Code)

**Traceability:** [REQ-TIED_CLAUDE_HARNESS](../requirements/REQ-TIED_CLAUDE_HARNESS.yaml) · sponsor decision #6 in [claude-code-tied-multi-harness-plan.md](../../docs/comparisons/claude-code-tied-multi-harness-plan.md).

Use this matrix to pick the **entry surface** and **state layer** without conflating REQ-scoped checklist work with FEAT lifecycle orchestration. **`AGENTS.md`** remains canonical on every harness; optional **`CLAUDE.md`** is a thin Claude-only delta after bootstrap.

| Work kind | Primary entry | Skill / tool surface | Canonical state |
| --- | --- | --- | --- |
| **REQ-scoped change** (new requirement, behavior change, bug tied to `[REQ-*]`) | **Prompt Composer** global skills | **Cursor:** `.cursor/skills/` (installed by `tied-install.sh`) · **Claude Code:** `.claude/skills/` (same bundles, copy-default) — e.g. `/add-feature`, `/refine-plan`, `/build-plan`, `/close-out` | Project **`tied/`** YAML + per-request **`working/{REQ-TOKEN}/`** (linked plan, CITDP, Authoritative Tracker) |
| **FEAT lifecycle** (staged product feature, canonical FEAT views) | **Feature orchestrator** | `tied init` / `tied.sh feature …` and feature-orchestration MCP tools; skills under `.cursor/skills/` or `.claude/skills/` as needed for YAML edits | **`tied/features/`** + feature MCP workflow (not a substitute for REQ checklist when semantics live in `[REQ-*]`) |
| **Mutate project TIED YAML** (either harness) | **TIED YAML MCP** or **`tied-cli.sh`** | Same server and CLI on both harnesses; confirm **`tied_config_get_base_path`** points at this repo’s **`tied/`** before writes | Index + detail YAML under **`tied/`** (methodology under **`tied-bundle/`** is read-only) |

### Operating modes (do not conflate)

| Mode | Who drives turns | Evidence accepted for automation |
| --- | --- | --- |
| **Interactive Prompt Composer** | Human in IDE (`/build-plan`, …) | MCP / **`tied-cli`** writes; manual Tracker updates — **not** agentstream receipts |
| **Semi-automated** | Same skills + operator updates Tracker slugs | Typed **`evidence_refs`** on the Authoritative Tracker |
| **`tied agentstream`** | Shell / CI checklist driver | Tracker receipts + harness-specific **AgentDriver** contracts (`--harness cursor` reference; `--harness claude` fixture-gated) |

Vocabulary: [agentstream.md](../vocab/agentstream.md), [prompt-composer.md](../vocab/prompt-composer.md).

---

## Data you edit (not prose docs)

| Nickname | Path | Role |
| --- | --- | --- |
| **Requirements** | `tied-project/requirements.yaml`, `tied-project/requirements/` | What and why (`[REQ-*]`). |
| **Architecture** | `tied-project/architecture-decisions.yaml`, `tied-project/architecture-decisions/` | Design choices (`[ARCH-*]`). |
| **Implementation** | `tied-project/implementation-decisions.yaml`, `tied-project/implementation-decisions/`, `IMPL-*-pseudocode.md` | Behavior spec (`[IMPL-*]`). |
| **Token registry** | `tied-project/semantic-tokens.yaml` | Every `[REQ-*]`, `[ARCH-*]`, `[IMPL-*]`, `[PROC-*]`. |
| **CITDP records** | `tied-project/citdp/CITDP-*.yaml` | Change-analysis audit trail. |
| **Methodology** (read-only) | `tied-bundle/` | Inherited tokens; refreshed by `tied-install.sh`; do not edit. |
| **Domain names** | `tied-project/vocab/routing.md` → matched glossaries | PRELOAD via routing index before reading YAML or source; full `domain-references.md` on demand for cross-topic. |

Guides for YAML shapes: [requirements.md](requirements.md), [architecture-decisions.md](architecture-decisions.md), [implementation-decisions.md](implementation-decisions.md), [semantic-tokens.md](semantic-tokens.md), [detail-files-schema.md](detail-files-schema.md).

---

## Tooling (when mutating YAML)

| Nickname | Location | Role |
| --- | --- | --- |
| **YAML tools index** | [tied-yaml-agent-index.md](tied-yaml-agent-index.md) | Maps skill, runbook, validation loop. |
| **tied-cli** | `.cursor/skills/tied-yaml/scripts/tied-cli.sh` | Primary write path for project YAML. |
| **Without MCP** | [using-tied-without-mcp.md](using-tied-without-mcp.md) | Documented manual workflow. |

### Adherence ergonomics and DAE quick wins (`tied` CLI — Waves 1–2)

From the repo root (or any client with `@tied/cli` on `PATH`), these subcommands **compose** existing MCP gate tools — they do not fork gate semantics.

| Command | Purpose | Exit codes |
| --- | --- | --- |
| `tied gate check --request-token REQ-… --phase pre_implementation\|verification\|close_out` | Calls `tied_checklist_gate_validate` with Tracker + CITDP paths (defaults under `working/{REQ}/` and `tied-project/citdp/`). Optional `--slug`, `--tracker`, `--citdp`, `--project-root`, `--check-branch` (hard-fail on branch mismatch vs CITDP `branch:` or Tracker `execution_evidence.branch`; opt-out via `tied-project/config.yaml` `dae.branch_check: false` or CITDP `branch_check: skip`). | `0` allowed; `1` blocked; `2` misconfig / MCP down |
| MCP **`tied_gate_check`** | Same composition as **`tied gate check`** (returns `allowed`, `exit_code`, `receipt_path`, `reasons[]`). | Same exit semantics in `exit_code` |
| `tied branch check --request-token REQ-…` | Standalone W2a branch hygiene (same algorithm as `--check-branch`). | `0` match/skip; `1` mismatch; `2` not a git repo |
| `tied next [--request-token REQ-…]` | Discovers Authoritative Tracker(s), prints the first pending checklist **slug** in YAML order plus open REQ tokens and CITDP draft phases. | `0` recommendation; `1` no pending work; `2` ambiguous trackers |
| `tied handoff validate --path …` | Validates additive `working/{REQ}/handoffs/{phase}.yaml` (schema v1); does **not** replace `request-evidence-envelope.v1.json`. | `0` valid; `1` schema errors |

MCP `pseudocode_validate` accepts optional `leakage_lint` (default on) and `gate_mode` for W2b host-syntax leakage rules. CITDP template documents `size`, `gate_profile`, and `express_lane` (Wave 2c). Optional **diff-scoped change-risk report** hooks (upstream DAE CP7 / CRAP metric) are documented on checklist slugs `verification-gate` and `traceable-commit` when CITDP `diff_scoped_crap: true` (Wave 2d; default off). After successful `quality_evidence_collect_manifest`, `collectVerificationEvidence` invokes `runOptionalDiffScopedCrapAfterManifest` when CITDP enables the hook (R2 / RISK-DAE-009); report JSON under `working/{REQ}/evidence/diff-scoped-crap-{timestamp}.json`. Tests: `mcp-server/src/diff-scoped-crap.test.ts`, `mcp-server/src/quality-evidence-collection.test.ts`.

### Validation depth (Wave 3)

MCP **`pseudocode_analyze`** accepts **`closure_join_report: true`** with **`request_token`**, **`impl_tokens[]`**, optional path globs, and **`persist_closure_report`** (default true) to write `working/{REQ}/evidence/closure-join-{timestamp}.json`. Implementation: `mcp-server/src/analysis/closure-join-report.ts`. Mechanical vs LLM judgment boundaries: [`pseudocode-writing-and-validation.md`](pseudocode-writing-and-validation.md) § Mechanical checks vs LLM judgment.

Set `TIED_BASE_PATH` to this project’s `tied/` (or pass `--project-root`) before gate checks. Receipts may persist under `working/{REQ}/gates/` when gate persistence is configured in CITDP/Tracker.

### EDPC comprehension orchestration (v1)

Traceability: [REQ-TIED_EDPC_COMPREHENSION](../../tied-project/requirements/REQ-TIED_EDPC_COMPREHENSION.yaml) · `[PROC-EDPC_COMPREHENSION]` in [processes.md](processes.md).

Use when the sponsor task is **tier-bounded investigation choreography** on a target repository (not certifiability claims, not a substitute for the full **Checklist** on feature work in that repo).

| Mechanism | Operator entry | Notes |
| --- | --- | --- |
| **Engagement facet** | Authoritative Tracker YAML | `brownfield_intent_elevation.engagement: edpc_full`; requires `mode: pilot` or `strict`. Deprecated `easar_full` hits the same code path with a diagnostic. |
| **Tier + charter** | `edpc_engagement` on Tracker | `evidence_access_tier` one of `source_static`, `toolchain_readonly`, `source_change`; paths to `engagement-charter.v1.yaml` and `evidence-access-matrix.v1.yaml`; `target_repository_root` (absolute). |
| **Access validate** | MCP `tied_edpc_access_validate` | Fail-closed matrix vs tier before dogfood or publish. |
| **Engagement validate** | MCP `tied_edpc_engagement_validate` | Charter + facet consistency with gate Tracker fields. |
| **Workflow route** | MCP `tied_edpc_workflow_route` | Deterministic A–G step list for tier (strips D/E when tier blocks). |
| **Publish** | MCP `tied_edpc_publish_build` | SCM/publish manifest + explicit `gaps[]` — no silent universal health (EDPC §16). |
| **Compose (no duplicate)** | Existing MCP | EASAR receipts (`tied_easar_*`), brownfield validator, source graph, claims review, adversarial inquiry, request evidence envelope — sequenced by `[PROC-EDPC_COMPREHENSION]`, not merged ledgers. |
| **Gates** | `tied gate check` / `tied_checklist_gate_validate` | Integrated depth: identity-bound inquiry + activation at `pre_implementation`, `verification`, `close_out`; absolute `gates_dir` / `ledger_path` or cwd = repo root when persisting receipts. |

Proof boundaries (v1): tier caps agent actions; dogfood on the TIED store at `toolchain_readonly` does not prove target-system health; workflows D/E and continuous G deferred per methodology non-goals.

### Verification charter (Wave 4 — opt-in)

Traceability: [REQ-TIED_DAE_VERIFICATION_CHARTER](../requirements/REQ-TIED_DAE_VERIFICATION_CHARTER.yaml) (child of [REQ-TIED_DAE_INCORPORATION](../requirements/REQ-TIED_DAE_INCORPORATION.yaml) program Wave 4).

Charter tools are **off by default**. Enable only when **both** hold:

1. CITDP `record_identity.verification_charter: true` (and optional `mutation_cache`, `disjoint_verifier: required`, `gauntlet:` block).
2. Project manifest / policy documents charter opt-in (same charter-off default as program PLAN).

| Tool | When | MCP / module |
| --- | --- | --- |
| **Disjoint verifier** | `disjoint_verifier: required` at `verification` / `close_out` | `tied_checklist_gate_validate` — pass `evidence.adherenceLedger` + `evidence.verifierSessionId`; waiver via `disjoint_verifier_waiver` (owner + expiry) |
| **Mutation cache** | `mutation_cache: true` after composition-green diff list | `buildMutationCacheReport` in `mcp-server/src/mutation-cache.ts`; pass `evidence.mutationCache` into gate validate at verification |
| **Gauntlet** | Optional `gauntlet.probes[]` after composition green, before E2E | `parseGauntletBlock` in `mcp-server/src/gauntlet-runner.ts` |

Fixtures: `working/REQ-TIED_DAE_INCORPORATION/fixtures/charter/verification-charter-minimal.yaml`, `fixtures/ledger/disjoint-verifier-mismatch.json`.

### Graph integrity (Wave 5)

Traceability: [REQ-TIED_DAE_INCORPORATION](../requirements/REQ-TIED_DAE_INCORPORATION.yaml) program Wave 5 (parent REQ; charter Wave 4 remains on [REQ-TIED_DAE_VERIFICATION_CHARTER](../requirements/REQ-TIED_DAE_VERIFICATION_CHARTER.yaml)).

| Mechanism | Operator entry | Notes |
| --- | --- | --- |
| **Ontology rules (W5a)** | MCP `tied_validate_consistency` with `ontology_rules: true` | Optional `adherence_ledger` + `verifier_session_id` for disjoint session check. Fails `ok` on ARCH/IMPL dependency cycles and duplicate detail paths; reports inverse REQ advisories in `ontology_issues[]`. |
| **Charter compliance table (W5b)** | `tied_checklist_gate_validate` at `pre_implementation` | Pass structured `evidence.charterCompliance` (immutable categories/tokens, touch set, new ARCH tokens, approval evidence). Blocks when immutable scope touched without remediation. Default clients unchanged when evidence omitted. |

Fixtures: `working/REQ-TIED_DAE_INCORPORATION/fixtures/graph/arch-cycle-minimal.yaml`, `fixtures/charter/immutable-req-touch.yaml`.

### Methodology client boundary (R4 — separate program)

Traceability: [REQ-TIED_METHODOLOGY_CLIENT_BOUNDARY](../requirements/REQ-TIED_METHODOLOGY_CLIENT_BOUNDARY.yaml) (**Planned**; independent of DAE incorporation). Executable plan: `working/REQ-TIED_METHODOLOGY_CLIENT_BOUNDARY/PLAN.md`. CITDP: `tied-project/citdp/CITDP-REQ-TIED_METHODOLOGY_CLIENT_BOUNDARY.yaml`.

| Phase | Intent | Operator note |
| --- | --- | --- |
| **A** | Pattern **#4** — optional bootstrap Unix read-only `tied-bundle/`, client pre-commit hook template for `tied-bundle/**`, CI path guard doc | Composes with MCP `detail-loader` / `yaml-loader` project-only writes; enter via **`build-plan`** remainder `Phase A` |
| **B** | Pattern **#2** — MCP bundled methodology read spike + migration gates | Bundled read optional (G2/G3); offline/air-gap cohorts stay on `tied-install.sh` — [offline runbook](methodology-client-boundary-offline-runbook.md) |

Policy anchor: `[PROC-TIED_METHODOLOGY_READONLY]` in [processes.md](processes.md).

**Offline / air-gapped refresh:** [methodology-client-boundary-offline-runbook.md](methodology-client-boundary-offline-runbook.md) (G4 — retain `./tied-install.sh` for `tied-bundle/`; `TIED_METHODOLOGY_BUNDLE_PATH` opt-in).

#### methodology-boundary-ci-guard (Phase A — advisory CI)

Compose with MCP `detail-loader` / `yaml-loader` rejection — hooks and CI add friction; they do **not** replace project-only MCP write guards.

**Bootstrap (opt-in, not default-on):**

```bash
./tied-install.sh --install-methodology-hook /path/to/client
# Unix only, explicit:
./tied-install.sh --methodology-readonly --install-methodology-hook /path/to/client
git -C /path/to/client config core.hooksPath .githooks
```

On Windows, use the hook template (via `--install-methodology-hook`) and CI guard first; Unix `chmod` read-only is skipped with operator guidance in bootstrap output.

**CI job pattern (copy-paste):** fail or warn when any changed path is under `tied-bundle/`:

```bash
# Advisory (exit 0 with message) — flip to required by setting MCB_CI_BLOCK=1
MCB_CI_BLOCK="${MCB_CI_BLOCK:-0}"
base="${GITHUB_BASE_REF:-origin/main}"
if git rev-parse --verify "$base" >/dev/null 2>&1; then
  range="$base...HEAD"
else
  range="HEAD~1..HEAD"
fi
hits="$(git diff --name-only "$range" -- 'tied/methodology' 'tied-bundle/**' || true)"
if [[ -n "$hits" ]]; then
  echo "Methodology boundary: diff touches read-only tied-bundle/ (refresh via tied-install.sh from TIED source):" >&2
  echo "$hits" >&2
  if [[ "$MCB_CI_BLOCK" == "1" ]]; then
    exit 1
  fi
fi
```

Local pre-commit equivalent: `.githooks/pre-commit` installed by `--install-methodology-hook` (see `tools/bootstrap/templates/pre-commit-methodology-guard.sh`).

After writes: `lint_yaml` on changed YAML + `tied_validate_consistency` (checklist `sub-yaml-edit-loop`).

On a fresh bootstrap with no project-specific REQ/ARCH/IMPL tokens, `tied_validate_consistency` should report `ok: true` once inherited methodology detail files resolve under `tied-bundle/`.

---

## Supporting docs (installed by bootstrap; not in core six)

`tied-install.sh` also copies these when missing. Use when the **Checklist** or **YAML tools index** points you there — not required on every task.

| Area | Files |
| --- | --- |
| Commit / release | `commit-guidelines.md` |
| MCP setup | `adding-tied-mcp-and-invoking-passes.md`, `ai-agent-tied-mcp-usage.md`, `yaml-update-mcp-runbook.md` |
| Automation | `req-impl-state-guide-agent-workflow.md`, `requirement-list-state-guide-agent-workflow.md` |
| Preload contract | `agent-preload-contract-template.yaml` → client `tied/agent-preload-contract.yaml` |
| Fidelity research | `tied-fidelity-research.md`, `pseudocode-fidelity-audit-agent-prompt.md` |
| Pseudo-code extras | `pseudocode-format-and-practices.md`, `pseudocode-validation-checklist.yaml`, `pseudocode-static-analysis-checklist.yaml`, `pseudocode-grammar.v1.md`, `pseudocode-grammar.v2.md`, `pseudocode-grammar-v2-migration.md`, `templates/impl-essence-pseudocode-template.md`, `scripts/audit-grammar-v2-default.mjs` |
| Vocab meta | `vocabulary-index-analysis-and-standards.md` |

---

## One-line agent prompt

> Follow **Rules**, resolve and preload **Vocabulary**, execute **Checklist** steps from a per-task **Tracker** copy, author/repair behavior in **Pseudo-code** before RED tests, apply **LEAP** on divergence, record new terms, persist **Change records** when behavior changes, mutate project YAML via **tied-cli**, and validate vocabulary plus `tied_validate_consistency`.

---

**TIED Methodology Version**: 4.1.0 · **Last updated**: 2026-10-19
