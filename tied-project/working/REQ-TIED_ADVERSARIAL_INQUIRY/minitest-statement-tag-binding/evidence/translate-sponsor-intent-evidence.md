# translate-sponsor-intent — Minitest statement_tag binding

**Feedback:** `fb-mx2h18yc-c911cx` · client `fb-mx2h18y6-msqis6` · **LEAP:** `lp-2026-11-29T23-41-48-889Z-0019f1b65e86`

**Resolved intent:**

- Emit **`evidenceBinding: statement_tag`** on Minitest observations whose `statementId` was resolved from trailing `# S-nn` (same predicate as C# / PowerShell `pushObservation`).
- Set **`order`** from `orderFromStatementId` when tag-bound.
- **Do not** change `compareDirection` — existing `[REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH]` rules apply once binding is present.
- **`go-evidence-adapter.ts`** has the same gap — document for a future slice; **not** in P0 build scope.
- Client integrated Mode B smoke on `test-fetch-*.rb` is **out of store build**; store ships adapter parity only.