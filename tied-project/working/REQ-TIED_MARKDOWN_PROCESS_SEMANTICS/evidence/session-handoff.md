# Session handoff — REQ-TIED_MARKDOWN_PROCESS_SEMANTICS

**handoff_kind:** session  
**date:** 2026-11-22  
**request_token:** REQ-TIED_MARKDOWN_PROCESS_SEMANTICS  
**prompt_type:** handoff  
**plan_phase:** closed (slice 1 committed)  
**commit:** `b8d69763`

---

## Plan spine

| Artifact | Path |
| --- | --- |
| PLAN | [../PLAN.md](../PLAN.md) |
| Tracker | [../checklist-tracker.yaml](../checklist-tracker.yaml) |
| Test strategy | [../test-strategy.md](../test-strategy.md) |
| CITDP (draft) | [../CITDP-REQ-TIED_MARKDOWN_PROCESS_SEMANTICS.draft.yaml](../CITDP-REQ-TIED_MARKDOWN_PROCESS_SEMANTICS.draft.yaml) |
| Emit mapping | [checklist-emit-mapping.md](./checklist-emit-mapping.md) |
| Example contract | [instruction-contract.v1.example.md](./instruction-contract.v1.example.md) |
| Cursor plan | `agent_instruction_markdown_045e56f5.plan.md` |

**Build target:** slice **1a → 1b → 1c** complete; vocab **SC-VOCAB-01** closed via `validate_vocab_index.rb`.

---

## Authoritative refs

- Design: [markdown-build-system-integration-roadmap.md](../../../../docs/design/markdown-build-system-integration-roadmap.md)
- Gate note (advisory): [refine-gate-note.md](./refine-gate-note.md)
- Emitter inventory: [emitter-inventory.md](./emitter-inventory.md)

---

## Plan execution steps

**Last updated:** 2026-11-22 · **prompt_type:** handoff · **PLAN:** ../PLAN.md

### Required (`@build-plan` order)

- [x] **slice-1a-validator** — `@tied/markdown-process-semantics` package; tests in package `src/`
- [x] **slice-1b-checklist-emit** — fixture + `--instruction-contract-v1` + golden legacy
- [x] **slice-1c-mint-tied** — REQ/ARCH/IMPL minted; authoring guide; `tied_validate_consistency`
- [x] **vocab-validate** — [vocab-index-validate-receipt.md](./vocab-index-validate-receipt.md) (`/add-feature this fix`)

### Optional

- [ ] **slice-1-cli-wrapper** — bootstrap CLI shim if CI needs it

### Recommendations

- Run `tied_config_get_base_path` before any MCP writes (store repo → `tied-project/`).
- Slice 1 **main steps only** (`D-SUBPROC-SCOPE`); subs stay legacy with flag on.

### Changelog (this REQ)

| date | prompt_type | summary |
| --- | --- | --- |
| 2026-11-22 | add-feature | Program phasing + Cursor plan |
| 2026-11-22 | refine-plan | D-* locked; working folder |
| 2026-11-22 | refine-plan | Pass 2: emit mapping + fail-closed validate |
| 2026-11-22 | handoff | Resume prompt for build-plan 1a–1c |
| 2026-11-22 | add-feature | Vocab index fix recorded; SC-VOCAB-01 |
| 2026-11-22 | close-out | Traceable commit `b8d69763`; CITDP persisted |

---

## Environment

| Field | Value |
| --- | --- |
| workspace_root | `/Users/fareed/Documents/dev/chatgpt/stdd` |
| execution_site | TIED methodology **store** repo |
| TIED_BASE_PATH | Confirm via MCP `tied_config_get_base_path` → must end with `tied-project/` |
| git | Not captured (sponsor paste-only) |

---

## Requirements and dependencies

| Field | Value |
| --- | --- |
| Primary (to mint) | `REQ-TIED_MARKDOWN_PROCESS_SEMANTICS`, `ARCH-TIED_MARKDOWN_PROCESS_LAYERS`, `IMPL-TIED_MARKDOWN_*` |
| Related (read) | `REQ-GOAGENT-YAML-STEP-RENDER`, `REQ-GOAGENT-NON-COMPACT-HTML-FORMAT`, `REQ-CITDP_ORDERED_LIST_KEYS` |
| depth_tier / gate_policy | `minimal` / `advisory` |
| blocks | None; pre_implementation gate expected blocked until author-requirement + RED complete |

---

## Related and pending prior requests

| id | kind | status | blocks_current | evidence_link |
| --- | --- | --- | --- | --- |
| REQ-TIED_MARKDOWN_PROCESS_SEMANTICS | REQ (planned) | pre-implementation | no | ../PLAN.md |

---

## Finished this session

Planning only — **no product code, no RED tests, no TIED token mint**.

- Slice **0** evidence: emitter inventory, checklist emit mapping, instruction-contract example.
- Locked decisions **D-CONTRACT-FMT** through **D-CITDP-LINK** (see PLAN § Locked decisions).
- Test strategy **T-MIPS-*** through **T-MIPS-CHK-04** defined.

---

## Completion signals (this session)

| Signal | Status |
| --- | --- |
| Machine close-out | `not_run` |
| Process contract | `partial` — CITDP draft + tracker; no persisted CITDP under `tied-project/citdp/` yet |
| Adherence ledger | `not_run` |

---

## Do next

1. **`@build-plan`** with attachments: `@tied-project/working/REQ-TIED_MARKDOWN_PROCESS_SEMANTICS/PLAN.md`, `@checklist-tracker.yaml`, `@test-strategy.md`, `@CITDP-REQ-TIED_MARKDOWN_PROCESS_SEMANTICS.draft.yaml`, `@evidence/checklist-emit-mapping.md`
2. Execute **1a → 1b → 1c** in order (do not mint TIED until 1c unless early mint needed for pseudo-code tokens in tests).
3. After author-requirement steps: advisory `tied_checklist_gate_validate` (`pre_implementation`, citdp + tracker paths).

---

## Constraints

- Opt-in **`--instruction-contract-v1`** default **off**; byte-stable legacy output on fixture (**SC-EMIT-00**).
- No Markdown runner, full `docs/` rewrite, Indescript, CHANGELOG archaeology, validator auto-fix.
- Costly choice deferred: structured `instruction_contracts:` on checklist YAML (slice 2+).

---

## Repeatable verification (post build-plan)

```text
node --test mcp-server/src/markdown-process-semantics/validate.test.ts
node --test mcp-server/packages/agentstream/src/checklist-load-turns.instruction-contract.test.ts
node --test mcp-server/packages/agentstream/src/dry-run-config.test.ts
```

(MCP `tied_validate_consistency` after slice 1c mint.)