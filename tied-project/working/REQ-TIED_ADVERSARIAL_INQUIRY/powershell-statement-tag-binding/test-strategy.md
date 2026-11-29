# Test strategy — PowerShell statement_tag binding

**Traceability:** [REQ-TIED_ADVERSARIAL_INQUIRY] · consumer [REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH]  
**Feedback:** `fb-mx19715g-topukx` · client `fb-mx19715b-249k03`  
**CITDP:** [CITDP-PowerShell-Statement-Tag-Binding.yaml](CITDP-PowerShell-Statement-Tag-Binding.yaml)

## Module boundaries

| Module | Path | Scope |
| --- | --- | --- |
| PowerShell adapter | `powershell-evidence-adapter.ts` | `pushObservation` metadata only |
| Compare / classify | `core.ts` | **Out of scope** (no RED) |
| Tag helpers | `statement-tag-binding.ts` | Import `orderFromStatementId` only |

**Regression surface:** existing **H1–H5** in `powershell-evidence-adapter.test.ts` remain green (kind/polarity unchanged).

## Implementation order (build-plan)

1. RED **PS-T1..PS-T3** (adapter unit tests).
2. GREEN `pushObservation`.
3. RED **PS-T4** (classifyFidelity excerpt or dedicated case in `powershell-evidence-adapter.test.ts` using exported `classifyFidelity` + minimal spec fixture).
4. Optional RED **PS-T5** orchestrator fixture path.
5. LEAP pseudo-code + docs.
6. `npm test` + `npx tsc -b`.

## RED cases — binding metadata (PS*)

Harness fixture aligned with [`powershell-mode-b`](../powershell-mode-b/test-strategy.md) **H*** rows; extends **H2** with binding asserts.

| ID | Setup | Expected |
| --- | --- | --- |
| **PS-T1** | `Test-Refusal ... # S-01` on call line | Tagged obs: `evidenceBinding === "statement_tag"` |
| **PS-T2** | `Test-Refusal` without `# S-nn` | Observations have **no** `evidenceBinding` property |
| **PS-T3** | `# S-05` on call line | `order === 5` (from `orderFromStatementId`), not file emission index |
| **PS-T4** | Spec `[{ id: S-01, kind: behavior, value: "spec prose", order: 1 }]` + tagged obs kind `failure`, value mismatch, `evidenceBinding statement_tag` | **No** reliability finding with `proofBoundary: semantic_fidelity` for value mismatch; order mismatch silent |
| **PS-T5** | `buildProjectInquiryInput` on harness fixture with tags | `testEvidence` contains ≥1 obs with `evidenceBinding statement_tag` |

### Pester parity (implicit)

Any Pester line with trailing `# S-nn` must satisfy **PS-T1** / **PS-T3** through shared `pushObservation` (no separate Pester RED unless regression found).

## Security / safety

- No new I/O; pure parse path.

## Operator smoke (post-build, client)

Re-run Mode B on `clipboard-file-deployment` for three `IMPL-FETCH_*` blocks with `tests/test-fetch-installer.ps1`. Expect tag-bound satisfaction: no blanket "Evidence does not match the specified statement" / "Evidence order differs" for tagged call sites (kind informational rows may remain per Option C).