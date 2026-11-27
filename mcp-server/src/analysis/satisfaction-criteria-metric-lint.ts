/**
 * [REQ-WF_TRIAL_NL_PREDICTABILITY] [IMPL-WF_TRIAL_NL_PREDICTABILITY]
 * Advisory: flag testable satisfaction criteria missing executable metric anchors.
 */

import fs from "node:fs";
import path from "node:path";

const EXEC_METRIC = /node\s+--test|npm\s+test|npm\s+run|swift\s+test|cargo\s+test|pytest|vitest|CLI|library shall/i;
const TESTABLE_CRITERION =
  /tests pass|npm test|node --test|CLI|library shall|shall pass|exit code|green tests/i;

export type CriteriaMetricFinding = {
  severity: "warn";
  code: "CRITERIA_MISSING_METRIC";
  req_file: string;
  criterion: string;
  classification: "executable_metric" | "prose_only" | "token_dense";
};

export function classifyCriterion(criterion: string, metric: string | null): CriteriaMetricFinding["classification"] {
  const combined = `${criterion} ${metric ?? ""}`;
  if (metric && EXEC_METRIC.test(metric)) {
    return "executable_metric";
  }
  if (TESTABLE_CRITERION.test(criterion) && !metric) {
    return "prose_only";
  }
  return "prose_only";
}

export function lintSatisfactionCriteriaInReqYaml(text: string, reqFile: string): CriteriaMetricFinding[] {
  const lines = text.split("\n");
  const findings: CriteriaMetricFinding[] = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^\s*-\s+criterion:\s*(.+)$/);
    if (!m) continue;
    const criterion = m[1].trim().replace(/^["']|["']$/g, "");
    let metric: string | null = null;
    for (let j = i + 1; j < Math.min(i + 8, lines.length); j++) {
      if (/^\s*-\s+criterion:/.test(lines[j])) break;
      const mm = lines[j].match(/^\s+metric:\s*(.+)$/);
      if (mm) {
        metric = mm[1].trim().replace(/^["']|["']$/g, "");
        break;
      }
    }
    const classification = classifyCriterion(criterion, metric);
    if (TESTABLE_CRITERION.test(criterion) && !metric) {
      findings.push({
        severity: "warn",
        code: "CRITERIA_MISSING_METRIC",
        req_file: reqFile,
        criterion,
        classification,
      });
    }
  }
  return findings;
}

export function lintSatisfactionCriteriaUnderDir(
  requirementsDir: string,
  options?: { excludeHarness?: boolean },
): CriteriaMetricFinding[] {
  if (!fs.existsSync(requirementsDir)) return [];
  const excludeHarness = options?.excludeHarness ?? true;
  const findings: CriteriaMetricFinding[] = [];
  for (const name of fs.readdirSync(requirementsDir).sort()) {
    if (!name.startsWith("REQ-") || !name.endsWith(".yaml")) continue;
    if (excludeHarness && name.startsWith("REQ-WF_TRIAL_")) continue;
    const full = path.join(requirementsDir, name);
    const text = fs.readFileSync(full, "utf8");
    findings.push(...lintSatisfactionCriteriaInReqYaml(text, name));
  }
  return findings;
}