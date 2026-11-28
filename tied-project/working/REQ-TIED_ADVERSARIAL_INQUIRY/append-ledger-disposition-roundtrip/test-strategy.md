# Test strategy — appendLedger disposition round-trip

**Traceability:** amend [REQ-TIED_ADVERSARIAL_INQUIRY], [IMPL-TIED_ADVERSARIAL_INQUIRY]  
**CITDP:** [CITDP-Append-Ledger-Disposition-Roundtrip.yaml](CITDP-Append-Ledger-Disposition-Roundtrip.yaml)

## Module boundaries

| Module | Path | Scope |
| --- | --- | --- |
| Ledger append | `checklist-integration.ts` | `appendLedger` line-kind scan |
| Ledger replay | `ledger-replay.ts` | unchanged; reference for allowed kinds |
| Disposition writer | `finding-disposition.ts` | unchanged; emits `kind: disposition` |

## Implementation order (build-plan)

1. IMPL pseudo-code amend (`APPEND_FINDING_LEDGER`).
2. RED in `checklist-integration.test.ts` using **`persistWorkingArtifacts`** twice on a temp `repositoryRoot` (mirrors production path through `appendLedger`).
3. GREEN `appendLedger` branch for `disposition`; explicit error for unknown `kind`.
4. Full `mcp-server` unit slice + `tsc -b`.

## RED harness (refined)

```text
// Pseudocode for T-APPEND-D3 (composition-level unit)
root := mkdtemp()
await persistWorkingArtifacts({ ... ledger with finding A ... })
paths := resolveArtifactPaths({ repositoryRoot: root, requestToken, phase })
fs.appendFile(paths.findingLedger, dispositionLineForFindingA)  // same JSON as finding-disposition.test.ts
ledger2 := { findings: [finding B], duplicateLinks: [] }
await persistWorkingArtifacts({ ... ledger: ledger2, same phase ... })  // must resolve
assert ledger file still contains disposition line verbatim
assert new finding B line appended
```

## RED cases

| ID | Layer | Setup | Expected |
| --- | --- | --- | --- |
| **T-APPEND-D1** | Unit | Existing file: one `finding`, one `disposition`, one `duplicate_link` | `appendLedger` with empty new ledger → no throw; file unchanged |
| **T-APPEND-D2** | Unit | Existing file: line with `kind: "future_kind"` | Rejects with error naming unknown kind (no TypeError) |
| **T-APPEND-D3** | Unit | Same as D1 + new finding id not in file | Appends one new finding line; disposition line bytes preserved |
| **T-APPEND-D4** | Unit | Interleaved order: finding, disposition, finding | Dedup and append behavior matches sorted append contract |

## Contract test (store suite)

**Preferred (build-plan):** `ledger-line-kinds.ts` exports `KNOWN_LEDGER_LINE_KINDS = ["finding", "duplicate_link", "disposition"] as const`; `appendLedger` rejects anything else; test asserts `finding-disposition.test.ts` sample disposition object parses with `kind` in that set.

**Fallback:** import disposition fixture string from `finding-disposition.test.ts` into checklist-integration test without new module (document parity in test name).

## Out of scope

- E2E client smoke (run after build in predecessor folder).