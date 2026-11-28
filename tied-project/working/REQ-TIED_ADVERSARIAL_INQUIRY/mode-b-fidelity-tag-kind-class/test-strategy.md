# Test strategy — Mode B tag-bound kind-class match

**Traceability:** [REQ-TIED_ADVERSARIAL_INQUIRY] · amend [REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH]  
**Feedback:** `fb-mx0nem3a-5cwple` · **CITDP:** [CITDP-Mode-B-Fidelity-Tag-Kind-Class.yaml](CITDP-Mode-B-Fidelity-Tag-Kind-Class.yaml)

## Module boundaries

| Module | Path | Scope |
| --- | --- | --- |
| Compare / classify | `core.ts` `compareDirection` | REQ-A amend only |
| Adoption | `docs/adversarial-inquiry-adoption.md` | Document kind-class rule |

**Out of scope for RED:** `project-orchestrator.ts`, `csharp-evidence-adapter.ts` (abc B/C unchanged).

## Implementation order (build-plan)

1. LEAP REQ/ARCH/IMPL + IMPL pseudo-code block for tag-bound kind-class branch.
2. RED **K1–K4** in `core.test.ts` (replace or supersede abc **A1**).
3. GREEN `compareDirection` branch.
4. Adoption + vocab RECORD.
5. Client smoke → `evidence/client-smoke-evidence.md`.

## RED cases — kind-class (direction A)

| ID | Setup | Expected |
| --- | --- | --- |
| **K1** | Spec `S-05` kind `behavior`, test obs `statementId S-05`, `evidenceBinding statement_tag`, same kind, **value mismatch** | **No** reliability finding for value mismatch |
| **K2** | Same tag-bound obs, **kind mismatch** (`behavior` vs `failure`) | Reliability with `proofBoundary: tag_bound_semantic` (or `semantic_fidelity` if sponsor chooses strict boundary — default **tag_bound_semantic** to match abc kind-mismatch **A3**) |
| **K3** | Same value mismatch **without** `evidenceBinding statement_tag` | Reliability `semantic_fidelity` (strict regression) |
| **K4** | Tag-bound, kind match, **order mismatch**, value match | **No** order reliability finding on direction A |

### Supersedes abc A1

| Prior | New |
| --- | --- |
| A1 expected `tag_bound_semantic` on tag-bound value mismatch | K1 expects **no** reliability row |

Retain abc **A2** (untagged strict) as covered by **K3**. Retain abc **A3** intent under **K2**.

## Security / safety

- No new file I/O; compare logic only.

## Operator smoke (post-build)

Same invocation as [mode-b-fidelity-abc client-smoke](../mode-b-fidelity-abc/evidence/client-smoke-evidence.md).

**Expect after kind-class:**

| Metric | abc baseline | target |
| --- | --- | --- |
| Direction-A `tag_bound_semantic` (value-only) | 106 | **0** |
| `helper_assertion_unbound` | 1 | unchanged (optional follow-on) |
| Completeness | 0 | 0 |
| Gate verdict | UNRELIABLE | improved (may still warn on helper diagnostic) |

## Commands

```bash
cd mcp-server && npm test -- src/adversarial-inquiry/core.test.ts
cd mcp-server && npx tsc -b
```