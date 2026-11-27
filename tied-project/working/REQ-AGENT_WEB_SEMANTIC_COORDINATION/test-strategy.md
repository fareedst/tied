# Test strategy (design only) — REQ-AGENT_WEB_SEMANTIC_COORDINATION

**Status:** design. No RED tests authored in plan mode (see PLAN.md §2 and §5).
**Scope:** read-only observation slice. Execution (F15, B08–B12) is out of scope until `REQ-ACW-EXECUTION` is activated.

## 1. Test levels

| Level | What it verifies | When it runs |
|---|---|---|
| Contract (schema) | Snapshot, history, changes, and detail payloads conform to the IMPL shapes (fields, types, IDs, version, freshness, lifecycle status) | Per surface, during build |
| Semantic behavior | Published facts match the application's committed state for a given fixture | Once a reference application is chosen |
| Negative / distinction | The D01–D10 distinctions hold (see §2) | Unit and contract |
| Bounded-query | Limits, omissions, and continuation references are reported, never silently truncated (A04, F14) | Contract |
| Resync | Gaps in change sequences produce an explicit gap signal and a fresh snapshot route (B15) | Contract |

Module validation per [REQ-MODULE_VALIDATION]: each surface is validated independently with mocked state before integration.

## 2. Distinction tests (D01–D10)

Each distinction becomes at least one negative case. The case must fail if the distinction is violated.

| Distinction | Negative case to assert |
|---|---|
| D01 rendered ≠ committed | A rendered-only (optimistic) value is marked provisional, not committed |
| D02 observed ≠ inferred | An inferred conclusion is tagged as inferred, with its basis |
| D03 recommended ≠ permitted | A recommendation carries no permission flag |
| D04 available ≠ authorized | An action listed as available still carries an authorization requirement |
| D05 requested ≠ accepted | A requested operation without acceptance is reported as requested |
| D06 accepted ≠ completed | An accepted operation is not reported as completed without completion evidence |
| D07 local ≠ downstream | Local success without downstream confirmation is not reported as end-to-end success |
| D08 missing ≠ did-not-occur | An absent event yields "unknown", not "failed" or "not done" |
| D09 recent ≠ audit | A history response declares its window and is not presented as complete |
| D10 semantics ≠ visual | Visual-only checks are out of scope; the test plan states this explicitly |

## 3. Requirement-to-test mapping (summary)

| REQ | Test focus |
|---|---|
| REQ-ACW-SNAPSHOT | Snapshot contract, version, freshness fields |
| REQ-ACW-PRESENT_TRUTH | Provenance and provisional/stale/unknown marking (D01, D02, D08) |
| REQ-ACW-HISTORY | Bounded window, causal links, continuation (D09) |
| REQ-ACW-PENDING_WORK | Lifecycle states; no completion promise (D05–D07) |
| REQ-ACW-ERRORS | Machine-readable reasons, severity, recoverability |
| REQ-ACW-CHANGES | Sequence deltas, gap detection, resync (B15) |
| REQ-ACW-DETAILS | Bounded detail queries with omission markers (F14) |
| REQ-ACW-CAPABILITY_INDEX | Action descriptions carry no execution authority (D03, D04) |
| REQ-ACW-CONTEXT_CONTINUITY | Stable IDs across navigation (B14, F16) |
| REQ-ACW-SECURITY | Observation triggers no business operation (B08); field-level redaction (Q09) |

## 4. Acceptance evidence required before close-out

- Contract tests for each surface, linked to their REQ token in the test name.
- A negative case for every D01–D10 item (or an explicit "not applicable" with reason for D10).
- A bounded-query test proving omissions are reported.
- Results traceability: each R01–R12 result traces to at least one passing test or REQ criterion.

## 5. Q08 — observable criteria (deferred to a bound application)

Q08 asks what proves the interface reflects reality. Criterion to adopt when an application is bound: for a fixture, a published snapshot must equal the application's committed state, and each published transition must match an observed state change. This cannot be tested in the read-only, app-independent slice; it is recorded as a dependency.

## 6. Out-of-scope for this slice

- Controlled execution tests (idempotency, retries, indeterminate outcomes — B11).
- Transport and subscription tests (Q04, Q05).
- Visual or layout checks (D10).
