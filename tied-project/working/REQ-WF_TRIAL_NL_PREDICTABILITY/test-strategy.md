# Test strategy — [REQ-WF_TRIAL_NL_PREDICTABILITY]

**depth_tier:** minimal · **gate_policy:** advisory · **Proof boundary:** store facilitator registry, resolver DIAGNOSTICs, bootstrap contracts (not disposable product tests).

## Satisfaction criteria map

| ID | Wave | Assert |
| --- | --- | --- |
| SC-WF-NLP-01 | 1 | Registry covers PROMPT-WF-01…12; resolver emits canonical mismatch DIAGNOSTIC when token ∉ canonical ∪ aliases |
| SC-WF-NLP-02 | 2 | `satisfaction-criteria-metric-lint` flags testable criteria missing `metric` (warn) |
| SC-WF-NLP-03 | 3 | Readout Product REQ row contract; built-section slots documented; WF-02/WF-07 refine adjunct in batch YAML |
| SC-WF-NLP-04 | 4 | `WF_TRIAL_PSEUDOCODE_ADVISORY=1` hook logs DIAGNOSTIC and exit 0 |

## RED-first matrix

| ID | File | Assert |
| --- | --- | --- |
| T-WF-NLP-REG-01 | `wf-trial-canonical-product-req.test.mjs` | Registry schema; 12 entries; forbidden prefix policy |
| T-WF-NLP-REG-02 | `workflow-trial-agentstream-sh.test.mjs` | Mismatch fixture → `WF_TRIAL_PRODUCT_REQ_CANONICAL_MISMATCH` |
| T-WF-NLP-RO-01 | `trial-readout-product-req-contract.test.mjs` | All PROMPT-WF readouts except grandfather parse failures list have **Product REQ** row |
| T-WF-NLP-RO-02 | `trial-readout-built-section-contract.test.mjs` | Reference documents built slots; optional check on post-registry readouts only |
| T-WF-NLP-LINT-01 | `satisfaction-criteria-metric-lint.test.ts` | Classify executable vs prose; fixture RED |
| T-WF-NLP-PSE-01 | `wf-trial-pseudocode-advisory.test.mjs` | Advisory hook with fixture workspace |

## Verification (close-out)

```bash
node --test tools/bootstrap/lib/wf-trial-canonical-product-req.test.mjs
node --test tools/bootstrap/lib/trial-readout-product-req-contract.test.mjs
node --test tools/bootstrap/lib/trial-readout-built-section-contract.test.mjs
node --test tools/bootstrap/lib/wf-trial-pseudocode-advisory.test.mjs
node --test tools/bootstrap/workflow-trial-agentstream-sh.test.mjs
npm test --prefix mcp-server -- --test-name-pattern satisfaction-criteria-metric
.tied/store.yaml tied-cli tied_validate_consistency
```