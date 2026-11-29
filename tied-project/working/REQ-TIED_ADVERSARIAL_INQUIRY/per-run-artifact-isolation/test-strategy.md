# Test strategy — per-run artifact isolation (Slice Q)

**Traceability:** amend [REQ-TIED_ADVERSARIAL_INQUIRY], [REQ-TIED_CHECKLIST_GATE_ENFORCEMENT]  
**Feedback:** `fb-mx16ykdi-oog2pw` / client `fb-mx16xpys-g208y4` · **CITDP:** [CITDP-REQ-TIED_ADVERSARIAL_INQUIRY-sliceQ.yaml](CITDP-REQ-TIED_ADVERSARIAL_INQUIRY-sliceQ.yaml)

## Module boundaries

| Module | Path | Scope |
| --- | --- | --- |
| Path resolution | `checklist-integration.ts` | `sanitizeRunIdSegment`, `resolveArtifactPaths({ runId })`, `persistWorkingArtifacts` |
| Collector | `checklist-activation-collect.ts` | Read nested run directory when `runId` set |
| Pairing | `checklist-validator.ts` | `validateArtifactPath` for `phase-{phase}/run-*/` |
| Disposition | `finding-disposition.ts` | Ledger path matches inquiry run |
| MCP | `tools/index.ts` | Optional `artifact_root` passthrough |

## Implementation order (build-plan)

1. LEAP + IMPL pseudo-code (`SANITIZE_RUN_ID`, amend `RESOLVE_ARTIFACT_PATHS`).
2. RED `checklist-integration.test.ts` (SC-RUN-Q1, Q4).
3. GREEN path resolution + persist.
4. RED `checklist-activation-collect.test.ts` (SC-RUN-Q2); update existing success test path regex for `run-{id}/`.
5. RED `checklist-validator.test.ts` (SC-RUN-Q3).
6. RED `finding-disposition.test.ts` when disposition uses nested ledger.
7. MCP schema + docs.
8. `tied_validate_consistency`.

## RED cases

| ID | Layer | Setup | Expected |
| --- | --- | --- | --- |
| **SC-RUN-Q1** | Unit | Two `persistWorkingArtifacts` same `phase`, different `runId` | Distinct dirs; both `gate-result.json` exist; contents differ |
| **SC-RUN-Q2** | Unit | `runChecklistInquiry` with activation → `collectChecklistActivation` same `runId` | `collected.ok === true`; artifact paths match `.../phase-{phase}/run-{runId}/` |
| **SC-RUN-Q2b** | Unit | Artifacts only under `run-B/`; collect with `run_id=A` | Fail (`missing_activation_artifact` or provenance mismatch) |
| **SC-RUN-Q3** | Unit | `validateActivationPairing` with nested artifact paths | ok; root projection still rejected |
| **SC-RUN-Q4** | Unit | `run_id` with `..` or path separators | Throw / `INVALID_SCOPE` |
| **SC-RUN-Q5** | Unit | `persistWorkingArtifacts` with `phase`, no `runId` | Directory remains `phase-{phase}/` only (regression) |
| **SC-RUN-Q6** | Composition | `inquiry → collect → gate` (activation-collect.test pattern) | Still `allowed: true` after path update |

## Security / abuse

- `sanitizeRunIdSegment` must reject traversal and absolute segments before `path.join`.
- `artifact_root` must remain under inquiry root (`UNSAFE_ARTIFACT_PATH`).

## Operator smoke (post-build)

1. Store: targeted MCP test files listed in CITDP `evidence.command_seq`.
2. Client: two `tied_adversarial_inquiry_run` calls same `phase`, different `run_id`; list both directories under `adversarial-inquiry/phase-{phase}/`.