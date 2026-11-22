# Deployment variance operator checklist

**Traceability:** [REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3](../../requirements/REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3.yaml) · [defragment-deployment-variance-envelope-compose.md](../../../tied-bundle/docs/defragment-deployment-variance-envelope-compose.md)

**Reference:** [DeFragment deployment × TIED](../../../docs/comparisons/defragment-simplifying-genai-technology-deployment-vs-tied-agent-management.md) · [provenance labels compose](../../../tied-bundle/docs/defragment-provenance-labels-compose.md) · [pre-handoff verification charter](../../../tied-bundle/docs/pre-handoff-verification-charter.md)

| When | Signal | TIED action | Proof artifact |
| --- | --- | --- | --- |
| Close-out / handoff | Reported vs observed mismatch in narrative | Patch `deployment_context_variances[]` with locators | `request-evidence-envelope.v1.json` |
| FDE-style session end | Tacit context only in chat | Commit `session-handoff.md` + patch `fde_sustainment` record | Working-folder path in locator |
| Cite deployment comparison | **DeFragment-reported** themes | Label + locator; do not claim gate pass | Comparison path + variance record |
| Before envelope patch | Uncertain project root | **`tied_config_get_base_path`** | Config receipt |
| Validate envelope | Outreach label without path | Accept advisory **warn** or add locator | `validateRequestEvidenceEnvelope` gaps |

**MCP tool:** `request_evidence_envelope_deployment_variance_patch` (metadata-only; no foreign verifier execution).