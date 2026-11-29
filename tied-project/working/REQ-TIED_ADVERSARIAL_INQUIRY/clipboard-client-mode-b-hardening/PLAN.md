---
name: Clipboard client Mode B hardening
overview: "Seven clipboard-file-deployment adversarial-inquiry improvements as phased store waves under REQ-TIED_ADVERSARIAL_INQUIRY."
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/clipboard-client-mode-b-hardening
refine: complete
refine_plan: "2026-11-28"
plan_phase: close-out-ready
depth_tier: integrated
gate_policy: advisory
amend_reqs:
  - REQ-TIED_ADVERSARIAL_INQUIRY
  - REQ-TIED_AI_MODE_B_FINDING_DISPOSITION
  - REQ-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE
client_witness: clipboard-file-deployment
client_feedback: clipboard-client-backlog-2026-11-28
sponsor_decisions:
  binding: trailing_only_s_nn_on_assertion_line
  multi_assert_rejection: adapter_suppress_not_informational
  does_not_contain: preflight_list_only_v1
build_waves:
  - id: wave-ab
    label: "P0 structured errors + ledger replay parity + C# preflight"
  - id: wave-cd
    label: "P1 trailing binding + non_behavioral + rejection cardinality"
  - id: wave-e
    label: "P2 per-finding disposition expiry"
cursor_plan: /Users/fareed/.cursor/plans/clipboard_mode_b_hardening_499fec63.plan.md
---

# PLAN — Clipboard client Mode B hardening

**Working folder:** `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/clipboard-client-mode-b-hardening/`  
**Witness client:** `clipboard-file-deployment` · `PayloadParserTests.cs` · ParsePayload  
**Artifacts:** [CITDP-Clipboard-Client-Mode-B-Hardening.yaml](CITDP-Clipboard-Client-Mode-B-Hardening.yaml) · [checklist-tracker.yaml](checklist-tracker.yaml) · [test-strategy.md](test-strategy.md) · [pseudo-code-draft.md](pseudo-code-draft.md)  
**Depth:** `integrated` · **gate_policy:** `advisory`  
**Build authority:** none until `@build-plan`

**Jev plan-skills adjunct:** skipped.  
**Plan process tools adjunct:** skipped.

---

## Sponsor decisions (refined)

| Topic | Decision | Rationale |
| --- | --- | --- |
| Statement binding (item 1) | **Trailing `// S-nn` on assertion line only** | Single rule the store can validate; preamble comments are deprecated hints with diagnostics |
| Multi-assert rejection (item 5) | **Adapter suppress** (extend rejection chain) | No informational `tag_bound_semantic` for standard Throws + message/me on same `S-nn` |
| `Assert.DoesNotContain` (item 4) | **Preflight lists as unsupported v1**; do not add to `XUNIT_BEHAVIOR` until client sponsors allowlist expansion | Client asked for dry-run visibility, not silent mid-run failure |
| Ledger replay (item 2) | **Fail-closed on unknown kind** in shared module used by `appendLedger` and `ledger-replay` | Append path shipped; replay still tolerant — close parity gap |
| Disposition expiry (item 6) | **Per-finding `accepted_risk_expires_at`**; expiry → advisory `accepted_risk_expired` only | No auto-revert lifecycle v1 |
| MCP preflight tool | **Orchestrator-integrated v1**; optional standalone MCP in wave B only if client checklist requires | Avoid tool-surface sprawl |

---

## Predecessors (built; do not re-plan)

| Slice | Status | This plan |
| --- | --- | --- |
| [mode-b-finding-disposition-pending](../mode-b-finding-disposition-pending/PLAN.md) | B2 built; close-out ready | Wave E extends schema |
| [append-ledger-disposition-roundtrip](../append-ledger-disposition-roundtrip/PLAN.md) | Shipped | Wave A extends `ledger-line-kinds.ts` + replay |
| [mode-b-tag-bound-kind-informational](../mode-b-tag-bound-kind-informational/PLAN.md) | Option C shipped | Wave D removes noise for rejection pairs |
| [mode-b-csharp-rejection-assertion-chain](../mode-b-csharp-rejection-assertion-chain/PLAN.md) | R1 suppress shipped in adapter | Wave D extends coverage |
| [csharp-evidence-binding](../csharp-evidence-binding/PLAN.md) | Shipped | Wave C narrows contract |

---

## Problem

`clipboard-file-deployment` Mode B iteration surfaced seven store gaps: ambiguous tag binding heuristics, ledger kind parity only on append, late unsupported-assert discovery, meta-tests counted as behavior gaps, informational kind noise on rejection tests, thin disposition audit fields, and unstructured parse errors.

---

## Priority matrix

| P | # | Outcome |
| --- | --- | --- |
| **P0** | 7 | `AdversarialInquiryError` + MCP `{ ok, code, diagnostics[] }` at ledger/adapter/orchestrator boundaries |
| **P0** | 2 | `ledger-line-kinds.ts`; replay + append share kind set; matrix tests T-LEDGER-01..05 |
| **P0** | 4 | `preflightCsharpAssertions(source)` before fidelity; all unsupported calls with line numbers |
| **P1** | 1 | Trailing-only bind + `validateStatementTagPlacement` diagnostics |
| **P1** | 3 | `evidenceClass: non_behavioral` skips completeness in `compareDirection` |
| **P1** | 5 | Extend `COLLAPSE_REJECTION_ASSERTION_CHAIN` for remaining ParsePayload patterns |
| **P2** | 6 | Disposition lines: required `sponsor_ref` on non-bulk accept; optional ISO expiry |

```mermaid
flowchart TB
  waveAB[build wave AB P0]
  waveCD[build wave CD P1]
  waveE[build wave E P2]
  waveAB --> waveCD --> waveE
```

---

## Build-plan sequence

| Invoke | Scope | Entry tests |
| --- | --- | --- |
| **`@build-plan` wave AB** | Waves A+B | `structured-errors.test.ts`, `ledger-line-kinds.test.ts`, csharp preflight |
| **`@build-plan` wave CD** | Waves C+D | `statement-tag-binding.test.ts`, `core.test.ts`, csharp R2+ |
| **`@build-plan` wave E** | Wave E | `finding-disposition.test.ts`, `checklist-validator.test.ts` |
| **`@close-out`** | LEAP tokens, adoption, client smoke notes | `tied_validate_consistency` |

**Before wave E:** `@close-out` [mode-b-finding-disposition-pending](../mode-b-finding-disposition-pending/PLAN.md) if still open (unblocks client disposition baseline).

---

## Client verification (end state)

Mode B on ParsePayload after client moves preamble-only tags to assertion lines:

- Preflight: zero unsupported (or listed before run)
- Verdict PASS; no informational kind rows on standard rejection chains
- Per-finding disposition with `sponsor_ref`; second inquiry append after disposition (ledger regression)

Store does **not** edit the client repo in v1 — document migration in [adversarial-inquiry-client-checklist.md](../../../../docs/adversarial-inquiry-client-checklist.md).

---

## Out of scope (v1)

- Client auto-fix for tag placement
- NUnit/MSTest preflight parity (document)
- Gate verdict change on expired accepted risk
- Re-opening Option C for non-rejection kind labels

---

## Handoff

**Do next:** `@build-plan` — **wave CD** ([test-strategy.md](test-strategy.md) § Build wave CD).