---
name: Consistency validator agent output
overview: "Bounded, run-scoped tied_validate_consistency MCP payloads: report profiles, head/tail layout, optional full-report spill, tests owning exhaustive detail."
linked_cursor_plan: /Users/fareed/.cursor/plans/validator_agent_output_072cced5.plan.md
source_plan_id: validator_agent_output_072cced5
request_token: REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT
working_slug: REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT
refine: "refine-plan pass 2"
plan_phase: pre-implementation
depth_tier: minimal
gate_policy: advisory
---

# PLAN — Agent-oriented `tied_validate_consistency` output

**Primary REQ:** `[REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT]`  
**Related:** `[REQ-TIED_TOOL_INPUT_COMPATIBILITY]`, `[REQ-MCP_USAGE_METRICS]`, `[REQ-KAIZEN-OBSERVATION-CAPTURE]`, `[REQ-TIED_YAML_CANONICALIZATION]`, feedback `fb-mwz73n89-gyedpr`  
**Depth:** `minimal` · **gate_policy:** `advisory` · **Implement:** `@build-plan` only

Canonical Cursor plan: [validator_agent_output_072cced5.plan.md](/Users/fareed/.cursor/plans/validator_agent_output_072cced5.plan.md)

**Jev plan-skills adjunct:** skipped (single MCP presentation module).  
**Plan process tools adjunct:** skipped.

---

## Refine pass 2 (Touchpoint 1 — RESOLVE)

### Intent (one line)

Agents must get an **immediately readable** consistency result (head: `ok` + counts; tail: spill path / rerun hint) without ingesting ~670KB inventories; operators may still obtain a **full** report in the same run via `report_out_path` or explicit `report_profile: full`.

### Sponsor decisions (recorded)

| Decision | Choice | Ladder |
| --- | --- | --- |
| Default MCP profile | `agent_summary` | **Costly** — scripts must opt into `full` |
| `report_format: agent` | Alias → `agent_summary` for one release | Reversible |
| Head/tail serialization | Explicit field order for profile payloads (not `canonicalizeValue` sort) | Reversible |
| Spill | Required `report_out_path` when `agent_summary_spill` | Reversible |
| `depth_tier` | `minimal` | Reversible |
| Vocab RECORD | In build-plan: [`tied-project/vocab/tied-yaml-mcp.md`](../../vocab/tied-yaml-mcp.md) | Reversible |

### Canonical vocabulary (build-plan RECORD)

| Preferred term | Meaning |
| --- | --- |
| **consistency report profile** | `agent_summary` \| `full` \| `agent_summary_spill` |
| **report head** | `schema_version`, `report_profile`, `ok`, `index`, `index_token_summary`, `issue_counts` |
| **report tail** | `full_report_path`, `full_report_sha256`, `generated_at`, `rerun` |
| **issue parity** | `ok` and issue identity sets match between `full` and profile payloads for same inputs |
| **full report artifact** | Complete internal `ConsistencyReport` JSON on disk |

### Brownfield prototype (fold, do not duplicate)

Session code already in tree (may be uncommitted):

- [`mcp-server/src/consistency-validator.ts`](../../../../mcp-server/src/consistency-validator.ts) — `report_format`, `formatConsistencyReportForAgent`
- [`mcp-server/src/tools/index.ts`](../../../../mcp-server/src/tools/index.ts) — MCP param (default `full` today)
- Tests: [`consistency-validator-agent-report.test.ts`](../../../../mcp-server/src/consistency-validator-agent-report.test.ts)

**build-plan slice 0:** Move compaction into [`mcp-server/src/consistency-report-present.ts`](../../../../mcp-server/src/consistency-report-present.ts); engine stays `validateConsistency()` → full `ConsistencyReport` only internally.

### Why head/tail is not `prettyCanonicalJson` today

[`prettyCanonicalJson`](../../../../mcp-server/src/storage-dump.ts) runs `canonicalizeValue`, which **sorts keys lexically**. That puts `detail_files` before `ok` and buries the summary. **Agent profile MCP responses** must use **insertion-ordered** serialization (built object literal or ordered key list), not canonical JSON sort.

### Non-goals

- Changing what fails `ok` in the validator engine
- MCP Resources / streaming for full report (v1)
- Auto-spill under `tied-bundle/working/` without explicit path
- Changing `tied_project_lint` aggregation behavior

### Unchanged-behavior checklist

| Surface | Must stay |
| --- | --- |
| `validateConsistency({})` internal / batch rollback | Full report; `ok` semantics unchanged |
| `yaml_updates_apply` post-batch validation | Uses full internal report, not MCP default |
| `report_profile: full` | Same shape as today’s full inventory JSON (canonical ok) |
| Inline `pseudocode_validate` / Layer B | Untouched |

### Anti-examples

- Default `full` silently shrinking without `report_profile` in docs
- Profile changing which tokens appear in `token_references` vs full run (**falsification**)
- Writing spill files outside resolved project root without sandbox check
- Spill on every MCP call without operator consent

---

## Report profiles

| Profile | MCP JSON | Disk |
| --- | --- | --- |
| **`agent_summary`** (new default) | Head + issue-only body + tail; `schema_version: consistency-validation-report.v2` | — |
| **`full`** | Legacy full inventory (`index_tokens`, all detail/pseudocode rows) | — |
| **`agent_summary_spill`** | Same as `agent_summary` | Full `ConsistencyReport` at `report_out_path` (required) |

**Input normalization** (`normalizeConsistencyReportProfile`):

1. `report_profile` if set wins.
2. Else `report_format: "agent"` → `agent_summary`; `report_format: "full"` → `full`.
3. Else default → `agent_summary` (after build-plan).

---

## Head / body / tail contract (v2)

**Head (always first keys in JSON text):**

`schema_version` → `report_profile` → `ok` → `index` → `index_token_summary` → `issue_counts`

**Body (issue-focused):**

`token_references`, `traceability`, `ontology_issues` (if any), issue-only `detail_files`, issue-only `pseudocode`

**Tail (always last keys):**

`full_report_path` (spill only), `full_report_sha256`, `generated_at`, `rerun` (example CLI with `full` + spill)

**`issue_counts`:** `{ token_references, traceability, detail_files, pseudocode, ontology_issues }` — counts only, zeros when clean.

**Compaction rules** (inherit prototype):

- Detail row kept if `ref_issues.length`, `error`, or `!has_file`
- Pseudocode row kept if `ref_issues.length` or `missing_token_comments`; strip `tokens_in_text` when only `missing_token_comments`

---

## Architecture (refined)

**`[ARCH-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT]`**

```mermaid
flowchart TB
  engine[validateConsistency engine]
  full[ConsistencyReport full]
  present[consistency-report-present]
  mcp[MCP tied_validate_consistency]
  spill[report_out_path file]
  engine --> full
  full --> present
  present --> mcp
  full --> spill
```

- **Separation:** engine = truth; presentation = transport + optional spill (pattern: [`tied_feedback_pilot_run` `report_out_path`](../../../../mcp-server/src/tools/index.ts)).
- **Proof boundary:** Profiles affect **shape and ordering only**; **issue parity** with full report.

---

## Implementation slices (`@build-plan`)

| Slice | Deliverable |
| --- | --- |
| **0** | Extract `consistency-report-present.ts`; wire handler; alias + default flip |
| **1** | RED tests: profile normalize, head/tail key order, issue parity, spill parity |
| **2** | `report_out_path` sandbox (under project root); atomic JSON write |
| **3** | LEAP REQ/ARCH/IMPL + pseudo-code; vocab; skill/README/AGENTS |
| **4** | Size budget test (store env); `npm test --prefix mcp-server`; `tied_validate_consistency` |

**Internal callers (explicit `full` or no MCP):**

- [`yaml-updates-apply.ts`](../../../../mcp-server/src/yaml-updates-apply.ts) — keep `validateConsistency({ report_format: "full" })` or engine-only full return
- [`project-lint.ts`](../../../../mcp-server/src/project-operations/project-lint.ts) — unchanged (counts in `detail` only)

---

## Costly choices

| Choice | Consequence |
| --- | --- |
| Default `agent_summary` | CI/scripts/tests that parse full `index_tokens` must pass `report_profile: "full"` |
| Non-canonical JSON order on v2 | Hash of MCP text differs from `prettyCanonicalJson(full)` — spill file uses canonical full JSON for stable hashes |

---

## CITDP

Draft: [CITDP-REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT.yaml](CITDP-REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT.yaml)

**Falsification:** “Profile changes which issues fail validation or omits an issue present in full report.”

---

## Test strategy

See [test-strategy.md](test-strategy.md).

---

## Plan-mode handoff

- **plan_phase:** `pre-implementation`
- **Do next:** `@build-plan` linked to this folder and `REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT`
- **Pre-implementation gate:** run after tracker exists; record receipt under `evidence/`