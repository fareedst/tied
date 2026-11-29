# PLAN — TIED detail file shape integrity (double-wrap countermeasure)

**REQ token (proposed):** `[REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY]` — mint at `@build-plan`  
**Prompt type:** `@refine-plan` pass 1 (2026-11-29)  
**Linked Cursor plan:** [detail_double-wrap_countermeasure_5748f275.plan.md](../../../../.cursor/plans/detail_double-wrap_countermeasure_5748f275.plan.md)

**Tracker:** [checklist-tracker.yaml](checklist-tracker.yaml)  
**CITDP (draft):** [CITDP-REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY.yaml](CITDP-REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY.yaml)  
**Test strategy:** [test-strategy.md](test-strategy.md)  
**Witness ledger:** [evidence/witness-ledger.md](evidence/witness-ledger.md)

**`plan_phase`:** `pre-implementation`  
**`depth_tier`:** `minimal` · **`gate_policy`:** `advisory`  
**Do next:** **`@build-plan`** (Phase 0 RED tests first inside build-plan wave b-shape-0)

**Jev plan-skills adjunct:** skipped — no Jev pilot surface in this REQ (MCP + loader only).  
**Plan process tools adjunct:** skipped — no new prompt-type skills.

---

## 0. Refine locks (pass 1)

| Topic | Decision |
| --- | --- |
| **Kaizen witness** | Four hl7receiver store ingest rows [`fb-mx1dkpme-q5uehl`](../../../client-feedback/inbox/hl7receiver/fb-mx1dkpme-q5uehl.md) … [`fb-mx1dkqny-42esbh`](../../../client-feedback/inbox/hl7receiver/fb-mx1dkqny-42esbh.md). Ingest valid; **causes unconfirmed** until Phase 0 (R0.1–R0.4). Receipt `observation_kind`/`impact` were `unknown`; `evidence_refs_validated` empty — address in same slice ([REQ-TIED_FEEDBACK_REPORT_SKILL]). |
| **Store corpus (measured)** | **229 / 944** project detail YAMLs under `tied-project/{requirements,architecture-decisions,implementation-decisions}/` repeat the token key nested under itself (scan 2026-11-29). Witness cited store ARCH example [`ARCH-TIED_AGENT_LOADER_REFRESH`](../../../architecture-decisions/ARCH-TIED_AGENT_LOADER_REFRESH.yaml). |
| **Wave 1 scope** | **Store MCP + repair store `tied-project/` only**; hl7receiver bulk repair is operator Phase 2 (post-ship). |
| **Canonical shape** | One top-level map key = token; **no** nested `TOKEN:` object field containing the real record body. |
| **Read policy** | **Fail-closed** for MCP paths that **mutate** or **serialize** detail (`yaml_detail_update`, `updateDetail`, `yaml_detail_create` updates): return `DIAGNOSTIC: DETAIL_DOUBLE_WRAP` without silent peel. **Peel allowed** only for **read-only consumers** that already tolerate legacy shape (`project-scope-loader`, adversarial inquiry) via shared module. |
| **Repair tool** | New MCP **`tied_detail_shape_repair`** (+ `tied-cli` wrapper); `tied_project_lint` **reports** shape issues; repair is explicit `--dry-run` / `--apply`. |
| **Kaizen capture** | Extend `classifyEvidenceRef` for `tied-project/` and `mcp-server/` without `./`; skill requires `observation_kind` + `impact`; default `observation_kind` to `user_report` when sponsor `/feedback` omits kind (if tests allow). |
| **Process (fb-mx1dkqny)** | Bulk conversion via repair command only; hand-edit only under documented `TIED_YAML_BYPASS` + sponsor ack. |

**Proposed tokens**

| Layer | Token |
| --- | --- |
| REQ | `REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY` |
| ARCH | `ARCH-TIED_DETAIL_SHAPE_VALIDATION` |
| IMPL | `IMPL-TIED_DETAIL_UNWRAP_AND_REPAIR` |

**Related:** [REQ-TIED_BOOTSTRAP_DETAIL_INTEGRITY](../../../requirements/REQ-TIED_BOOTSTRAP_DETAIL_INTEGRITY.yaml), [REQ-TIED_YAML_CANONICALIZATION](../../../requirements/REQ-TIED_YAML_CANONICALIZATION.yaml), [REQ-TIED_PROJECT_LINT](../../../requirements/REQ-TIED_PROJECT_LINT.yaml), [REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST](../../../citdp/CITDP-REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST.yaml).

---

## 1. Problem

`loadDetail` uses [`yamlRecordForToken`](../../../../mcp-server/src/detail-loader.ts) and returns the **inner** record when the file double-wraps, so a nested token key becomes an ordinary field. Updates merge against that shape and rewrite corrupted YAML. `tied_validate_consistency` validates refs on the peeled view and **does not** emit a shape defect. Adversarial inquiry already peels in [`unwrapRecord`](../../../../mcp-server/src/adversarial-inquiry/project-scope-loader.ts) — logic is duplicated and inconsistent with the loader.

---

## 2. Build waves (`@build-plan`)

| Block | Deliverable |
| --- | --- |
| **b-shape-0** | Phase 0 RED tests R0.1–R0.4; complete [witness-ledger](evidence/witness-ledger.md) |
| **b-shape-1** | Mint TIED REQ/ARCH/IMPL; promote CITDP; pseudo-code sidecar |
| **b-shape-2** | `detail-shape.ts` shared detect/peel; loader fail-closed; consistency `shape_issues` |
| **b-shape-3** | `tied_detail_shape_repair`; lint integration; kaizen `classifyEvidenceRef` + skill |
| **b-shape-4** | Apply repair to store tree (229 files); `tied_validate_consistency` green; feedback outcomes for four `fb-mx1dk*` |

---

## 3. Architecture sketch

```mermaid
flowchart TB
  disk[DetailYAML_on_disk]
  detect[detail_shape_detect]
  peel[detail_shape_peel]
  loadDetail[loadDetail_mutate_paths]
  inquiry[project_scope_read]
  repair[tied_detail_shape_repair]
  disk --> detect
  detect -->|double_wrap| loadDetail
  loadDetail -->|fail_closed| err[DIAGNOSTIC_DETAIL_DOUBLE_WRAP]
  detect -->|read_only| peel
  peel --> inquiry
  repair -->|apply| disk
```

---

## 4. Phase 2 (operator — out of wave 1)

1. Ship store MCP; hl7receiver `tied-install.sh --refresh`.
2. `tied_detail_shape_repair --dry-run` on client; sponsor review counts (witness: ~90 REQ/ARCH, ~83 non-C# IMPL).
3. `--apply` with backups; no sed/awk mass edit.

---

## 5. Risks

| Risk | Mitigation |
| --- | --- |
| 229-file store repair diff | Atomic writes; lint_yaml per file; single scoped commit |
| Breaking clients mid-session | Fail-closed only on write; peel on inquiry reads until clients repaired |
| False positive detect | Unit tests on `ARCH-TIED_AGENT_LOADER_REFRESH.yaml` shape + negative control |

---

## Changelog

| Date | prompt_type | Summary |
| --- | --- | --- |
| 2026-11-29 | refine-plan | Pass 1: witness locks, 229/944 store scan, fail-closed mutate vs peel read, working folder |