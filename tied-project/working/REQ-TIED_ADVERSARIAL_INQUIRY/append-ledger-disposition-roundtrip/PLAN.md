---
name: appendLedger disposition round-trip (Mode B gap)
overview: "Store-only fix: checklist-integration appendLedger must tolerate kind disposition (and fail closed on unknown kinds) so a ledger with disposition lines accepts a later inquiry append without crashing."
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/append-ledger-disposition-roundtrip
refine: complete
refine_plan: "2026-11-28"
plan_phase: post-build
depth_tier: integrated
gate_policy: advisory
amend_reqs:
  - REQ-TIED_ADVERSARIAL_INQUIRY
predecessor: mode-b-finding-disposition-pending
store_only: true
---

# PLAN — appendLedger disposition round-trip

**Working folder:** `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/append-ledger-disposition-roundtrip/`  
**Predecessor:** [mode-b-finding-disposition-pending](../mode-b-finding-disposition-pending/PLAN.md) (B2 disposition writer shipped; client smoke blocked on second inquiry append)  
**Artifacts:** [CITDP-Append-Ledger-Disposition-Roundtrip.yaml](CITDP-Append-Ledger-Disposition-Roundtrip.yaml) · [checklist-tracker.yaml](checklist-tracker.yaml) · [test-strategy.md](test-strategy.md) · [pseudo-code-draft.md](pseudo-code-draft.md)

**Depth:** `integrated` · **gate_policy:** `advisory`  
**Build authority:** none until `@build-plan`

**Jev plan-skills adjunct:** skipped (single-module store regression).  
**Plan process tools adjunct:** skipped.

**Advisory gate (`pre_implementation`):** `tied_checklist_gate_validate` returned `missing citdp_path` when only `tracker_path` was supplied; CITDP path recorded in tracker `references.citdp` for build-plan gate reruns.

**Program order:** Blocks [mode-b-finding-disposition-pending](../mode-b-finding-disposition-pending/PLAN.md) `@close-out` and client “inquiry after disposition” smoke until this build ships.

---

## Sponsor intent (resolved)

| Item | Choice |
| --- | --- |
| Ownership | **Store (this repo)** — writer (`finding-disposition.ts`, `kind: disposition`) and reader (`appendLedger` in `checklist-integration.ts`) both live here |
| Rejected | Client ledger sanitization or skipping a second `tied_adversarial_inquiry_run` — does not repair [REQ-TIED_ADVERSARIAL_INQUIRY] activation semantics |
| Fix | `appendLedger` recognizes `disposition` lines when scanning existing JSONL; **skip** them for duplicate-link dedup; **throw** structured error on unknown `kind` (no `parsed.link.join` crash) |
| Contract | Every `kind` the disposition writer emits must round-trip through `appendLedger` without mutation of disposition rows |
| Test | RED regression: ledger with findings + disposition + duplicate_link, then `appendLedger` with new findings — succeeds and preserves disposition bytes |

---

## Problem

**Current:** `appendLedger` (`checklist-integration.ts` ~334–347) unions `finding` ids and non-finding lines as `duplicate_link` via `parsed.link.join("\0")`. Disposition lines have no `link` → runtime TypeError on any later inquiry run that re-opens the same ledger.

**Desired:** Same parser contract as `ledger-replay.ts`: `finding` | `duplicate_link` | `disposition`; unknown kinds fail closed with a diagnostic code.

```mermaid
flowchart LR
  disp[tied_adversarial_inquiry_finding_disposition_apply]
  ledger[(finding-ledger.jsonl)]
  replay[ledger-replay / validateFindingDisposition]
  run[tied_adversarial_inquiry_run]
  append[appendLedger]
  disp -->|append disposition| ledger
  run --> append
  append -->|read existing| ledger
  replay --> ledger
```

---

## Scope

**In scope**

- `mcp-server/src/adversarial-inquiry/checklist-integration.ts` — `LedgerLine` union + `appendLedger` scan loop
- `mcp-server/src/adversarial-inquiry/checklist-integration.test.ts` — RED via **`persistWorkingArtifacts`** (already public; `appendLedger` stays private)
- Optional refactor (build-plan choice): `ledger-line-kinds.ts` with `KNOWN_LEDGER_KINDS` consumed by `ledger-replay.ts` + `appendLedger` scan — satisfies kind-parity contract without duplicating string literals
- LEAP touch: `IMPL-TIED_ADVERSARIAL_INQUIRY` pseudo-code block for append ledger scan (small amend)

**Out of scope**

- Changing disposition writer format
- Client repos or envelope workarounds
- New MCP tools

---

## Build-plan sequence

1. Amend IMPL `essence_pseudocode` — `APPEND_FINDING_LEDGER` acknowledges disposition lines ([pseudo-code-draft.md](pseudo-code-draft.md)).
2. RED **T-APPEND-D1** … **T-APPEND-D4** per [test-strategy.md](test-strategy.md):
   - Seed temp repo: first `persistWorkingArtifacts` → append one disposition line with `fs.appendFile` (same shape as `finding-disposition.ts`) → second `persistWorkingArtifacts` with a **new** finding id (must not throw).
   - Unknown kind: pre-write `kind: "future_kind"` line → expect rejection message containing `unknown_ledger_line_kind` (or agreed store diagnostic prefix).
3. GREEN: extend `LedgerLine` union; `appendLedger` switch on `kind`; unknown → `throw new Error("unknown_ledger_line_kind:…")`.
4. `npx tsc -b` + `npm test -- src/adversarial-inquiry/checklist-integration.test.ts src/adversarial-inquiry/finding-disposition.test.ts`.
5. Rebuild `mcp-server/dist`; rerun Mode B client smoke chain from predecessor folder.

## Verification narrative (operator)

| Step | Tool / action | Pass signal |
| --- | --- | --- |
| 1 | `tied_adversarial_inquiry_run` | Ledger has findings only |
| 2 | `tied_adversarial_inquiry_finding_disposition_apply` | `artifact_hash` updates; disposition lines present |
| 3 | `tied_adversarial_inquiry_run` (same phase) | **No TypeError**; new findings appended if any |
| 4 | `tied_checklist_gate_validate` | `validateFindingDisposition` replay still clears disposed rows |

---

## Handoff

**Do next:** `@close-out` (optional LEAP amend) or rebuild client against `mcp-server/dist`.