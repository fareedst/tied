# Test strategy — Mode B fidelity A/B/C

**Traceability:** [REQ-TIED_ADVERSARIAL_INQUIRY] · program REQs A/B/C (mint at `@build-plan`)  
**Feedback:** `fb-mx0lzfzl-0tlhdj` · **CITDP:** [CITDP-Mode-B-Fidelity-ABC.yaml](CITDP-Mode-B-Fidelity-ABC.yaml)

## Module boundaries

| Module | Path | REQ |
| --- | --- | --- |
| Compare / classify | `core.ts` | A, B |
| Orchestrator profile | `project-orchestrator.ts` | B |
| C# adapter | `csharp-evidence-adapter.ts` | C |
| Adoption | `docs/adversarial-inquiry-adoption.md` | A, B, C |

## Implementation order (build-plan)

1. **B** — `REQ-TIED_AI_MODE_B_TEST_ONLY_COMPLETENESS` (unblocks 21× completeness noise)
2. **A** — `REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH`
3. **C** — `REQ-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE` (can parallel A after core contract clear)

## RED cases — B (test_only completeness)

| ID | Setup | Expected |
| --- | --- | --- |
| B1 | `productionEvidence: []`, profile `test_only` | No direction-B completeness findings; provenance notes `production_completeness: not_applicable_test_only` |
| B2 | `productionEvidence: [obs]`, profile default or `full` | Direction-B compare runs (regression) |
| B3 | Omit `production_evidence` in Mode B scope | Same as B1 (orchestrator default profile) |

## RED cases — A (tag_bound_semantic)

| ID | Setup | Expected |
| --- | --- | --- |
| A1 | Spec `S-05` + test obs `statementId S-05`, `evidenceBinding statement_tag`, value mismatch | Reliability with `proofBoundary: tag_bound_semantic`; not counted as completeness gap on A |
| A2 | Same obs without tag binding metadata | Reliability `semantic_fidelity` (strict, unchanged) |
| A3 | Tag-bound obs, kind mismatch | `tag_bound_semantic` (advisory policy) |

## RED cases — C (helper trace)

| ID | Setup | Expected |
| --- | --- | --- |
| C1 | Test method `// S-05` + same-file `AssertRejected` wrapping inner `Assert.Throws` | Inner assert observations tagged `S-05` (supplement call-site obs) |
| C2 | `AssertRejected` without method tag | `helper_assertion_unbound` diagnostic; no orphan “not in specification” for line-local id |
| C3 | Multi-file helper (out of scope) | Unchanged — no expansion |

## Security / safety

- No new arbitrary file reads beyond existing scope loader paths.
- Helper expansion limited to same-file, one-hop, v1 helper list.

## Operator smoke (post-build)

Re-run Mode B on `clipboard-file-deployment`:

- `impl_token`: `IMPL-CSHARP_PAYLOAD_PARSER`
- `test_path`: `csharp/tests/ClipboardInstall.Tests/PayloadParserTests.cs`

Record under `evidence/client-smoke-evidence.md`. Expect: no direction-B completeness; helper lines 116/267 quieter; tag-bound value deltas labeled `tag_bound_semantic`.

## Commands (verification phase)

```bash
cd mcp-server && npm test -- src/adversarial-inquiry/core.test.ts src/adversarial-inquiry/project-orchestrator.test.ts src/adversarial-inquiry/csharp-evidence-adapter.test.ts
cd mcp-server && npx tsc -b
```