# Checklist emitter mapping — instruction-contract.v1

**IMPL target:** `formatMainStep` / `formatSubProcedure` in [checklist-load-turns.ts](../../../../mcp-server/packages/agentstream/src/checklist-load-turns.ts)  
**Gate:** only when `ChecklistLoadOptions.instructionContractV1 === true` (from CLI `--instruction-contract-v1`).

## Turn body layout (v1)

1. **Document header** — unchanged (LEAD+TIED intro, process token, checklist name/version).
2. **Content role banner** — new line after header: `Content role: authority` (entire turn is binding checklist step unless a block says otherwise).
3. **Step sections** — Goals, Preconditions, Expected outcomes, References, Flow: unchanged prose.
4. **Tasks section** — split:
   - Narrative tasks → `-` bullets (non-shell-like per heuristic).
   - Shell-like tasks → each replaced by one `instruction-contract` fence **below** its narrative lead-in if the YAML line included both prose and command; otherwise fence only.
5. **Footer** — unchanged GOTO/CALL line.

## Task identity

| Rule | Value |
| --- | --- |
| Main step | `id: TASK-{stepSlug}-{n}` where `n` is 1-based among **shell-like** tasks in that step only |
| Sub-procedure | `id: TASK-sub-{subSlug}-{n}` (slice 2 if sub support lags; slice 1 may **skip** subs and leave legacy bullets) |
| Slug source | Checklist YAML `slug` after expand/stub (same as `stepPrimaryLabel`) |

## Executor inference (slice 1)

| Condition | `executor` |
| --- | --- |
| Shell-like heuristic match + no agent override phrase | `human` |
| Task matches `/\b(call MCP|tied-cli|yaml_detail|agentstream)\b/i` without backtick-wrapped shell | `agent` |
| Explicit `executor: human` or `executor: agent` in future YAML extension | use literal (slice 2+) |

## Field derivation from a shell-like `tasks[]` line

| Field | Source |
| --- | --- |
| `command` | Strip leading `- ` / markup; if backtick-wrapped, inner text; max one primary command line unless heredoc marker in YAML |
| `success_criteria` | From step `outcomes` first sentence if present, else placeholder `Operator confirms exit 0 and expected output` (emitter must set — validator requires ≥1) |
| `repeatability` | `idempotent` if command matches `/lint_yaml|validate|verify|check|--check/i`, else `unknown` |
| `cwd` | Omitted slice 1 unless `WORKSPACE_ROOT` stub expanded in task |
| `role` | `authority` for emitted contracts |

## Post-emit validation

When `instructionContractV1` is on, `loadChecklistTurns` (or pipeline prep) runs `validateInstructionMarkdown(text, { mode: 'emitter' })` on each turn body. **Fatal diagnostics → throw** before turns return (fail closed for facilitator dry-run/preview).

## Fixture checklist (build-plan)

Minimal YAML at `mcp-server/packages/agentstream/fixtures/instruction-contract-sample-checklist.yaml`:

- One step `slug: verify-base-path` with one shell-like task (`echo $TIED_BASE_PATH`) and one narrative task.
- Used by **T-MIPS-CHK-00/01**; not the full `agent-req-implementation-checklist.yaml` (size + churn).