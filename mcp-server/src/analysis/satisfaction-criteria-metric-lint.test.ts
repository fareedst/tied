/**
 * [REQ-WF_TRIAL_NL_PREDICTABILITY] [IMPL-WF_TRIAL_NL_PREDICTABILITY]
 */
import test from "node:test";
import assert from "node:assert/strict";
import {
  classifyCriterion,
  lintSatisfactionCriteriaInReqYaml,
} from "./satisfaction-criteria-metric-lint.js";

test("T-WF-NLP-LINT-01 classifyCriterion executable_metric when metric cites npm test", () => {
  assert.equal(classifyCriterion("library works", "npm test"), "executable_metric");
});

test("T-WF-NLP-LINT-01 flags testable criterion without metric", () => {
  const yaml = `
REQ-FIXTURE:
  satisfaction_criteria:
    - criterion: "CLI tests pass for all paths"
      id: SC-1
`;
  const findings = lintSatisfactionCriteriaInReqYaml(yaml, "REQ-FIXTURE.yaml");
  assert.equal(findings.length, 1);
  assert.equal(findings[0].code, "CRITERIA_MISSING_METRIC");
});

test("T-WF-NLP-LINT-01 prose-only criterion without testable pattern passes", () => {
  const yaml = `
REQ-FIXTURE:
  satisfaction_criteria:
    - criterion: "Document sponsor intent in PLAN"
      id: SC-1
`;
  const findings = lintSatisfactionCriteriaInReqYaml(yaml, "REQ-FIXTURE.yaml");
  assert.equal(findings.length, 0);
});