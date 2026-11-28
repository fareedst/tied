# Test strategy — C# rejection assertion chain

**Traceability:** [REQ-TIED_ADVERSARIAL_INQUIRY] · amend [REQ-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE]  
**Feedback:** `fb-mx0p37mi-lzy37z` · **CITDP:** [CITDP-Mode-B-CSharp-Rejection-Assertion-Chain.yaml](CITDP-Mode-B-CSharp-Rejection-Assertion-Chain.yaml)

## Module boundaries

| Module | Path | Scope |
| --- | --- | --- |
| C# adapter | `csharp-evidence-adapter.ts` | Rejection chain post-pass only |
| Core | `core.ts` | Regression only (no intended change) |

## Implementation order (build-plan)

1. LEAP REQ/ARCH/IMPL + pseudo-code `COLLAPSE_REJECTION_ASSERTION_CHAIN`.
2. RED **R1–R4** in `csharp-evidence-adapter.test.ts`.
3. GREEN post-pass + helper integration unchanged.
4. Adoption + vocab.
5. Client smoke.

## RED cases — adapter (R1–R4)

| ID | Setup | Expected |
| --- | --- | --- |
| **R1** | xUnit test: `var ex = Assert.Throws<T>(...); // S-06` then `Assert.True(ex.Message.Contains(...)); // S-06` | **One** failure obs for S-06 (no separate behavior obs for message line) |
| **R2** | Two `Assert.True` same `S-nn`, no Throws | **Two** behavior obs (unchanged) |
| **R3** | Throws `@S-06`, message assert `@S-07` | **Both** obs kept |
| **R4** | Throws only, tagged | **One** failure obs (regression) |

## Integration smoke

Reuse [kind-class client-smoke-args](../mode-b-fidelity-tag-kind-class/evidence/client-smoke-args.json).

| Metric | kind-class baseline | target |
| --- | --- | --- |
| direction-A `tag_bound_semantic` (kind) | 46–70 | **0** (standard rejection chains) |
| behavior statements | match spec kind | unchanged |

## Commands

```bash
cd mcp-server && npm test -- src/adversarial-inquiry/csharp-evidence-adapter.test.ts
cd mcp-server && npx tsc -b
```