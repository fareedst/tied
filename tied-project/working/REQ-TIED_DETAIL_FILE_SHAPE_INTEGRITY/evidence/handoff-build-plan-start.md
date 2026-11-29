# Handoff — start `@build-plan` (REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY)

**handoff_kind:** phase_snapshot  
**date:** 2026-11-29  
**request_token:** REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY  
**prompt_type:** refine-plan → build-plan  
**plan_phase:** pre-implementation  

---

## Invocation (new session)

```text
@build-plan REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY — execute PLAN waves b-shape-0 through b-shape-4 with minimal pause; gate witness ledger before shipping product fixes.
```

**Attach:**

- `@tied-project/working/REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY/PLAN.md`
- `@tied-project/working/REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY/checklist-tracker.yaml`
- `@tied-project/working/REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY/CITDP-REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY.yaml`
- `@tied-project/working/REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY/test-strategy.md`
- `@tied-project/working/REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY/evidence/witness-ledger.md`

**Rolling log:** [session-handoff.md](./session-handoff.md)

---

## Plan spine (waves)

| Wave | Deliverable |
| --- | --- |
| b-shape-0 | RED R0.1–R0.4; update [witness-ledger.md](./witness-ledger.md) for four Kaizen store IDs |
| b-shape-1 | Mint `REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY` / `ARCH-TIED_DETAIL_SHAPE_VALIDATION` / `IMPL-TIED_DETAIL_UNWRAP_AND_REPAIR`; pseudo-code sidecar |
| b-shape-2 | `detail-shape.ts`; fail-closed `loadDetail`/`updateDetail`; consistency `shape_issues` |
| b-shape-3 | `tied_detail_shape_repair` MCP; lint report; `classifyEvidenceRef` + feedback skill |
| b-shape-4 | Repair store `tied-project/` (229 nested-token files measured 2026-11-29); `tied_feedback_outcome_record` ×4 |

**Cursor plan:** `.cursor/plans/detail_double-wrap_countermeasure_5748f275.plan.md`

---

## Kaizen witnesses (unconfirmed causes until R0.*)

| Store ID | Local ID |
| --- | --- |
| fb-mx1dkpme-q5uehl | fb-mx1dkpmb-1eebla |
| fb-mx1dkpz4-nle3mq | fb-mx1dkpz3-lwc4xb |
| fb-mx1dkqbm-dyoxa6 | fb-mx1dkqbl-nrzkwe |
| fb-mx1dkqny-42esbh | fb-mx1dkqnx-3fzbqv |

Inbox: `tied-project/client-feedback/inbox/hl7receiver/`

---

## TIED tokens (proposed — mint in b-shape-1)

| Token | Status |
| --- | --- |
| REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY | draft (working only) |
| ARCH-TIED_DETAIL_SHAPE_VALIDATION | draft |
| IMPL-TIED_DETAIL_UNWRAP_AND_REPAIR | draft |

**Related:** REQ-TIED_BOOTSTRAP_DETAIL_INTEGRITY, REQ-TIED_YAML_CANONICALIZATION, REQ-TIED_PROJECT_LINT, REQ-TIED_FEEDBACK_REPORT_SKILL.

**CITDP draft:** [../CITDP-REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY.yaml](../CITDP-REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY.yaml)

---

## Environment

| Variable | Value |
| --- | --- |
| workspace_root | `/Users/fareed/Documents/dev/chatgpt/stdd` |
| TIED_BASE_PATH | `/Users/fareed/Documents/dev/chatgpt/stdd/tied-project` |
| execution_site | TIED store (not hl7receiver client tree for wave 1 writes) |
| depth_tier / gate_policy | minimal / advisory |

**pre_implementation gate:** `allowed: true` — [pre-implementation-gate-evidence.md](./pre-implementation-gate-evidence.md)

---

## Locked decisions (do not re-litigate)

1. **Wave 1:** store MCP + repair **store** `tied-project/` only; hl7receiver bulk repair is Phase 2 operator.
2. **Mutate paths fail-closed** on double-wrap (`DIAGNOSTIC: DETAIL_DOUBLE_WRAP`); **peel** only for read-only consumers (adversarial inquiry) via shared module.
3. Repair via **`tied_detail_shape_repair`** only for bulk — no sed/awk mass edit (fb-mx1dkqny).
4. Kaizen ingest was witness-only; complete R0.1–R0.2 before treating causes as confirmed.
5. **229 / 944** store detail YAMLs measured double-wrapped (2026-11-29); golden example `ARCH-TIED_AGENT_LOADER_REFRESH.yaml`.

---

## Do next (build-plan)

1. `tied_config_get_base_path` — confirm `tied-project/` under stdd.
2. **b-shape-0** — RED fixtures under `mcp-server/test/fixtures/detail-shape/`; witness-ledger rows → confirmed/refuted.
3. **b-shape-1..4** per [../PLAN.md](../PLAN.md).

**Verification (post-impl):**

```bash
cd mcp-server && npm test
```

Target: `tied_validate_consistency` ok on store after b-shape-4.

---

## Constraints

- No hl7receiver repair commit in wave 1.
- No rewrite of existing `feedback.yaml` witness rows.
- No notification transport in this REQ.
- Tokens not minted in index yet — **mint at start of b-shape-1**.