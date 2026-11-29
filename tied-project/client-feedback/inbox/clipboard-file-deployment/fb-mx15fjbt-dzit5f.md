# Methodology: checklist and gates did not enforce specified adversarial-inquiry steps (clipboard-file-deployment, REQ-CSHARP_DEPLOY_APP)

| Field | Value |
| --- | --- |
| **client receipt** | `fb-mx15fjbo-todsva` |
| **type** | `methodology_improvement` |
| **created_at** | 2026-11-29T01:16:56.340Z |
| **occurred_at** | 2026-11-29T01:16:56.340Z |

## Witness description

Sponsor witness report (/feedback). Client: clipboard-file-deployment, REQ-CSHARP_DEPLOY_APP, IMPL-CSHARP_PAYLOAD_PARSER.

Observation: the checklist and gates passed while steps the method specifies were not performed. Verification and close_out gates reached allowed: true with mutation, negative-control, and independent-oracle work missing. The gate accepted any file path as step evidence, so markdown records satisfied the evidence requirement.

Specified steps not performed or not enforced:
1. Independent oracle: tests were derived from the IMPL sidecar and bound to it, not derived independently from REQ/ARCH (plan docs/tied-adversarial-inquiry-plan.md section 4.4, lines 190-194).
2. Mutation and fault injection: one ad hoc injected-write check on S-21 only (unit-test-red and composition-integration rows call for these).
3. Negative controls per blocking detector (plan section 4.5): none recorded.
4. Review-gated findings: 66 findings bulk-accepted by the disposition tool, 48 of them non-informational (reliability and completeness), with no per-finding reviewer, rationale, or expiry.
5. Strict eligibility before blocking: the advisory result was treated as gate evidence.

Repro: tracker evidence_refs accept {kind: file_path}. Verification gate allowed true with the step completed on markdown records. Artifacts: tied-bundle/working/REQ-CSHARP_DEPLOY_APP/adversarial-inquiry/phase-verification/finding-ledger.jsonl; tied-project/working/REQ-CSHARP_DEPLOY_APP/evidence/handoff.

Sponsor intent: recommend a stronger checklist and gates. Proposed: typed evidence per step (derivation record naming REQ/ARCH ids and stating the sidecar was not read; command-evidence record for mutation runs; separate negative-control record; per-finding reviewer disposition with rationale and expiry). Gate validator rejects a file path where a typed record is required. Process separation: independent derivation by a session that receives only REQ and ARCH.

Workaround: none in client. Redaction: none needed.
