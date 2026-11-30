# Plan: PROGRAM-TASK-REGISTER October 2026 backfill

**Slug:** `program-task-register-2026-10-backfill`  
**Prompt type:** `non-tied-refine` pass 1 (2026-11-29)  
**Target file:** [`tied-project/working/PROGRAM-TASK-REGISTER.md`](../../working/PROGRAM-TASK-REGISTER.md)

## Context (one sentence)

Extend the store’s program task register so **October 2026** handoff/plan activity is represented alongside the existing **November 2026** curated snapshot, without duplicating per-REQ authority or exceeding readable rollup size.

## Restated request

Add to `PROGRAM-TASK-REGISTER.md` **events in 2026-10** to **complement** the rows and archive entries already derived from 2026-11 activity.

## Boundaries

| In scope | Out of scope |
| --- | --- |
| Markdown edits to `PROGRAM-TASK-REGISTER.md` | New REQ/ARCH/IMPL YAML |
| Evidence `register-inventory-2026-10.v1.md` under this slug | Automated lint / MCP register freshness |
| §4 rows, §Completed archive, header review date, §6 hygiene note | Rewriting all 351 PLAN paths |
| Pointer in dogfood `register-inventory.v1.md` (wave 2) | `tied-bundle/` methodology changes |

**Authority:** Per-scope `session-handoff.md` and `PLAN.md` remain source of truth; register **summarizes**.

---

## Refine pass 1 — locks

| Topic | Decision |
| --- | --- |
| **Nested sub-scopes** | **Accept default:** roll under parent; Oct inventory lists nested paths but §4 uses top-level or **one rollup row** per program thread (e.g. LG P1–P4). |
| **FACILITATOR-WF-*** (Oct) | **Exclude** — no non-empty Do next in sampled Oct facilitator handoffs; WF coverage stays on matrix/registry Nov rows. |
| **Git baseline** | **Yes** — set header `Git baseline` to commit SHA produced by `@non-tied-close` (currently `c72d6523` post-Nov dogfood until backfill lands). |
| **§4 layout** | Rename intro to **“November 2026 (primary)”**; add sibling subsection **“October 2026 (complement)”** (separate table, same columns). |
| **§3 P-rows** | **No change** unless inventory finds Oct-only open work with no Nov P-row (expect **0–2** additions max). |
| **Row budget** | **12–18** new Oct §4 rows (rollup counts as one); **≥6** new **2026-10** archive lines. |
| **Dedup key** | Top-level folder slug (e.g. `REQ-TIED_CLIENT_FEEDBACK_CAPTURE` ≠ `REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST`). |

### Nov §4 dedup map (do not duplicate as Oct rows)

These scopes already have Nov snapshot rows — Oct work feeds **archive_only** or a one-line note in hygiene, not a second §4 row:

`REQ-TIED_ADVERSARIAL_INQUIRY`, `PLAN-CLIPBOARD-MB-LEAP-RING`, `REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY`, `REQ-TIED_PROGRAM_TASK_REGISTER`, `REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION`, `REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST`, `REQ-WF_TRIAL_NL_PREDICTABILITY`, `DOC-TIED-RDB-ANALYSIS`, `REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT`, `PLAN-TIED-LG-P5/P6/P7`, `PLAN-WF-TRIAL-*`, `REQ-AGENT_WEB_*`, `REQ-PSEUDOCODE_*`, `REQ-TIED_SKILL_QUALITY_*`, `REQ-MCP_PROTOCOL_*`, `REQ-TIED_HARNESS_PLATFORM_TAXONOMY`.

### Oct §4 candidates (refine — verify at wave 0)

| Scope | Disposition | Register line (one line) |
| --- | --- | --- |
| **PLAN-TIED-LG-P1…P4** (rollup) | **new_row** | Learning-goals scaffold→acceptance; P4 close-out 2026-10-31 per handoff |
| **REQ-TIED_HARNESS_TRACE_OBSERVATION_LOOP** | **new_row** + **archive** | Closed 2026-10-21 HTOL; harness-trace-review skill |
| **REQ-TIED_CLIENT_FEEDBACK_CAPTURE** | **new_row** | Precursor to Nov store ingest REQ |
| **PLAN-HANDOFF-CLEAR-WORKSPACE-SKILLS** | **new_row** + **archive** | Skills wave 2026-10-18 |
| **REQ-PROMPT_TYPE_PLAN_CLOSE_OUT_COMMIT** | **new_row** | Prompt-type close-out contract |
| **REQ-TIED_TOOL_INPUT_COMPATIBILITY** | **new_row** | MCP tool input / hindrance diagnostics |
| **PLAN-LANGCHAIN-HARNESS-COMPARISON** | **new_row** | LangChain harness comparison capture |
| **REQ-TIED_BROWNFIELD_INTENT_ELEVATION** | **new_row** | Brownfield intent methodology |
| **REQ-TIED_INCIDENT_REVERT_EVAL_CORPUS** | **new_row** | Incident revert eval corpus |
| **DOC-STDD-TIED-PROJECT-BROWNFIELD** | **new_row** | Brownfield doc analysis |
| **REQ-TIED_PROCESS_CERTIFICATION_READINESS** | **new_row** | CASE / certification wave |
| **REQ-TIED_CONTEXT_ADAPTIVE_ENGINEERING** | **new_row** | CASE engineering pilot |
| **PLAN-TIED-QMM-METHODOLOGY-LEARNING** | **new_row** | QMM learning plan |
| **REQ-TIED_EDPC_COMPREHENSION** | **new_row** | EDPC comprehension REQ |
| **REQ-TIED_SESSION_HANDOFF_SKILL** | **archive_only** if close-out cited in Oct | Link to handoff/clear-ws plan — prefer archive if shipped |

Wave 0 may swap rows within budget using inventory `classification` column.

---

## Approach (build waves)

### Wave 0 — Oct inventory

Produce [`evidence/register-inventory-2026-10.v1.md`](evidence/register-inventory-2026-10.v1.md):

**Table columns:** `scope` | `classification` (`new_row` \| `archive_only` \| `skip_duplicate`) | `phase` | `oct_signal` (date line) | `outcome_one_liner` | `handoff` | `PLAN`

**Procedure:**

1. `rg -l '2026-10' tied-project/working --glob '**/session-handoff.md'` → ~58 paths (baseline).
2. Compare scope slug to Nov §4 dedup map above.
3. For `archive_only`, extract close-out date + commit/gate id when present in handoff.
4. Emit **P-row delta** section (expect empty or 0–2).

### Wave 1 — Register structure edits

Edit `PROGRAM-TASK-REGISTER.md`:

1. **Header:** `Last reviewed`; note “Nov primary + Oct complement”; update `Git baseline` at close.
2. **§4:** Retitle existing table **November 2026 (primary)**; append **October 2026 (complement)** table from inventory `new_row` rows.
3. **§Completed (archive):** Append **2026-10** block (HTOL, LG P4, handoff/clear-ws, others from `archive_only`).
4. **§6:** Oct backfill stats (58 scanned, N listed, M omitted); link Oct inventory.
5. **§8:** Add `non-tied-plans/program-task-register-2026-10-backfill/evidence/register-inventory-2026-10.v1.md`.

### Wave 2 — Cross-links

- Add “Oct complement” pointer to [`register-inventory.v1.md`](../../working/REQ-TIED_PROGRAM_TASK_REGISTER/store-dogfood-register/evidence/register-inventory.v1.md).
- Update this slug `evidence/build-refine-pass1.md` after build (optional).

---

## Test strategy

See [`test-strategy.md`](test-strategy.md). Manual checks only.

## Handoff

**`@non-tied-build`** on `tied-project/non-tied-plans/program-task-register-2026-10-backfill/`.  
Close with **`@non-tied-close`** when sponsor wants a traceable commit.