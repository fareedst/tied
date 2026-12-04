# Domain vocabulary index (full catalog, on-demand)

> **Primary directory entry:** [`routing.md`](routing.md) (~70 lines). This is the TIED methodology catalog; in clients it is installed under `tied-bundle/vocab/` and reached through the client-owned `tied-project/vocab/routing.md` handoff. Agents MUST read the client handoff first during PRELOAD. Do **not** read this full catalog at bootstrap.

**Scope:** Full on-demand directory for all TIED methodology vocabulary glossaries under the source `tied-project/vocab/` tree (installed in clients under `tied-bundle/vocab/`). Lists priority, scope, and cross-topic notes. This page is an **index only** — canonical terms live in the linked sibling files. Algorithms and step-by-step behavior stay in `tied-project/implementation-decisions/*-pseudocode.md`.

**Checklist path:** [`../docs/agent-req-implementation-checklist.yaml`](../../tied-bundle/docs/agent-req-implementation-checklist.yaml) sets the client handoff as the `VOCAB_INDEX` entry. Agents **CALL** `sub-vocabulary-sync` per [`../docs/processes.md`](../../tied-bundle/docs/processes.md) § `[PROC-VOCABULARY_INDEX]` at **three touchpoints**: **RESOLVE** at prompt intake (`translate-sponsor-intent`, `change-definition`); **PRELOAD** before reading TIED/docs/code (`session-bootstrap`, `impact-discovery`); **VALIDATE** before commit (`traceable-commit`). Inline during work: RESOLVE before naming; RECORD after artifact edits.

**Standards:** [`../docs/vocabulary-index-analysis-and-standards.md`](../../tied-bundle/docs/vocabulary-index-analysis-and-standards.md).

**See also:** [`../non-tied-plans/tied-store-rdb-navigator/RDB-READERS-GUIDE.md`](../non-tied-plans/tied-store-rdb-navigator/RDB-READERS-GUIDE.md) (DOC-TIED-RDB-ANALYSIS navigation) · [`routing.md`](routing.md) (primary entry / PRELOAD) · [`../docs/client-development-index.md`](../../tied-bundle/docs/client-development-index.md) · [`tied-methodology.md`](tied-methodology.md) · [`tied-yaml-mcp.md`](tied-yaml-mcp.md) · [`tied-product-configuration.md`](tied-product-configuration.md) · [`project-operations-mcp.md`](project-operations-mcp.md) · [`operating-environment-externalities.md`](operating-environment-externalities.md) · [`feedback-to-tied.md`](feedback-to-tied.md) · [`leap-proposal-queue.md`](leap-proposal-queue.md) · [`harness-platform-taxonomy.md`](harness-platform-taxonomy.md) · [`agentstream.md`](agentstream.md) · [`agent-stream-ruby.md`](agent-stream-ruby.md) · [`pseudocode-and-citdp.md`](pseudocode-and-citdp.md) · [`quality-assurance.md`](quality-assurance.md) · [`fidelity-research.md`](fidelity-research.md) · [`residuality.md`](residuality.md) · [`behavior-bounded-change-engineering.md`](behavior-bounded-change-engineering.md) · [`context-adaptive-engineering.md`](context-adaptive-engineering.md) · [`prompt-composer.md`](prompt-composer.md) · [`feature-orchestration.md`](feature-orchestration.md) · [`decision-copilot.md`](decision-copilot.md) · [`config-discovery.md`](config-discovery.md) · [`as-operated-baseline.md`](as-operated-baseline.md)

---

## Directory entry (bootstrap)

| Document | Role |
|----------|------|
| [`routing.md`](routing.md) | **Primary** `tied-project/vocab/` entry — keyword → glossary routing for PRELOAD |

---

## Canonical glossaries

| Priority | Document | Scope |
|----------|----------|-------|
| 0 | [`domain-references.md`](domain-references.md) | This full catalog (on-demand) |
| 1 | [`tied-methodology.md`](tied-methodology.md) | TIED layout, semantic tokens, registry atoms and distributed facets, traceability graph, module validation, bootstrap, methodology vs project YAML, PROC-* process names |
| 2 | [`tied-yaml-mcp.md`](tied-yaml-mcp.md) | TIED YAML MCP server, `tied-cli`, bundled skill, validation/verify/cycles/backlog/scoped analysis |
| 2j | [`external-investigation-mcp.md`](external-investigation-mcp.md) | Dual MCP seam, REA Evidence, investigation-to-add-feature handoff; operator guide [`rea-with-tied-operator-guide.md`](../working/DOC-MORLUTO-REA-COMPARISON/rea-with-tied-operator-guide.md) |
| 2a | [`tied-product-configuration.md`](tied-product-configuration.md) | First-party TIED product configuration: env allowlist, env classes, spawn-injected vs shell export, `[REQ-TIED_ENVIRONMENT_VARIABLE_POLICY]` |
| 2c | [`harness-platform-taxonomy.md`](harness-platform-taxonomy.md) | Sponsor ↔ TIED bridge: model, vendor agent harness, vendor platform, `tied agentstream`, workflow trial orchestrator, platform-adjacent governance, WF matrix dimensions |
| 2c | [`harness-model-eval.md`](harness-model-eval.md) | HMEP, `@tied/harness-eval`, HARNESS_EVAL_STORE, stream-json import, configuration fingerprint, SC-HMEP-M1, engineering-suite-v1 |
| 2c | [`harness-metering-canary.md`](harness-metering-canary.md) | Metering canary, wf-meter-01, PROMPT-WF-METER-01, metering-canary-suite-v1, D-PROOF-BOUNDARY-CANARY, HMEP import calibration |
| 2c | [`project-operations-mcp.md`](project-operations-mcp.md) | Project lint, git hygiene, sponsor questions MCP tools; `/xlate` and `/unblock` skills |
| 2e | [`operating-environment-externalities.md`](operating-environment-externalities.md) | OEE: external workflows, compatibility ledger, operating-environment dependency management |
| 2f | [`easar-recovery.md`](easar-recovery.md) | EASAR Mode C, recovery engagement, Stage 7 validation cases, receipt schemas, `[PROC-EASAR_RECOVERY]` |
| 2h | [`process-certification-readiness.md`](process-certification-readiness.md) | EDSE certifiability readiness, normative process spec, conformance/capability profiles, 12207 reference mapping, independent assessment, assessor pack, non-certifying external appraisal, `[PROC-PROCESS_CERTIFICATION_READINESS]` |
| 2i | [`edpc-comprehension.md`](edpc-comprehension.md) | EDPC program comprehension, evidence-access tiers, SCM shell, workflows A–G, engagement charter, claims ledger, `[PROC-EDPC_COMPREHENSION]` |
| 2k | [`as-operated-baseline.md`](as-operated-baseline.md) | As-operated baseline vs VRAI, RDB phases 0–7, snapshot-A/B, `as_operated_baseline` checklist facet, `[PROC-TIED_AS_OPERATED_BASELINE]` |
| 2g | [`context-adaptive-engineering.md`](context-adaptive-engineering.md) | CASE / EDSE practice layer, practice contracts, context profiles, deterministic selection, reassessment receipts, method-effectiveness readout, `[PROC-CONTEXT_ADAPTIVE_PRACTICE]` |
| 2b | [`feedback-to-tied.md`](feedback-to-tied.md) | Upstream feedback artifact (`feedback.yaml`) and MCP export |
| 2l | [`agent-web-semantic-coordination.md`](agent-web-semantic-coordination.md) | Agent-web read-only coordination: semantic snapshot, present truth, causal history, pending-work register, change feed, gap signal, capability index, observation-only, `REQ-ACW-*` |
| 3 | [`leap-proposal-queue.md`](leap-proposal-queue.md) | Non-canonical LEAP proposals, audit, diff/session import |
| 4 | [`agentstream.md`](agentstream.md) | **`@tied/agentstream`** (TypeScript default, Phase **4d**): pipeline, checklist, executor, MCP preflight; legacy Go tree removed |
| 4c | [`agent-instruction-markdown.md`](agent-instruction-markdown.md) | instruction-contract.v1, emitter/corpus validator modes, opt-in checklist emit, shell-like tasks, `[REQ-TIED_MARKDOWN_PROCESS_SEMANTICS]` |
| 4b | [`agent-stream-ruby.md`](agent-stream-ruby.md) | Historical Ruby ATDD (removed Phase **4b**); `IMPL-ATDD-*` and naming-bridge terms only |
| 5 | [`pseudocode-and-citdp.md`](pseudocode-and-citdp.md) | Domain vocab vs IMPL grammar; three-way alignment; CITDP record naming |
| 5b | [`quality-assurance.md`](quality-assurance.md) | Quality attributes, assurance profiles, evidence matrices, evidence provenance, proof boundaries, residual-risk decisions, the evidence chain profile, and the evidence chain statistics report |
| 5c | [`fidelity-research.md`](fidelity-research.md) | Fidelity findings, specification state, origin layer, divergent edge, read-only research profile, finding lifecycle, evidence provenance |
| 5d | [`prompt-composer.md`](prompt-composer.md) | TIED-source-only Prompt Composer, prompt types, global prompt skills, explicit router, prompt envelope, shared references, and client skill installation; glossary not installed into clients |
| 5e | [`feature-orchestration.md`](feature-orchestration.md) | Feature manifests, lifecycle, clarification and constitution gates, task graphs, generated views, onboarding, migration, and client publication |
| 5f | [`async-methodology.md`](async-methodology.md) | Async methodology: seven semantic classes, optional v1 contract rows, REQ/ARCH/IMPL naming bridges, proof boundaries |
| 5poly | [`multi-language-implementation.md`](multi-language-implementation.md) | Polyglot clients: implementation spine, behavioral ARCH, language suffix, parity classes A/B/C; see [multi-language-client-implementation.md](../../tied-bundle/docs/multi-language-client-implementation.md) |
| 5g | [`decision-copilot.md`](decision-copilot.md) | Jev / System One decision coprocessor, shadow routing, noul gates, harness fail-closed blocking, bounded semantic decision engine, decision role taxonomy |
| 5h | [`residuality.md`](residuality.md) | Residuality Theory stressors, residues, attractors, stressor-residue records, discovery loop |
| 5i | [`behavior-bounded-change-engineering.md`](behavior-bounded-change-engineering.md) | BBCE behavioral slices, change locality, declared change surface, boundary violations |
| 5j | [`sponsor-agent-relationship.md`](sponsor-agent-relationship.md) | Sponsor, agent, reviewer roles; instrument vs person branch; agency boundary; hinge fields; consequence ladder; reversible/costly choices |
| — | [`config-discovery.md`](config-discovery.md) | Planned layered YAML config (stub; `(proposed)` terms) |
| — | [`visual-encoding-domains.md`](visual-encoding-domains.md) | Seven `dom.*` semantic domains, layer/plan/edge axes, encoding sheet, accessibility gate |
| — | [`term-domain-color-index.md`](term-domain-color-index.md) | Parallel map: glossary term → primary `dom.*` (+ sub-role); regenerated via `build-term-index.mjs` |

---

## Authoring guides (not glossaries)

| Document | Role |
|----------|------|
| [`../docs/client-development-index.md`](../../tied-bundle/docs/client-development-index.md) | Minimal named set for CITDP + LEAP + TIED (Core seven, including domain vocabulary) |
| [`../docs/vocabulary-index-analysis-and-standards.md`](../../tied-bundle/docs/vocabulary-index-analysis-and-standards.md) | Meta-standard for glossary structure and TIED integration |
| [`../docs/vocabulary-layer-tied-leap-citdp.md`](../../tied-bundle/docs/vocabulary-layer-tied-leap-citdp.md) | Outreach: Vocab understanding vs TIED intent vs CITDP vs LEAP |
| [`../../docs/tied-domain-vocabulary-architecture.md`](../../docs/tied-domain-vocabulary-architecture.md) | Outreach: corpus/partition architecture, stewardship, projections, merged-read skew |
| [`../docs/tied-domain-vocabulary-research-prompt.md`](../../tied-bundle/docs/tied-domain-vocabulary-research-prompt.md) | Copy-paste agent prompt to author vocab corpora in client repos |
| [`../docs/pseudocode-writing-and-validation.md`](../../tied-bundle/docs/pseudocode-writing-and-validation.md) | IMPL pseudo-code lifecycle (not domain term registry) |
| [`../docs/implementation-decisions.md`](../../tied-bundle/docs/implementation-decisions.md) | IMPL grammar vocabulary (INPUT/OUTPUT/DATA/PRE/POST/EFFECTS/…) — distinct from domain vocab |

---

## Cross-topic notes

- **STDD / TIED repository layout:** canonical domain glossaries live at `tied-project/vocab/<topic>.md` (no `-vocabulary` filename suffix). Meta-standard: [`../docs/vocabulary-index-analysis-and-standards.md`](../../tied-bundle/docs/vocabulary-index-analysis-and-standards.md) § STDD convention. Other TIED client repos may use `docs/*-vocabulary.md` per the replication prompt; this repo uses `tied-project/vocab/`.
- **`tied agentstream`** / **`@tied/agentstream`** (TypeScript operator CLI) vs historical **agent-stream** (Ruby, removed) vs **run-feature-batch** shell drivers — define once in [`agentstream.md`](agentstream.md) and [`agent-stream-ruby.md`](agent-stream-ruby.md); link from both.
- **Domain vocabulary** (this tree) vs **IMPL grammar vocabulary** (INPUT/OUTPUT/DATA/PRE/POST/EFFECTS keywords) — define once in [`pseudocode-and-citdp.md`](pseudocode-and-citdp.md).
- **Pseudo-code Layer C gate** vs **Layer B validation** — `pseudocode_analyze` with `gate_mode: true` is a file-scoped, bounded static-analysis gate after Layer B and before RED tests; `pre-psa-grammar` may classify untouched legacy blocks but does not suppress errors in a changed sidecar submitted to Layer C. Define terms in [`pseudocode-and-citdp.md`](pseudocode-and-citdp.md).
- **Vocabulary layer** / **agent-control layer** — the peer control layer that resolves, preloads, records, and validates domain terms; canonical terms live in [`tied-methodology.md`](tied-methodology.md), while touchpoints are defined by `[PROC-VOCABULARY_INDEX]`.
- **Registry atoms vs distributed facets vs traceability graph** — **registry atoms** are authoritative token detail, IMPL sidecars, and canonical glossary terms; **distributed facets** are aligned partial views (traceability lists, block leads, code/test comments, working evidence). **Atomized traceability graph** names graph-closure validation; avoid **holographic** or **miniature copy of the whole system** as misleading metaphors. Define once in [`tied-methodology.md`](tied-methodology.md) § Registry atoms and distributed facets.
- **Prompt Composer / prompt-type skills** — canonical source-only terms for the versioned bundle and explicit router live in [`prompt-composer.md`](prompt-composer.md); distribution behavior for client skills is defined by [ARCH-PROMPT_TYPE_GLOBAL_SKILLS](../architecture-decisions/ARCH-PROMPT_TYPE_GLOBAL_SKILLS.yaml) and [IMPL-PROMPT_TYPE_GLOBAL_SKILLS](../implementation-decisions/IMPL-PROMPT_TYPE_GLOBAL_SKILLS.yaml). **Explicit skill invocation** (caller names `add-feature`, `refine-plan`, `build-plan`, or `close-out`) is authoritative; optional Jev W6 plan-skills shadow is advisory only — Jev W3 prompt-type suggestions must not override an explicit `@build-plan` or auto-invoke leaf skills ([`decision-copilot.md`](decision-copilot.md) W6 plan-skills adjunct).
- **YAML canonicalization** / **format metadata** — the canonical domain terms live in [`tied-methodology.md`](tied-methodology.md); MCP-specific `tied_yaml_format` and `yaml_format` terms live in [`tied-yaml-mcp.md`](tied-yaml-mcp.md). The typed `tied-yaml-canonical-v1` profile supersedes double-quoted scalar lint as the default `yaml_tool` behavior while retaining compatibility frontends. The repository scalar-style policy selects `wrapped` or `unwrapped` with repository-over-global precedence.
- **TIED base path** / **project YAML** vs **methodology YAML** — define once in [`tied-methodology.md`](tied-methodology.md); referenced from [`tied-yaml-mcp.md`](tied-yaml-mcp.md). **Client path env rename (2026-10-29):** canonical pair **`TIED_CLIENT_PROJECT_PATH`** / **`TIED_CLIENT_BUNDLE_PATH`** (legacy `TIED_BASE_PATH` / `TIED_METHODOLOGY_BUNDLE_PATH` until implemented) — see [`tied-yaml-mcp.md`](tied-yaml-mcp.md) § Recorded sponsor choice.
- **Methodology migration** / **client refresh** / **vocabulary merge mode** — a `tied-install.sh` refresh replaces only the inherited `tied-bundle/` snapshot, preserves project YAML and client-owned vocabulary, and uses `--merge-vocab` to add absent glossary files; canonical terms live in [`tied-methodology.md`](tied-methodology.md) and the operational procedure in [`../docs/methodology-migration.md`](../../tied-bundle/docs/methodology-migration.md).
- **Non-canonical LEAP proposals** (`leap-proposals/`) never mutate project TIED YAML — see [`leap-proposal-queue.md`](leap-proposal-queue.md).
- **Fidelity research** is read-only against audited projects; candidate findings and case reports belong in the research dataset, while remediation is a separately approved LEAP operation — see [`fidelity-research.md`](fidelity-research.md) and [`../docs/tied-fidelity-research-plan.md`](../../docs/tied-fidelity-research-plan.md).
- **Checker-backed claims vs tests vs `tied_verify`** — **checker-backed claim** and **theorem statement** are canonical in [`quality-assurance.md`](quality-assurance.md) (Phase 2 [REQ-TIED_TESTS_CHECKER_CLAIM_COMPOSE](../requirements/REQ-TIED_TESTS_CHECKER_CLAIM_COMPOSE.yaml)); operator compose in [tests-vs-checker-backed-claims.md](../../tied-bundle/docs/tests-vs-checker-backed-claims.md). Passing TIED tests is **empirical test pass**, not a **checker-backed claim**; **`tied_verify`** is verification-gated status, not external proof discharge.
- **Adversarial inquiry vs quality-assurance profiles vs pseudo-code validation** — three distinct checklist layers: (1) `[PROC-PSEUDOCODE_VALIDATION]` / `sub-pseudocode-validation-pass` gates IMPL contract structure and traceability without runtime claims; (2) [`quality-assurance.md`](quality-assurance.md) profiles and evidence matrices select risk-triggered assurance depth at `impact-discovery` / `risk-assessment`; (3) [`fidelity-research.md`](fidelity-research.md) adversarial inquiry and `sub-adversarial-inquiry-pass` add obligation mapping, proof-boundary partitioning, finding ledgers, and scoped strict blocking at `verification-gate`. Do not conflate structural pseudo-code PASS with executable fidelity PASS or with human-approved strict status.
- **Evidence chain profile vs assurance profile vs research profile** — the **evidence chain profile** (`evidence-chain-profile.v1`) is a read-only completeness/provenance artifact. An **assurance profile** selects risk-triggered quality evidence. **Integrated agent profile** and **human research profile** are fidelity research *modes*. **Evidence-chain profile depth** (`integrated` \| `human_research`) only selects how much of the chain one generator run measures. Canonical terms: [`quality-assurance.md`](quality-assurance.md); contrast in [`fidelity-research.md`](fidelity-research.md).
- **Evidence chain statistics report vs evidence chain profile** — the **evidence chain statistics report** (`evidence-chain-statistics-report.v1`) is a TIED-source offline batch over already-generated profiles. A **client cohort** is a compatibility partition, not a quality **pilot**. A **report input manifest** names artifacts; it is not a **project manifest**. Canonical terms: [`quality-assurance.md`](quality-assurance.md).
- **Context-adaptive practice layer vs TIED checklist authority** — CASE/EDSE **practice contracts** and **deterministic practice selection** emit advisory receipts in v1; they do not auto-activate checklist steps or replace assurance profiles. **Method-effectiveness readout** stays separate from product-quality scores. Canonical terms: [`context-adaptive-engineering.md`](context-adaptive-engineering.md); first dogfood ties to [`easar-recovery.md`](easar-recovery.md).
- **EDPC vs EASAR recovery baseline** — EDPC workflow **B** delegates Mode C inventory/graph receipts to `[PROC-EASAR_RECOVERY]`; `easar_full` is a **deprecated alias** for `edpc_full`. EDPC **claims-ledger** is investigation claims, not adversarial **finding-ledger**. Canonical terms: [`edpc-comprehension.md`](edpc-comprehension.md), [`easar-recovery.md`](easar-recovery.md).
- **VRAI vs as-operated baseline** — **VRAI** (`tied-project/` REQ/ARCH/IMPL) states design intent and `tied_verify` targets; **as-operated baseline** (RDB phases **0–7**) states observed boundary control. Do not treat RDB registry IDs as semantic tokens. Canonical terms: [`as-operated-baseline.md`](as-operated-baseline.md); runbook: [replacement-discovery-baseline-runbook.md](../../docs/methodologies/replacement-discovery-baseline-runbook.md).
- **Certifiability readiness vs certification claims** — readiness artifacts support **external appraisal** without asserting ISO/CMMI compliance or automated `certified` status. Canonical terms: [`process-certification-readiness.md`](process-certification-readiness.md); methodology: [certification-of-workflows.md](../../docs/methodologies/certification-of-workflows.md).
- **External investigation evidence vs TIED gate receipts** — **REA Evidence** and **external investigation evidence record** describe optional vendor investigation outputs; **evidence manifest**, **gate receipt**, and **`tied_verify`** describe platform-adjacent proof for **shipped** TIED work. Define once in [`external-investigation-mcp.md`](external-investigation-mcp.md) and [`quality-assurance.md`](quality-assurance.md); compose in [morluto/rea × TIED](../../docs/comparisons/morluto-rea-reverse-engineering-vs-tied-agent-management.md).
- **Visual encoding / term-domain color map** — Seven `dom.*` semantic domains, optional `layer.*` / `plan.*` / `edge.*` axes, and [term-domain-color-index.md](term-domain-color-index.md) parallel map live in [visual-encoding-domains.md](visual-encoding-domains.md); docs hub [visual-encoding-standards.md](../../docs/visual-encoding-standards.md); plan [stdd-vocab-visual-encoding](../non-tied-plans/stdd-vocab-visual-encoding/PLAN.md). Glossary bodies stay free of color columns; regenerate index via `build-term-index.mjs`.
- **Dual MCP seam vs harness/platform seam** — **dual MCP seam** splits **TIED YAML MCP** write authority from an optional **external investigation MCP** in one client ([`external-investigation-mcp.md`](external-investigation-mcp.md)). **Harness/platform seam** (Traefik comparison, matrix §2 row 13) splits harness tuning from TIED governance for the implementation repo — different boundary, often co-trained in operator docs.
- **Sponsor harness taxonomy vs TIED `harness profile`** — **vendor agent harness** (Cursor/Claude) and **`tied agentstream`** (orchestrator) vs operator **`HARNESS=`** / **`--harness`** and vs prompt-type **harness profile** in [`prompt-composer.md`](prompt-composer.md). Define sponsor benchmarking vocabulary once in [`harness-platform-taxonomy.md`](harness-platform-taxonomy.md); agentstream execution terms in [`agentstream.md`](agentstream.md); HMEP dimensions in [`harness-model-eval.md`](harness-model-eval.md).

---

## Preferred terms vs synonyms (directory entry)

| Preferred | Avoid | Notes |
|-----------|-------|-------|
| **routing.md** | `domain-references-routing.md` | Primary `tied-project/vocab/` directory entry; PRELOAD starts here |
| **routing index** / **Vocab directory routing index** | Domain vocabulary routing index (old title) | Lightweight keyword → glossary table in `routing.md` |
| **full catalog** / **domain-references.md** (on-demand) | “canonical index read at bootstrap” | This file — Priority table, authoring guides, cross-topic notes only |

---

## Alphabetical index

| Term | Section |
|------|---------|
| agent-stream | Cross-topic notes |
| agentstream | Cross-topic notes |
| as-operated baseline | Cross-topic notes; `as-operated-baseline.md` |
| as-operated-baseline.md | Canonical glossaries |
| certifiability readiness | `process-certification-readiness.md` |
| checker-backed claim | Cross-topic notes; `quality-assurance.md` |
| client refresh | Cross-topic notes |
| Domain vocabulary index | Title |
| domain-references.md | Preferred terms (directory entry) |
| evidence chain profile | Cross-topic notes |
| evidence-chain profile depth | Cross-topic notes |
| evidence chain statistics report | Cross-topic notes |
| EASAR recovery | `easar-recovery.md` |
| EDPC program comprehension | `edpc-comprehension.md` |
| edpc-comprehension.md | Canonical glossaries |
| easar-recovery.md | Canonical glossaries |
| evidence-access tier | `edpc-comprehension.md` |
| client cohort | Cross-topic notes |
| report input manifest | Cross-topic notes |
| full catalog | Preferred terms (directory entry) |
| gate_mode | Cross-topic notes |
| Layer C static analysis gate | Cross-topic notes |
| methodology migration | Cross-topic notes |
| origin layer | `fidelity-research.md` |
| process-certification-readiness.md | Canonical glossaries |
| proof boundary | `fidelity-research.md` |
| REA Evidence | Cross-topic notes; `quality-assurance.md` |
| specification state | `fidelity-research.md` |
| theorem statement | Cross-topic notes; `quality-assurance.md` |
| divergent edge | `fidelity-research.md` |
| dual MCP seam | Cross-topic notes; `external-investigation-mcp.md` |
| external investigation evidence record | Cross-topic notes; `quality-assurance.md` |
| external-investigation-mcp.md | Canonical glossaries |
| external investigation MCP | `external-investigation-mcp.md` |
| fidelity finding | `fidelity-research.md` |
| finding lifecycle | `fidelity-research.md` |
| read-only research profile | `fidelity-research.md` |
| IMPL grammar vocabulary | Authoring guides |
| routing index | Preferred terms (directory entry) |
| routing.md | Directory entry (bootstrap) |
| sub-vocabulary-sync | Scope |
| VOCAB_INDEX | Scope |
| Vocab directory routing index | Preferred terms (directory entry) |
| agent-control layer | Cross-topic notes |
| CASE | `context-adaptive-engineering.md` |
| context profile | `context-adaptive-engineering.md` |
| context-adaptive-engineering.md | Canonical glossaries |
| deterministic practice selection | `context-adaptive-engineering.md` |
| practice contract | `context-adaptive-engineering.md` |
| vocabulary layer | Cross-topic notes |
| vocabulary merge mode | Cross-topic notes |
