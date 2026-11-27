# Build-plan verification — REQ-WF_TRIAL_NL_PREDICTABILITY

**Date:** 2026-11-27  
**gate_policy:** advisory  

```bash
node --test tools/bootstrap/lib/wf-trial-canonical-product-req.test.mjs
node --test tools/bootstrap/lib/trial-readout-product-req-contract.test.mjs
node --test tools/bootstrap/lib/trial-readout-built-section-contract.test.mjs
node --test tools/bootstrap/lib/wf-trial-pseudocode-advisory.test.mjs
# spot: wf_trial_advise_product_req_canonical in workflow-trial-agentstream-sh.test.mjs
npx tsx --test mcp-server/src/analysis/satisfaction-criteria-metric-lint.test.ts
tied_validate_consistency → ok
```