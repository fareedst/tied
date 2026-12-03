# Vocab directory routing index (primary entry)

**Purpose:** Canonical TIED methodology routing index. In the TIED source repository it routes `tied-project/vocab/`; in clients, the snapshot lives under `tied-bundle/vocab/` and is dispatched by the client-owned `tied-project/vocab/routing.md` handoff. Read the client handoff first when working in a client project.

**Procedure:**
1. Read this file (once per session).
2. Match your task keywords to the routing table below.
3. PRELOAD only the matched methodology glossary file(s) under this tree (or the client snapshot at `tied-bundle/vocab/`).
4. If your task spans multiple glossaries, search `domain-references.md` for cross-topic notes (or the relevant glossary names).

---

## Glossary routing table

| Pri | File | Keywords / When to read |
|-----|------|------------------------|
| 1 | [tied-methodology.md](tied-methodology.md) | TIED layout, semantic tokens, registry atom, distributed facet, atomized traceability graph, three-way alignment, module validation, binding inventory, composition evidence, bootstrap, `tied-install`, layered install, install mode linked/full, methodology migration, client refresh, `merge-vocab`, methodology vs project YAML, vocabulary layer, agent-control layer, core seven, MCP config preservation, PROC-* process names, `tied-install.sh`, detail files, `yaml_tool`, `yaml_list_sorter`, sort map keys, `yaml_semantic_compare`, `compare_yaml_dirs`, canonical YAML profile, `tied-yaml-canonical-v1`, scalar style, wrapped, unwrapped, repository YAML style, `yaml_format`, diff-scoped change-risk report, DAE incorporation, **client agent inject**, `tied-project/agent-inject/`, install-managed `AGENTS.md`, refresh overwrite guides, skill chmod scope |
| 1b | [../../tied-bundle/docs/working-artifact-placement.md](../../tied-bundle/docs/working-artifact-placement.md) · [../../tied-bundle/docs/tied-improvement-pending-work-queue.md](../../tied-bundle/docs/tied-improvement-pending-work-queue.md) · [../working/PROGRAM-TASK-REGISTER.md](../working/PROGRAM-TASK-REGISTER.md) · [../../tied-bundle/docs/program-task-register.md](../../tied-bundle/docs/program-task-register.md) | working folder, committed working root, local working root, process evidence, ephemeral artifact, evidence envelope path, temporary files, tied-project/working, tied-bundle/working, gitignore close-out, tooling scratch, improvement pending queue, TIQ, primary improvement queue, maintenance queue, TIED-IMPROVEMENT-PENDING-WORK-QUEUE, program register, program task register, what is next, pending backlog, PROGRAM-TASK-REGISTER, multi-REQ oversight |
| 2 | [tied-yaml-mcp.md](tied-yaml-mcp.md) | TIED YAML MCP, `tied-cli`, bundled skill, `TIED_BASE_PATH`, `TIED_CLIENT_PROJECT_PATH`, `TIED_CLIENT_BUNDLE_PATH`, `TIED_MCP_PROJECT_ID`, validation, verify, cycles, backlog, scoped analysis, token rename, usage metrics, `args_signature`, `signature coverage`, configured project identity, path-fallback identity, `TIED_MCP_COLLECT_METRICS`, MCP config preservation, preserve existing `mcp.json`, `tied_yaml_format`, YAML canonicalization, scalar-style resolution, `TIED_YAML_STYLE`, `tied-project/config.yaml`, `yaml_format`, dual MCP seam, TIED MCP write authority |
| 2j | [external-investigation-mcp.md](external-investigation-mcp.md) | external investigation MCP, REA, morluto/rea, REA Evidence, dual MCP seam, investigation-to-add-feature handoff, rea with tied operator guide, install order discipline |
| 2a | [tied-product-configuration.md](tied-product-configuration.md) | TIED product configuration, configuration plane, spawn-injected env, operator shell export, env allowlist, env class, env inventory, `REQ-TIED_ENVIRONMENT_VARIABLE_POLICY`, `REQ-TIED_RUNTIME_DISK_CONFIG`, `REQ-TIED_CONFIG_REPORT`, secrets, CLI session keys, diagnostic env, design test, `tied_config_report` |
| 2c | [harness-platform-taxonomy.md](harness-platform-taxonomy.md) | AI coding agent, coding agent platform, agent harness, model vs harness, benchmark taxonomy, xlate, Cursor Agent, Claude Code, TIED category, platform-adjacent governance, workflow orchestrator, vendor platform, agent management |
| 2c | [harness-model-eval.md](harness-model-eval.md) | HMEP, harness-eval, HARNESS_EVAL_STORE, stream-json import, configuration fingerprint, SC-HMEP-M1, engineering-suite-v1 |
| 2c | [harness-metering-canary.md](harness-metering-canary.md) | harness-eval, harness metering, metering canary, wf-meter-01, PROMPT-WF-METER-01, controlled workflow fixture, HMEP import calibration |
| 2c | [project-operations-mcp.md](project-operations-mcp.md) | project operations MCP, `tied_project_lint`, `tied_git_hygiene`, `tied_sponsor_questions`, git hygiene, project lint, sponsor questions, `/xlate`, `xlate` skill, `/unblock`, `unblock` skill, `/handoff`, `handoff` skill, `session-handoff.md`, `/clear-workspace`, clear-workspace skill, `/feedback`, feedback skill, `/workflow-visualization`, workflow visualization skill, `docs workflows`, strategic visualization, `-workflows.md`, `/record-gf-trial`, record-gf-trial skill, `/record-wf-trial`, record-wf-trial skill, `/readme-information-architecture`, readme information architecture skill, README IA, trial readout, greenfield facilitator, sponsor witness report, feedback capture receipt, Kaizen capture, blocked plan, costly choice backlog, Touchpoint 1 RESOLVE, translate-sponsor-intent |
| 2d | [../../docs/tied-concept-impact-inquiry.md](../../docs/tied-concept-impact-inquiry.md) | concept impact inquiry, pre-engagement inquiry, blast radius before build, impact readout, business concept, computing services interface, proof boundary, costly choice before add-feature |
| 2e | [../../docs/tied-operating-environment-externalities.md](../../docs/tied-operating-environment-externalities.md) · [operating-environment-externalities.md](operating-environment-externalities.md) | operating environment externalities, OEE, application externalities, external workflow, consumer dependency, undocumented workflow, compatibility ledger, brownfield operating environment, integration fan-out, environmental stress, preserve migrate break |
| 2f | [easar-recovery.md](easar-recovery.md) · [../../docs/methodologies/evidence-assured-software-architecture-recovery.md](../../docs/methodologies/evidence-assured-software-architecture-recovery.md) | EASAR, architecture recovery, Mode C, easar_full, recovery engagement, inventory.v1, reflexion-report, PROC-EASAR_RECOVERY, evidence-assured software architecture recovery |
| 2i | [edpc-comprehension.md](edpc-comprehension.md) · [../../tied-bundle/docs/EDPC_Methodology_and_Workflows.md](../../tied-bundle/docs/EDPC_Methodology_and_Workflows.md) | EDPC, program comprehension, SCM, software comprehension model, evidence_access_tier, source_static, toolchain_readonly, source_change, edpc_full, claims-ledger, scm-snapshot-shell, PROC-EDPC_COMPREHENSION, tied_edpc_access_validate, workflow_route, publish_build |
| 2k | [as-operated-baseline.md](as-operated-baseline.md) · [../../docs/methodologies/replacement-discovery-baseline-runbook.md](../../docs/methodologies/replacement-discovery-baseline-runbook.md) | as-operated baseline, RDB phases 0–7, VRAI vs reality, replacement discovery, snapshot-A, snapshot-B, as_operated_baseline.mode, follow_up_only, active snapshot gate, composition-integration snapshot, verification-gate snapshot, PROC-TIED_AS_OPERATED_BASELINE |
| 2g | [context-adaptive-engineering.md](context-adaptive-engineering.md) · [../../docs/methodologies/context-adaptive-software-engineering.md](../../docs/methodologies/context-adaptive-software-engineering.md) | context-adaptive, CASE, EDSE, practice contract, context profile, deterministic practice selection, reassessment, method-effectiveness readout, PRACTICE-, selection receipt, rule-selected workflow |
| 2h | [process-certification-readiness.md](process-certification-readiness.md) · [../../docs/methodologies/certification-of-workflows.md](../../docs/methodologies/certification-of-workflows.md) | process certification, certifiability, certification readiness, EDSE-001, conformance matrix, capability profile, 12207 mapping, 330xx-style, independent assessment, assessor agreement, assessor pack, external appraisal, non-certifying, ready_for_external_appraisal |
| 2b | [feedback-to-tied.md](feedback-to-tied.md) | `feedback.yaml`, `tied_feedback_add`, `tied_feedback_export`, feature_request, bug_report, methodology_improvement |
| 2l | [agent-web-semantic-coordination.md](agent-web-semantic-coordination.md) | agent-web coordination, semantic coordination, semantic snapshot, present truth, causal history, pending-work register, change feed, gap signal, resync, capability index, observation-only, ACW-, REQ-AGENT_WEB_SEMANTIC_COORDINATION |
| 3 | [leap-proposal-queue.md](leap-proposal-queue.md) | LEAP proposals, non-canonical proposal, pending/approved/rejected/applied, `tied_leap_proposal_*`, leap-proposals audit |
| 4 | [agentstream.md](agentstream.md) | **`tied agentstream`**, `@tied/agentstream`, run-feature-batch, pipeline, turns, checklist render, executor, HTML format, MCP preflight, feature-spec batch |
| 4c | [agent-instruction-markdown.md](agent-instruction-markdown.md) | instruction-contract, instruction-contract.v1, agent instruction Markdown, emitter mode, corpus mode, `--instruction-contract-v1`, TASK-{slug}-n, shell-like task, post-emit validate, naked bash, markdown process semantics, REQ-TIED_MARKDOWN_PROCESS_SEMANTICS |
| 4b | [agent-stream-ruby.md](agent-stream-ruby.md) | **Historical** Ruby ATDD (removed Phase **4b**); `IMPL-ATDD-*` traceability, TddLoopPrompts, export_tdd_prompts, stream-json — not an operator path |
| 5 | [pseudocode-and-citdp.md](pseudocode-and-citdp.md) | Domain vocab vs IMPL grammar, contract precision, binding inventory, composition evidence, three-way alignment, UPPER_SNAKE blocks, CITDP record naming, essence_pseudocode, sub-vocabulary-sync, pseudo-code static analysis, Layer C, gate_mode, pre-psa-grammar |
| 5f | [async-methodology.md](async-methodology.md) | async, await, promise, concurrency, IPC, event listener, timeout, cancellation, retry, idempotency, shared DATA, open wait, async boundary, async seam, async contract, message delivery, await sequencing, pre-async-contract, ASYNC_BOUNDARY, MESSAGE_CONTRACT, SEQUENCING |
| 5b | [quality-assurance.md](quality-assurance.md) | Quality assurance, quality attributes, risk tiers, assurance profiles, evidence matrix, evidence provenance, residual risk, waivers, pilots, stop criteria, test adequacy, proof boundaries, checker-backed claim, theorem statement, formal verification, Rocq, Verus, Anthropic FV, evidence chain profile, evidence-chain-profile, profile depth, evidence chain statistics report, client cohort, report input manifest, evaluation charter, evaluation corpus, comparable arms, execution policy, privacy tiers, denominator subcohorts, fixture-grounded cohort reporting, review convergence, round cap, diff-only re-review, comparison compose snapshot, Claude code review comparison, path-scoped review guidance, REVIEW.md, tied-project/review |
| 5c | [fidelity-research.md](fidelity-research.md) | Adversarial inquiry, obligation graph, gate policy, fidelity findings, specification state, origin layer, divergent edge, read-only research profile, finding lifecycle, evidence provenance, case reports, fidelity audit |
| 5h | [residuality.md](residuality.md) | Residuality Theory, stressor, residue, desirable residue, harmful residue, attractor, incidence matrix, naïve architecture, naive architecture, validation stressor, stressor-residue claim, residuality discovery loop, stressor-residue record, stressor_residue_record_validate, sub-residuality-analysis-pass, PLAN-TIED-RESIDUALITY-ANALYSIS |
| 5i | [behavior-bounded-change-engineering.md](behavior-bounded-change-engineering.md) | BBCE, Behavior-Bounded Change Engineering, behavioral slice, owning slice, change locality, blast radius, declared change surface, public behavioral boundary, boundary crossing, boundary violation, shared mechanism, agent context locality, change footprint, scope drift, PLAN-TIED-BBCE-ALIGNMENT |
| 5d | [prompt-composer.md](prompt-composer.md) | TIED-source-only Prompt Composer, prompt type, global prompt skill, prompt-type router, prompt envelope, invocation remainder, linked plan, prompt-shared bundle, client installation, canonical bundle, citdp-record, citdp-promote, standalone CITDP, CITDP-only boundary, CITDP promotion; not installed into clients by `tied-install.sh` |
| 5e | [feature-orchestration.md](feature-orchestration.md) | Feature manifest, feature lifecycle, feature orchestration CLI, clarification record, project constitution, task graph, generated view, FEAT identifier, initial-specs migration, onboarding wrapper, bootstrap verification gate, client orchestration publication, migration preview, readiness diagnostic, `tied/features/` |
| 5g | [decision-copilot.md](decision-copilot.md) | Jev, Laya, laya-mlx, laya-serve, local decision provider, answer_confidence, System One, decision coprocessor, decision API, typesafe, noul gate, speculative fan-out, shadow routing, agent risk, context filter, fail-closed tool block, bounded semantic decision engine, semantic garbage collection, decision algebra, `JEV_API_KEY`, `TIED_JEV_DECISION_PROVIDER` |
| 5j | [sponsor-agent-relationship.md](sponsor-agent-relationship.md) | sponsor, agent, reviewer, delegated work envelope, instrument branch, person branch, agency boundary condition, hinge field, consequence ladder, reversible choice, costly choice, sponsor-vs-TIED disagreement, over-asking, instrumentalizing the sponsor, RESOLVE charter |
| — | [config-discovery.md](config-discovery.md) | Layered YAML config, project-local layer, exclude_patterns, `(proposed)` terms |
| — | [visual-encoding-domains.md](visual-encoding-domains.md) | Visual encoding, `dom.*` semantic domains, term-domain color index, diagram palette, informative-color-coding |
| — | [term-domain-color-index.md](term-domain-color-index.md) | Term domain color map, glossary term → `dom.*`, diagram coloring, `build-term-index.mjs` |
| — | [../../tied-bundle/docs/client-project-overview-writing.md](../../tied-bundle/docs/client-project-overview-writing.md) · [project-operations-mcp.md](project-operations-mcp.md) | Project overview, PROJECT_OVERVIEW.md, technical writing, readme link, dom palette, `@project-overview`, client-project-overview checklist |
| 5poly | [../../tied-bundle/vocab/multi-language-implementation.md](../../tied-bundle/vocab/multi-language-implementation.md) · [../../tied-bundle/docs/multi-language-client-implementation.md](../../tied-bundle/docs/multi-language-client-implementation.md) | polyglot, multi-language, cohabitation, Go, Ruby, implementation spine, behavioral ARCH, parity class, language suffix, second language |

---

## Cross-topic lookup (on-demand only)

The full [`domain-references.md`](domain-references.md) contains **Cross-topic notes** that map concepts spanning multiple glossaries (e.g. agentstream vs agent-stream naming, domain vocab vs IMPL grammar, TIED base path / project vs methodology YAML).

**Do not read the full file at bootstrap.** When your task touches a cross-cutting concern, open the full index and search for the note, or PRELOAD the two glossaries named in the routing table.

Examples of cross-topic notes:
- **`tied agentstream`** (TypeScript default) vs historical **agent-stream** (Ruby, removed) vs **run-feature-batch** shell drivers
- Domain vocabulary vs IMPL grammar vocabulary (INPUT/OUTPUT/DATA/PRE/POST/EFFECTS)
- TIED base path / project YAML vs methodology YAML
- Non-canonical LEAP proposals never mutate project TIED YAML

---

## Authoring guides (not glossaries)

- [Vocabulary index analysis and standards](../../tied-bundle/docs/vocabulary-index-analysis-and-standards.md)
- [Vocabulary layer, TIED, LEAP, and CITDP (outreach)](../../tied-bundle/docs/vocabulary-layer-tied-leap-citdp.md)
- [TIED domain vocabulary research prompt](../../tied-bundle/docs/tied-domain-vocabulary-research-prompt.md)
- [Client development index](../../tied-bundle/docs/client-development-index.md)

---

## Authoring new glossaries

See [tied-domain-vocabulary-research-prompt.md](../../tied-bundle/docs/tied-domain-vocabulary-research-prompt.md) and [vocabulary-index-analysis-and-standards.md](../../tied-bundle/docs/vocabulary-index-analysis-and-standards.md).

---

## Full reference

For the complete index (authoring guides table, cross-topic notes, and all links): [`domain-references.md`](domain-references.md).
