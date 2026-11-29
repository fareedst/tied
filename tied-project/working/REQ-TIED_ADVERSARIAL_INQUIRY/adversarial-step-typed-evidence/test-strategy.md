# Test strategy — adversarial step typed evidence

**Traceability:** amend [REQ-TIED_ADVERSARIAL_INQUIRY], [REQ-TIED_CHECKLIST_GATE_ENFORCEMENT]  
**Feedback:** `fb-mx15i32b-ysqknd` / client `fb-mx15i328-x8o9j8` · **CITDP:** [CITDP-Adversarial-Step-Typed-Evidence.yaml](CITDP-Adversarial-Step-Typed-Evidence.yaml)

## Module boundaries

| Module | Path | Scope |
| --- | --- | --- |
| Typed contracts | `checklist-validator.ts` | `SLUG_EVIDENCE_CONTRACTS`, `validateTypedStepEvidence`, hook in `validateTracker` |
| Bulk filter | `ledger-replay.ts`, `finding-disposition.ts` | Informational-only observed set for bulk mode |
| Checklist template | `tied-bundle/docs/agent-req-implementation-checklist.yaml` | New slugs + evidence_refs_format |
| Operator docs | `docs/adversarial-inquiry-client-checklist.md` | Typed record examples |

**Fixture source:** Redact/copy structure from clipboard [checklist-tracker.yaml](file:///Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-project/working/REQ-CSHARP_DEPLOY_APP/checklist-tracker.yaml) into `mcp-server` test fixture (no client repo dependency in CI).

## Implementation order (build-plan)

1. LEAP + IMPL pseudo-code (`VALIDATE_TYPED_STEP_EVIDENCE`, amend `validateTracker`).
2. RED validator tests (`checklist-validator.test.ts`).
3. RED gate MCP integration (`tools/checklist-gate-mcp.test.ts`).
4. RED bulk filter (`finding-disposition.test.ts` / `ledger-replay.test.ts`).
5. GREEN implementation.
6. Update checklist template + client checklist doc.
7. Optional clipboard dogfood with real typed records (operator, not CI).

## RED cases

| ID | Layer | Setup | Expected |
| --- | --- | --- | --- |
| **T1** | Unit | Integrated depth; `unit-test-red` completed with only `file_path` ref | `missing_typed_evidence:unit-test-red` (warn v1) |
| **T2** | Unit | `independent-oracle` completed with valid `derivation_record` | ok |
| **T3** | Unit | `derivation_record` missing `sidecar_not_read` or same session id | fail |
| **T4** | Unit | `negative-control` without `negative_control_record` | fail |
| **T5** | Unit | Bulk ledger: mixed informational + reliability observed | Tool reject; not all ids dispositioned |
| **T6** | Unit | Bulk ledger: informational observed only + PASS gate | ok (B2 unchanged happy path) |
| **T7** | Composition | Minimal depth tracker with file_path only | ok — contracts not applied |
| **T8** | Composition | `strict_candidate` + advisory inquiry receipt without `strict_eligibility_record` | diagnostic `advisory_inquiry_not_blocking` |

## Security / abuse

- Typed records must not embed secrets; validator checks shape only.
- `reviewer_disposition` expiry must parse as ISO-8601; expired rejects at verification phase.

## Operator smoke (post-build)

1. Store: `npm test` checklist-validator + finding-disposition suites.
2. Client: re-run gate on **REQ-CSHARP_DEPLOY_APP** with intentional incomplete typed refs → expect new diagnostics.
3. Client: add minimal valid `derivation_record` + `negative_control_record` → verification gate progresses.