---
name: Mode B finding disposition (B2)
overview: "Hash-stable append-only finding disposition MCP tool + ledger replay in validateFindingDisposition; unblocks C# client verification after Option C PASS."
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-finding-disposition-pending
refine: complete
refine_plan: "2026-11-28"
plan_phase: close-out-ready
depth_tier: integrated
gate_policy: advisory
amend_reqs:
  - REQ-TIED_ADVERSARIAL_INQUIRY
  - REQ-TIED_CHECKLIST_GATE_ENFORCEMENT
client_feedback: fb-mx0t56kr-letiv3
store_feedback: fb-mx0t6xh6-7hshg3
sponsor_decision: B2_disposition_tool_append_only
cursor_plan: /Users/fareed/.cursor/plans/c#_disposition_escalation_cac0b90c.plan.md
---

# PLAN — Mode B finding disposition (B2)

**Working folder:** `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-finding-disposition-pending/`  
**Predecessor:** [mode-b-tag-bound-kind-informational](../mode-b-tag-bound-kind-informational/PLAN.md) (Option C shipped; client smoke PASS)  
**Client witness:** `clipboard-file-deployment` · ParsePayload · [client-smoke-evidence.md](../mode-b-tag-bound-kind-informational/evidence/client-smoke-evidence.md)  
**Artifacts:** [CITDP-Mode-B-Finding-Disposition.yaml](CITDP-Mode-B-Finding-Disposition.yaml) · [checklist-tracker.yaml](checklist-tracker.yaml) · [test-strategy.md](test-strategy.md) · [pseudo-code-draft.md](pseudo-code-draft.md)  
**Depth:** `integrated` · **gate_policy:** `advisory`  
**Build authority:** none until `@build-plan`

**Jev plan-skills adjunct:** skipped.  
**Plan process tools adjunct:** skipped.

---

## Sponsor decisions (recorded)

| Item | Choice |
| --- | --- |
| Approach | **B2** — `tied_adversarial_inquiry_finding_disposition_apply` + ledger replay |
| Rejected | B1 (validator informational waiver only), B3 (auto-disposition on inquiry run) |
| Audit | Append-only JSONL `kind: disposition`; no in-place finding line edits |
| Hash contract | Tool returns updated `finding-ledger.jsonl` hash; client/sponsor updates activation receipt or re-collects |
| Bulk UX | Opt-in `bulk: informational_observed` when gate snapshot shows `verdict: PASS` and all observed rows are informational kind |
| Non-goals v1 | Changing `gate-result.json` verdict; client-side validator forks |

**Principle:** Observed findings are evidence, not gate debt, once a sponsor records disposition through a store tool that preserves activation hashing semantics.

---

## Problem

Option C leaves **19 informational** rows in the phase ledger with `lifecycle: "observed"`. [`validateFindingDisposition`](../../../../mcp-server/src/checklist-validator.ts) stops at the first observed row → `finding_unresolved` (advisory warn in envelope; still blocks operator verification narrative). Client feedback `fb-mx0t56kr-letiv3` / store `fb-mx0t6xh6-7hshg3`.

```mermaid
flowchart LR
  run[tied_adversarial_inquiry_run]
  ledger[finding_ledger_jsonl]
  hash[artifact_hashes]
  disp[tied_adversarial_inquiry_finding_disposition_apply]
  replay[VALIDATE_FINDING_DISPOSITION_replay]
  run --> ledger --> hash
  disp --> ledger
  ledger --> replay
```

---

## Tool contract (refined)

**Name:** `tied_adversarial_inquiry_finding_disposition_apply`

| Field | Required | Notes |
| --- | --- | --- |
| `repository_root` | yes | Client or fixture repo root |
| `request_token` | yes | `working/{REQ}/adversarial-inquiry/...` |
| `phase` | yes | `verification` \| `close_out` \| … |
| `run_id` | yes | Must match inquiry activation for phase |
| `scope_hash` | yes | Must match activation receipt |
| `dispositions` | conditional | `[{ finding_id, to_lifecycle, rationale? }]` — `to_lifecycle`: `accepted` \| `resolved` \| `waived` |
| `bulk` | optional | `{ mode: informational_observed, gate_verdict: PASS }` — fails unless obligation snapshot validates |

**Ledger line** (`schemaVersion: adversarial-inquiry-finding.v1`, `kind: disposition`):

- `target_finding_id`, `to_lifecycle`, `run_id`, `scope_hash`, `disposed_at` (ISO), `disposed_by` (tool name), `ledger_hash_before`, optional `rationale`, optional `sponsor_ref`

**Outputs:** `{ ok, ledger_path, artifact_hash, disposition_line_count, activation_patch?: { artifact_hashes } }`

**Fail closed:** unknown id, duplicate disposition for same id+phase without supersede policy, scope/run mismatch, bulk when any observed row is reliability-driving.

---

## Build-plan sequence

1. LEAP + IMPL pseudo-code (`APPLY_FINDING_DISPOSITION`, amend `VALIDATE_FINDING_DISPOSITION`, register MCP tool).
2. RED T1–T6 per [test-strategy.md](test-strategy.md).
3. GREEN: `finding-disposition.ts` (new), `checklist-validator.ts`, `checklist-integration.ts` (ledger parser export), `tools/index.ts`.
4. Refresh csharp Mode B fixture envelope pins.
5. Client smoke: inquiry unchanged PASS → disposition apply → gate validate.

---

## Release blocker (store — discovered post-build)

B2 writer and replay are shipped, but a **second** `tied_adversarial_inquiry_run` on a ledger that already contains `kind: disposition` crashes in `appendLedger` (`checklist-integration.ts`) because non-`finding` lines are treated as `duplicate_link`. Client workarounds cannot repair [REQ-TIED_ADVERSARIAL_INQUIRY]; the fix is store-only.

**Sibling plan (pre-implementation):** [append-ledger-disposition-roundtrip](../append-ledger-disposition-roundtrip/PLAN.md) — must **`@build-plan`** before this folder’s close-out counts as complete for “disposition then optional re-inquiry” operator paths.

---

## Parallel (non-TIED)

Escalation + post-ship client recheck: `tied-project/non-tied-plans/csharp-client-inquiry-disposition-gap/` (optional; not blocking build).

---

## Handoff

**Do next:** `@build-plan` on [append-ledger-disposition-roundtrip](../append-ledger-disposition-roundtrip/PLAN.md), then `@close-out` here (LEAP YAML, fixture refresh, full client smoke including step 3 in sibling verification table).