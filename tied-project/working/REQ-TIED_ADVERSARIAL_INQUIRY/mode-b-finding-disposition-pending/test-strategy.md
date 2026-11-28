# Test strategy — Mode B finding disposition (B2)

**Traceability:** amend [REQ-TIED_ADVERSARIAL_INQUIRY], [REQ-TIED_CHECKLIST_GATE_ENFORCEMENT]  
**Feedback:** `fb-mx0t56kr-letiv3` / `fb-mx0t6xh6-7hshg3` · **CITDP:** [CITDP-Mode-B-Finding-Disposition.yaml](CITDP-Mode-B-Finding-Disposition.yaml)

## Module boundaries

| Module | Path | Scope |
| --- | --- | --- |
| Ledger replay | new `finding-disposition.ts` (or `adversarial-inquiry/ledger-replay.ts`) | `REPLAY_EFFECTIVE_FINDING_LIFECYCLE` |
| Gate validator | `checklist-validator.ts` | `validateFindingDisposition` uses replay |
| MCP tool | `tools/index.ts` + handler module | `tied_adversarial_inquiry_finding_disposition_apply` |
| Envelope | `request-evidence-envelope/build.ts` | A5 uses same replay (via shared export) |

**Out of scope RED v1:** Changing inquiry verdict logic in `core.ts`; client repos.

## Implementation order (build-plan)

1. LEAP + pseudo-code in IMPL sidecars.
2. RED replay + validator tests (`checklist-validator.test.ts`).
3. RED tool composition (`adversarial-inquiry-mcp.test.ts` or dedicated file).
4. GREEN implementation modules.
5. Refresh `adversarial-inquiry-csharp-mode-b` envelope fixture after disposition harness path exists.
6. Document client operator step in [adversarial-inquiry-client-checklist.md](../../../../docs/adversarial-inquiry-client-checklist.md) §E (disposition after PASS).

## RED cases

| ID | Layer | Setup | Expected |
| --- | --- | --- | --- |
| **T1** | Unit | Ledger: one `finding` observed + one `disposition` → `accepted` | `validateFindingDisposition` → ok, no `finding_unresolved` (advisory) |
| **T2** | Unit | Observed reliability, no disposition line | `finding_unresolved` retained |
| **T3** | Unit | Receipt hash stale after hand-edit (no disposition line) | `artifact_hash_mismatch` |
| **T4** | Unit | Two disposition lines same id (second wins) | Effective lifecycle = last disposition |
| **T5** | Composition | Fixture inquiry run then disposition apply with wrong `run_id` | Tool error; ledger byte-identical |
| **T6** | Composition | Csharp mini-project: disposition all informational + refresh hash | Envelope A5 `finding_unresolved` warn count reduced for that phase |
| **T7** | Composition | `bulk: informational_observed` with PASS gate but mixed reliability in ledger | Tool rejects `BULK_GATE_MISMATCH` |

## Security / abuse

- Disposition tool must not accept absolute paths outside `working/{REQ}/adversarial-inquiry/`.
- `waived` requires `sponsor_ref` when `gate_policy: strict_candidate` (defer if strict not in scope).

## Operator smoke (post-build)

1. Store: `npm run build` + `npm test` adversarial-inquiry + checklist-validator suites.
2. Client: [client-smoke-args.json](../mode-b-tag-bound-kind-informational/evidence/client-smoke-args.json) → PASS (unchanged).
3. Client: disposition apply on phase ledger → update activation / `tied_checklist_activation_collect` → gate validate verification.