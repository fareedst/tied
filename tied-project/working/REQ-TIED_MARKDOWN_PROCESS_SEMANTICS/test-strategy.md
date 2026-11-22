# Test strategy — REQ-TIED_MARKDOWN_PROCESS_SEMANTICS

**depth_tier:** `minimal`  
**gate_policy:** `advisory`

## Design (plan mode — RED at `@build-plan`)

| ID | Intent | Layer | Artifact |
| --- | --- | --- | --- |
| **T-MIPS-VAL-01** | Validator accepts [instruction-contract.v1.example.md](./evidence/instruction-contract.v1.example.md) | Unit | `mcp-server/src/markdown-process-semantics/validate.test.ts` |
| **T-MIPS-VAL-02** | Naked ` ```bash ` without wrapper → error in `emitter` mode | Unit | negative fixtures |
| **T-MIPS-VAL-03** | Duplicate `id`, missing `success_criteria`, invalid `role` → fatal diagnostics with line/task ref | Unit | negative fixtures |
| **T-MIPS-REG-01** | Registry includes `checklist-load-turns` with `contract_version: instruction-contract.v1` | Contract | `emitter-registry.contract.test.ts` |
| **T-MIPS-CHK-00** | Default config: formatted step matches legacy golden (selected fixture checklist) | Unit | `checklist-load-turns.instruction-contract.test.ts` |
| **T-MIPS-CHK-01** | `--instruction-contract-v1`: fixture emits `TASK-{slug}-n` contracts; post-emit validator passes | Unit / composition | `fixtures/instruction-contract-sample-checklist.yaml` |
| **T-MIPS-CHK-02** | Dry-run config parses `instruction_contract_v1` like `nonCompactHtml` | Unit | extend `dry-run-config.test.ts` |
| **T-MIPS-CHK-03** | Post-emit validate throws on fixture with intentional invalid contract (fail closed) | Unit | negative fixture variant |
| **T-MIPS-CHK-04** | `formatSubProcedure` output unchanged with flag on (`D-SUBPROC-SCOPE`) | Unit | sub step in extended fixture or spy |
| **T-MIPS-PARITY-01** | No change to checklist YAML step identity or slug resolution | Regression | existing agentstream checklist tests |
| **T-MIPS-CONSIST-01** | `tied_validate_consistency` after token mint | MCP | close-out evidence |
| **T-MIPS-VOCAB-01** | `ruby scripts/validate_vocab_index.rb .` after glossary RECORD | Gate | test-all step 7 |

## Shell-task heuristic (slice 1)

Normative mapping: [checklist-emit-mapping.md](./evidence/checklist-emit-mapping.md).

A checklist `tasks[]` line is **shell-like** when it matches any of:

- starts with `` ` `` backtick-wrapped command token, or
- matches `/^(run\|execute\|node\|npm\|npx\|ruby\|python\|cargo\|go\|make\|git\|curl\|lint_yaml\|tied_validate)/i`, or
- contains `` ```bash `` in the task string (discouraged in YAML; emit migrates to contract)

**Not shell-like** (stay bullets): MCP-only phrasing without shell tokens → may get `executor: agent` in a future structured YAML slice; slice 1 leaves as prose.

Non-matching tasks stay narrative bullets under `### Tasks` (unchanged).

## Composition

| ID | Intent |
| --- | --- |
| **T-MIPS-PREVIEW-01** | `tied agentstream --preview-lead-checklist` with flag on sample checklist exits 0; stderr has no validator errors |

## Security / behavior

Validator is parse-only; no command execution. Contracts describe human-run commands; no credential fields in examples.

## E2E

**N/A** slice 1 — no UI; agentstream dry-run suffices.

## Deferred (slice 2+)

| ID | Intent |
| --- | --- |
| **T-MIPS-TDD-01** | `tddloop-load.ts` parity |
| **T-MIPS-BOOT-01** | `project-size-comparison-render` / WF publish |
| **T-MIPS-MCP-01** | MCP validate tool if added |