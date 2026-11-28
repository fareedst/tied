# Test strategy — tag-bound kind informational (Option C)

**Traceability:** [REQ-TIED_ADVERSARIAL_INQUIRY] · amend [REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH]  
**Feedback:** `fb-mx0p37mi-lzy37z` (sponsor Option **C**) · **CITDP:** [CITDP-Mode-B-Tag-Bound-Kind-Informational.yaml](CITDP-Mode-B-Tag-Bound-Kind-Informational.yaml)

## Module boundaries

| Module | Path | Scope |
| --- | --- | --- |
| Compare / classify | `core.ts` `compareDirection`, `classifyFidelity` | Tag-bound kind branch + informational kind |
| Types | `types.ts` `FidelityFindingKind` | Add `informational` |
| Adoption | `docs/adversarial-inquiry-adoption.md` | Supersede blocking kind mismatch wording |

**Out of scope for RED:** All adapters, `project-orchestrator.ts`, rejection-chain adapter.

## Implementation order (build-plan)

1. LEAP REQ/ARCH/IMPL + pseudo-code blocks `IS_TAG_BOUND_POLARITY_CONTRADICTION` and amend `COMPARE_DIRECTION_TAG_BOUND_KIND_CLASS`.
2. RED **K2′, K5–K8** in `core.test.ts`.
3. GREEN `core.ts` + `types.ts`.
4. Adoption + vocab RECORD.
5. Client smoke → `evidence/client-smoke-evidence.md`.

## RED cases — informational + contradiction

| ID | Setup | Expected |
| --- | --- | --- |
| **K1** | (regression) Tag-bound, kind **match**, value mismatch | No reliability (unchanged from kind-class) |
| **K2** (migrate) | Tag-bound A, **behavior** spec + **failure** obs (legacy kind-class K2 fixture) — value **without** throws token | `informational` + `tag_bound_semantic`; verdict **PASS** when sole mismatch finding |
| **K2′** | Tag-bound A, **failure** spec + **behavior** `Assert.Equal("err", ex.Message)` | `kind: informational`, verdict **not** UNRELIABLE |
| **K3** | Untagged value mismatch | `reliability` `semantic_fidelity` (unchanged) |
| **K4** | Tag-bound kind match, order mismatch | No order reliability (unchanged) |
| **K5** | failure spec + behavior `Assert.True(parsedOk)` tag-bound | `reliability` contradiction, `UNRELIABLE` |
| **K6** | behavior spec + failure `Assert.Throws<T>(…)` tag-bound | `reliability` contradiction |
| **K7** | failure spec + behavior `Assert.Equal` with rejection-support tokens in value | `informational` only |
| **K8** | Integration: classify after full normalized fixture matching client residual profile | `verdict: PASS`; all tag-bound kind mismatches `informational`; **0** kind-mismatch reliability unless contradiction cases injected |

### Supersedes kind-class K2

| Prior (kind-class) | New (Option C) |
| --- | --- |
| K2 kind mismatch → `reliability` | K2′ default → `informational`; K5/K6 → `reliability` |

## Pseudo-code hooks (build-plan LEAP)

```
IS_TAG_BOUND_POLARITY_CONTRADICTION(statement, observation)
  PRE: tag-bound direction A, kinds differ
  POST: true only for sponsor polarity contradiction rows in table above
```

## Operator smoke (post-build)

Reuse [client-smoke-args.json](evidence/client-smoke-args.json) (ParsePayload).

| Metric | Post rejection-chain | target |
| --- | --- | --- |
| Verdict | UNRELIABLE | **PASS** |
| `tag_bound_semantic` listed | 19 reliability | **19 informational** (or same count, informational kind) |
| Verdict-driving kind reliability | 19 | **0** |
| Completeness | 0 | 0 |

## Commands

```bash
cd mcp-server && npm test -- src/adversarial-inquiry/core.test.ts
cd mcp-server && npx tsc -b
```