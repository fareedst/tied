# translate-sponsor-intent — PowerShell statement_tag binding

**Feedback:** `fb-mx19715g-topukx` · client `fb-mx19715b-249k03`

**Resolved intent:**

- Emit **`evidenceBinding: statement_tag`** on PowerShell observations whose `statementId` was resolved from `# S-nn` on the call site (same predicate as C# `pushObservation`).
- Set **`order`** from `orderFromStatementId` when tag-bound.
- **Do not** change `compareDirection` — existing `[REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH]` rules apply once binding is present.
- Kind class for harness calls **already** implemented (`Test-Refusal` → `failure`, `Write-CaseResult` → `behavior`/`failure`); no new classifier work in this slice.
- Client integrated Mode B smoke on `IMPL-FETCH_*` is **out of store build**; store ships adapter parity only.