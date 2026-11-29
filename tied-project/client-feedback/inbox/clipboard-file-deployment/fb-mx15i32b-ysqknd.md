# Methodology (corrected): checklist and gates did not enforce specified adversarial-inquiry steps (clipboard-file-deployment, REQ-CSHARP_DEPLOY_APP)

| Field | Value |
| --- | --- |
| **client receipt** | `fb-mx15i328-x8o9j8` |
| **type** | `methodology_improvement` |
| **created_at** | 2026-11-29T01:18:55.232Z |
| **occurred_at** | 2026-11-29T01:18:55.232Z |

## Witness description

Sponsor witness report (/feedback), corrected. Supersedes fb-mx15fjbo-todsva, whose evidence references were rejected (relative paths) and whose description cited a wrong handoff path.

Client: clipboard-file-deployment. REQ-CSHARP_DEPLOY_APP. IMPL-CSHARP_PAYLOAD_PARSER.

Observation: the checklist and gates passed while steps the method specifies were not performed. The verification and close_out gates reached allowed: true with mutation, negative-control, and independent-oracle work missing. The gate accepted a file path as step evidence, so markdown records satisfied the evidence requirement.

Specified steps not performed or not enforced:
1. Independent oracle: tests were derived from the IMPL sidecar and bound to it, not derived independently from REQ/ARCH (docs/tied-adversarial-inquiry-plan.md section 4.4; lines 190-194).
2. Mutation and fault injection: one ad hoc injected-write check on S-21 only. The unit-test-red and composition-integration steps call for these.
3. Negative controls per blocking detector (plan section 4.5): none recorded.
4. Review-gated findings: 66 findings were bulk-accepted by the disposition tool, 48 of them non-informational (reliability and completeness). No per-finding reviewer, rationale, or expiry was recorded.
5. Strict eligibility before blocking: the advisory result was used as gate evidence.

Repro: tracker evidence_refs accept {kind: file_path}. The verification gate reached allowed: true with the step completed on markdown records.

Sponsor intent: recommend a stronger checklist and gates. Proposed in the draft: typed evidence per step (derivation record naming REQ/ARCH ids and stating the sidecar was not read; command-evidence record for mutation runs; separate negative-control record; per-finding reviewer disposition with rationale and expiry). The gate validator rejects a file path where a typed record is required. Process separation: independent derivation by a session that receives only REQ and ARCH. Store-side items listed in the draft: validator rule, new evidence kinds, absolute-path evidence refs, bulk disposition limited to informational findings.

Workaround: none in the client. Redaction: none needed.
