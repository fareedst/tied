# Test strategy — Minitest statement_tag binding

**Traceability:** [REQ-TIED_ADVERSARIAL_INQUIRY] · consumer [REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH]  
**Feedback:** `fb-mx2h18yc-c911cx` · client `fb-mx2h18y6-msqis6` · LEAP `lp-2026-11-29T23-41-48-889Z-0019f1b65e86`  
**CITDP:** [CITDP-Minitest-Statement-Tag-Binding.yaml](CITDP-Minitest-Statement-Tag-Binding.yaml)

## Module boundaries

| Module | Path | Scope |
| --- | --- | --- |
| Minitest adapter | `minitest-adapter.ts` | Observation loop in `parseMinitestAssertions` |
| Compare / classify | `core.ts` | **Out of scope** (no RED) |
| Tag helpers | `statement-tag-binding.ts` | Import `orderFromStatementId` only |

**Regression surface:** existing normalization, location (T-MINITEST-LOC-*), unsupported-adapter, and **R1** (`statementId` from `# S-nn`) tests remain green.

## Implementation order (build-plan)

1. RED **MT-T1..MT-T3** (adapter unit tests).
2. GREEN observation emission (`tagBound`, `evidenceBinding`, `orderFromStatementId`).
3. RED **MT-T4** (`classifyFidelity` excerpt with tagged obs + spec fixture).
4. Optional RED **MT-T5** project orchestrator Ruby path if fixture available.
5. LEAP pseudo-code + docs.
6. `npm test` + `npx tsc -b`.

## RED cases — binding metadata (MT*)

Extends existing **R1** with binding and order asserts.

| ID | Setup | Expected |
| --- | --- | --- |
| **MT-T1** | `assert_equal 1, x # S-02` | Tagged obs: `evidenceBinding === "statement_tag"` |
| **MT-T2** | `assert_equal expected, value` without `# S-nn` | Observations have **no** `evidenceBinding` property |
| **MT-T3** | `assert value # S-17` | `order === 17` (from `orderFromStatementId`), not file emission index |
| **MT-T4** | Spec `[{ id: S-17, kind: behavior, value: "spec prose", order: 17 }]` + tagged obs kind `behavior`, value mismatch, `evidenceBinding statement_tag` | **No** reliability finding with `proofBoundary: semantic_fidelity` for value mismatch; order mismatch silent |
| **MT-T5** | `buildProjectInquiryInput` on Ruby fixture with `# S-nn` tags | `testEvidence` contains ≥1 obs with `evidenceBinding statement_tag` |

## Security / safety

- No new I/O; pure parse path.

## Operator smoke (post-build, client)

Re-run Mode B on `clipboard-file-deployment` for `IMPL-FETCH_SIGNED_SERVER` blocks with `tests/test-fetch-publisher.rb` / `tests/test-fetch-server.rb`. Expect tag-bound satisfaction: no blanket "Evidence does not match the specified statement" / "Evidence order differs" for tagged assertion lines (kind informational rows may remain per Option C).