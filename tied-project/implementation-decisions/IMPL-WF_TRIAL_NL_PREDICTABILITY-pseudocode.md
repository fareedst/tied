# [IMPL-WF_TRIAL_NL_PREDICTABILITY] [ARCH-WF_TRIAL_NL_PREDICTABILITY] [REQ-WF_TRIAL_NL_PREDICTABILITY]
# Implements advisory NL predictability: registry, resolver DIAGNOSTIC, readout contracts, criteria lint, pseudocode hook.

LOAD_REGISTRY:
  # [REQ-WF_TRIAL_NL_PREDICTABILITY] [ARCH-WF_TRIAL_NL_PREDICTABILITY] load wf-trial-canonical-product-req.v1.yaml
  PRE: store tied-project/config path exists
  DATA: entries map prompt_id -> canonical + aliases
  POST: byPrompt index ready
  EFFECTS: read-only parse

ADVISE_CANONICAL:
  # [REQ-WF_TRIAL_NL_PREDICTABILITY] [IMPL-WF_TRIAL_NL_PREDICTABILITY] after product REQ resolve
  INPUT: workspaceRoot, storeRoot, optional WF_TRIAL_PROMPT_ID
  DATA: productReq token, promptId
  PRE: productReq resolved
  POST: stderr DIAGNOSTIC on mismatch OR silent when ok
  FAILURE_MODES: WF_TRIAL_STRICT_PRODUCT_REQ=1 may exit 1
  TERMINATION: always advisory default exit 0

LINT_CRITERIA_METRICS:
  # [REQ-WF_TRIAL_NL_PREDICTABILITY] wave 2 via tied_project_lint include_criteria_metric_lint
  PRE: tied-project/requirements/*.yaml readable
  EFFECTS: warn findings CRITERIA_MISSING_METRIC
  POST: overall lint ok remains true (advisory)

READOUT_CONTRACTS:
  # [REQ-WF_TRIAL_NL_PREDICTABILITY] bootstrap trial-readout-*-contract.test.mjs
  PRE: readout corpus on disk
  POST: grandfather list honored

PSEUDOCODE_ADVISORY:
  # [REQ-WF_TRIAL_NL_PREDICTABILITY] [REQ-PSEUDOCODE_STATIC_ANALYSIS] WF_TRIAL_PSEUDOCODE_ADVISORY=1
  PRE: IMPL sidecar exists on disposable client
  POST: DIAGNOSTIC WF_TRIAL_PSEUDOCODE_VALIDATE logged
  TERMINATION: exit 0
