# PLAN — Markdown process semantics (agent instruction Markdown)

**Design north star:** [markdown-build-system-integration-roadmap.md](../../../docs/design/markdown-build-system-integration-roadmap.md)

| Field | Value |
| --- | --- |
| **Request token** | `REQ-TIED_MARKDOWN_PROCESS_SEMANTICS` (mint at `@build-plan`) |
| **working_slug** | `REQ-TIED_MARKDOWN_PROCESS_SEMANTICS` |
| **`plan_phase`** | `implementation` (slice 1 complete) |
| **Workflow** | `@add-feature` → `@refine-plan` (**pass 2 — this pass**) → `@build-plan` → `@close-out` |
| **Linked Cursor plan** | `agent_instruction_markdown_045e56f5.plan.md` |
| **Tracker** | [checklist-tracker.yaml](./checklist-tracker.yaml) |
| **Test strategy** | [test-strategy.md](./test-strategy.md) |
| **CITDP (draft)** | [CITDP-REQ-TIED_MARKDOWN_PROCESS_SEMANTICS.draft.yaml](./CITDP-REQ-TIED_MARKDOWN_PROCESS_SEMANTICS.draft.yaml) |

**Sponsor outcome (locked):** TIED **emitter** Markdown that instructs humans to run shell commands becomes **machine-checkable**: content roles, stable task IDs, and fenced **instruction-contract** blocks—without inferring executable meaning from loose prose. Program horizon spans roadmap Milestones **A–D**; **build slice 1** delivers validator v1, emitter registry, authoring guide, and opt-in emission on **checklist step render**.

---

## Locked decisions (refine-plan 2026-11-22)

| ID | Decision |
| --- | --- |
| **D-CONTRACT-FMT** | Human-shell tasks use fenced **`instruction-contract`** blocks containing **YAML** (`schema: instruction-contract.v1`). **Not** GFM tables in slice 1 (tables remain optional human summary **outside** authority blocks). |
| **D-CONTRACT-FIELDS** | Required keys per shell task: `id`, `role` (`authority` \| `draft` \| `evidence`), `executor` (`human` \| `agent`), `command` (single shell line or heredoc ref), `success_criteria` (≥1), `repeatability` (`idempotent` \| `once` \| `unknown`). Optional: `cwd`, `inputs`, `preconditions`, `failure_modes`, `supersedes`. |
| **D-BASH-RULE** | Raw ` ```bash ` fences **outside** an `instruction-contract` wrapper are **errors** when `validator_mode=emitter` (registered emitters); **warnings** when `validator_mode=corpus` (repo scan; slice 6). |
| **D-EMIT-OPTIN** | Mirror [REQ-GOAGENT-NON-COMPACT-HTML-FORMAT](../../../tied-project/requirements/REQ-GOAGENT-NON-COMPACT-HTML-FORMAT.yaml): explicit opt-in only. CLI **`--instruction-contract-v1`** on `tied agentstream` (and config field `instruction_contract_v1: true` on resolved dry-run/live config). Default **off**; YAML step `slug` / step identity unchanged. |
| **D-SLICE1-EMITTER** | **Primary:** `mcp-server/packages/agentstream/src/checklist-load-turns.ts` (`formatStep` / turn body assembly). **Secondary (slice 3):** `tddloop-load.ts`, bootstrap renderers, EDPC CAM. |
| **D-ORDER** | **Validator + golden snapshots of current emitter output (RED)** before GREEN retrofit—per sponsor “validate output first.” Slice 1 ships validator; slice 1 ends with opt-in emission green on fixture checklist; slice 2 default-off regression unchanged. |
| **D-AUTHORING** | Methodology guide: `tied-bundle/docs/agent-instruction-markdown-authoring.md` (new at build-plan). Roadmap stays design archive; REQ links both. |
| **D-MCP-DEFER** | MCP `tied_markdown_instruction_validate` deferred to slice 2+; slice 1: `node`/`mcp-server` unit tests + optional `tools/bootstrap` CLI wrapper if needed for CI uniformity. |
| **D-FORBIDDEN** | Markdown runner, rewriting all `docs/`, Indescript scope, historical CHANGELOG edits, validator auto-fix of authoritative text. |

### refine-plan pass 2 (2026-11-22)

| ID | Decision |
| --- | --- |
| **D-TASK-ID** | `TASK-{stepSlug}-{n}` (1-based index over shell-like tasks in that step). Sub-procedures: `TASK-sub-{subSlug}-{n}` when subs are in scope. |
| **D-EXECUTOR-INFER** | Default **`human`** for shell-like lines. **`agent`** when task matches MCP/agentstream/tied-cli invocation without a shell token (see [checklist-emit-mapping.md](./evidence/checklist-emit-mapping.md)). |
| **D-EMIT-VALIDATE** | With flag **on**, run validator `mode: emitter` on each turn body **before** returning turns; fatal diagnostics **throw** (fail closed in preview/dry-run/live load). |
| **D-FIXTURE-CHK** | Tests use `mcp-server/packages/agentstream/fixtures/instruction-contract-sample-checklist.yaml`, not the full agent REQ checklist. |
| **D-SUBPROC-SCOPE** | Slice **1** retrofits **`formatMainStep` only**; `formatSubProcedure` stays legacy bullets until slice **1b-follow-up** or slice 2 (document in SC). |
| **D-YAML-SOURCE-DEFER** | No new checklist YAML keys in slice 1 (`instruction_contracts:` on step). Heuristic emit from `tasks[]` only; structured YAML source is slice 2+ **costly choice**. |
| **D-PIPELINE-SEAM** | `ChecklistLoadOptions.instructionContractV1` + `dry-run-config.ts` flag; optional post-assembly hook in `run-pipeline-prep.ts` only if needed for non-checklist renderers later. |
| **D-CITDP-LINK** | CITDP `command_seq` remains canonical ordered batteries in YAML; Markdown contracts are **views** for humans/agents (roadmap Phase 1 authority rule). Future slice may emit contracts from `command_seq` entries. |

**profile_depth:** `minimal` · **gate_policy:** `advisory` · **depth_tier:** `minimal`

---

## Problem statement

| Surface | Current | Desired |
| --- | --- | --- |
| Checklist turn bodies | Imperative bullets + ad hoc bash fences | Narrative prose + optional `instruction-contract` blocks with stable `TASK-{slug}` IDs |
| Bootstrap / MCP renderers | Local `assertRenderableMarkdown`-style checks | Shared validator + emitter registry with `contract_version` |
| Agent consumption | Prose mistaken for binding commands | Validator fail-closed; explicit `role: draft` for proposals |

---

## Proposed TIED stack (mint at `@build-plan`)

| Token | Purpose |
| --- | --- |
| **REQ-TIED_MARKDOWN_PROCESS_SEMANTICS** | Program requirement (Milestones A–D) |
| **ARCH-TIED_MARKDOWN_PROCESS_LAYERS** | Six concerns; registry + validator seam; schema versioning |
| **IMPL-TIED_MARKDOWN_EMITTER_REGISTRY** | In-repo emitter catalog + pinned versions |
| **IMPL-TIED_MARKDOWN_INSTRUCTION_VALIDATE** | Deterministic validator + diagnostic JSON |
| **IMPL-TIED_MARKDOWN_CHECKLIST_EMIT** | Checklist emitter retrofit behind `instruction_contract_v1` |

**Vocabulary:** `tied-project/vocab/agent-instruction-markdown.md` at build-plan ([agentstream.md](../../vocab/agentstream.md) cross-link).

---

## Program slices

| Slice | Milestone | Build deliverable |
| --- | --- | --- |
| **0** | — | [emitter-inventory.md](./evidence/emitter-inventory.md) + [checklist-emit-mapping.md](./evidence/checklist-emit-mapping.md) (**complete**) |
| **1** | A | Authoring guide, validator v1, registry module, RED→GREEN checklist emit opt-in, fixture corpus |
| **2** | A | `tddloop-load.ts` + preview/dry-run regression |
| **3** | A | Bootstrap renderers + EDPC CAM |
| **4** | B | Dependency graph + dry-run plan report |
| **5–6** | C–D | Execution, agent promotion, composition, reconciliation (program backlog) |

---

## Satisfaction criteria (slice 1 — build-plan)

| ID | Criterion |
| --- | --- |
| **SC-REG-01** | Registry lists slice-0 emitters with `contract_version` and `validator_mode` |
| **SC-VAL-01** | Validator fixtures: 100% reproducible diagnostics; ambiguous prose never marked executable |
| **SC-EMIT-01** | With `--instruction-contract-v1`, fixture checklist emits valid contracts; post-emit validator passes (`D-EMIT-VALIDATE`) |
| **SC-EMIT-00** | Without flag, byte-stable parity with current turn bodies on fixture checklist |
| **SC-EMIT-02** | Sub-procedures unchanged in slice 1 (`D-SUBPROC-SCOPE`); documented limitation in REQ rationale |
| **SC-DOC-01** | Authoring guide + [instruction-contract.v1.example.md](./evidence/instruction-contract.v1.example.md) promoted to methodology path at build |
| **SC-CONSIST-01** | Tokens minted; `tied_validate_consistency` clean |
| **SC-VOCAB-01** | `agent-instruction-markdown.md` passes `validate_vocab_index.rb` (routing + domain-references + See also + alphabetical index) |

---

## Phased execution (`@build-plan`)

### Slice 1a — Registry + validator (TDD)

1. RED: `markdown-instruction-validate.test.ts` + fixtures under `mcp-server/src/markdown-process-semantics/fixtures/`.
2. GREEN: parser + `validateInstructionMarkdown({ text, mode })`.
3. RED: `emitter-registry.contract.test.ts` includes checklist-load-turns entry.

### Slice 1b — Checklist emit (TDD)

1. Add [fixture checklist](./evidence/checklist-emit-mapping.md#fixture-checklist-build-plan).
2. RED: golden snapshot on fixture (flag off = legacy).
3. GREEN: `formatMainStep` branch per mapping doc; `loadChecklistTurns` passes `instructionContractV1`; post-emit validate throws on intentional bad fixture.
4. Wire `--instruction-contract-v1` in `dry-run-config.ts` (parity with `nonCompactHtml`).

### Slice 1c — Docs + consistency

1. Mint REQ/ARCH/IMPL via MCP; IMPL pseudo-code with token comments.
2. `tied-bundle/docs/agent-instruction-markdown-authoring.md`.
3. `tied_validate_consistency`.
4. **[PROC-VOCABULARY_INDEX]** RECORD glossary + routing/catalog; **VALIDATE** `ruby scripts/validate_vocab_index.rb .` ([vocab-index-validate-receipt.md](./evidence/vocab-index-validate-receipt.md)).

---

## Program REQ ↔ roadmap milestones

| Milestone | Roadmap phases | REQ slice | Proof (slice 1) |
| --- | --- | --- | --- |
| A | 1–3 Structured MD, contracts, validate | 1–3 | Validator + opt-in checklist emit |
| B | 4–5 Graph + state | 4 | Dry-run plan report (deferred) |
| C | 6–8 Execute, verify, recover | 5 | agentstream executor boundary (deferred) |
| D | 9–12 Agent, compose, reconcile | 6 | Corpus scan mode + promotion (deferred) |

---

## Architecture seam

```mermaid
flowchart TB
  yamlSource[Checklist_YAML]
  emitter[checklist_load_turns]
  markdownOut[Turn_Parts_Markdown]
  validator[IMPL_MARKDOWN_INSTRUCTION_VALIDATE]
  report[Diagnostic_JSON]
  agentConsumer[Agent_or_Human]

  yamlSource --> emitter --> markdownOut
  markdownOut --> validator --> report
  markdownOut --> agentConsumer
```

---

## Plan-mode handoff

- **`plan_phase`:** `pre-implementation`
- **Do next:** `@build-plan` — slice 1a–1c per [test-strategy.md](./test-strategy.md)
- **Disk:** [evidence/session-handoff.md](./evidence/session-handoff.md) § Plan execution steps

## Session handoff (2026-11-22)

Handoff log written for new chat **`@build-plan`** slices **1a → 1b → 1c**. See [session-handoff.md](./evidence/session-handoff.md) for resume prompt and environment.