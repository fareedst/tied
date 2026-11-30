# Test strategy — Mode B fidelity / specification id join

**Traceability:** [REQ-TIED_ADVERSARIAL_INQUIRY] · [IMPL-TIED_ADVERSARIAL_INQUIRY] · [ARCH-TIED_ADVERSARIAL_INQUIRY]  
**Feedback:** `fb-mx0jr2s0-7jzzoy` (v1) · **Ring P1:** `fb-mx2h1asq-p4d5kx` / `lp-2026-11-29T23-41-50-394Z-fc5ab09f8814`  
**CITDP:** [CITDP-Mode-B-Fidelity-Spec-Join.yaml](CITDP-Mode-B-Fidelity-Spec-Join.yaml)

## Module boundaries

| Module | Path | Validates independently |
| --- | --- | --- |
| Spec parser | `specification-from-pseudocode.ts` (new) | Line tags, multi-tag, untagged fallback |
| Core normalize | `core.ts` | String spec uses shared parser |
| Orchestrator | `project-orchestrator.ts` | `extractSpecification` materializes tagged rows |
| Fidelity classify | `core.ts` | Join success / regression capture |
| Adoption | `docs/adversarial-inquiry-adoption.md` | Manual review in build |

## RED cases — specification-from-pseudocode (J*)

| ID | Input | Expected |
| --- | --- | --- |
| J1 | Single line `Reject invalid schema // S-05` | One statement `id: S-05`, `kind: behavior` |
| J2 | Two lines: untagged `Setup context` then `// S-01 verify parse` | **Pass 2:** only `S-01` (untagged line omitted — tagged sidecar mode) |
| J3 | `// S-14, S-16 shared behavior on one line` | Two statements, same `value`, ids `S-14` and `S-16` |
| J4 | Multi-line numbered list `1. First` `2. // S-02 second` | **Pass 2:** only `S-02` |
| J5 | Empty lines and whitespace | Ignored; order stable |
| J6 | No `S-nn` anywhere (legacy fixture prose) | `statement-1`..`statement-n` only (matches old `parseSpecification` shape) |
| J7 | Six untagged lines + one `// S-01` line (pointer-style sidecar) | Ids are **only** `S-01` (no `statement-1`..`statement-6`) |

## RED cases — core classify (K*)

| ID | Setup | Expected (post-build) |
| --- | --- | --- |
| K1 | String spec `// S-05 reject` + evidence `statementId S-05` (mismatched values) | No completeness for orphan `statement-*`; no “not in specification” for `S-05`; may retain value `reliability` (acceptable) |
| K4 | Mixed sidecar: 6 untagged lines + lines tagged `S-01`..`S-12` + matching tagged evidence | No completeness finding with `statementId` matching `statement-[1-6]` |
| K2 | Pre-build capture (symptom) | **Replace** with K1 after parser ships |
| K3 | Structured array spec `id: S-05` + matching evidence | PASS when kind/value align |

## RED cases — orchestrator / fixture (F*)

| ID | Fixture | Expected |
| --- | --- | --- |
| F1 | `adversarial-inquiry-csharp-mode-b` with pseudo line tagged `S-01` + tagged test | Completeness finding count drops for `S-01` vs pre-amendment baseline |
| F2 | Untagged Go mini-project | Spec id shape unchanged (regression) |

## Security / safety

- Parser operates on in-memory strings already loaded by scope loader; no new file reads.
- Reuse bounded `S-\d{2}` regex from `statement-tag-binding.ts` (import `extractStatementTagIds`).

## Operator smoke (post-build, not RED in plan)

Re-run Mode B on:

- `project_root`: `clipboard-file-deployment`
- `impl_token`: `IMPL-CSHARP_PAYLOAD_PARSER`
- `test_path`: `PayloadParserTests.cs`

Record under `evidence/client-smoke-evidence.md`. Success: material reduction in “no corresponding evidence” for tagged `S-nn`; document residual value-level `UNRELIABLE` until IMPL values align.

## Commands (verification phase)

```bash
cd mcp-server && npm test -- src/adversarial-inquiry/specification-from-pseudocode.test.ts src/adversarial-inquiry/core.test.ts src/adversarial-inquiry/project-orchestrator.test.ts
cd mcp-server && npx tsc -b
```