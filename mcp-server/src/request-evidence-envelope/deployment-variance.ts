/**
 * [IMPL-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3]
 * [ARCH-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3]
 * [REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3]
 * Advisory deployment_context_variances[] gap collector (metadata-only).
 */

import type { DeploymentContextVarianceRecord, EnvelopeGap } from "./types.js";

export const DEPLOYMENT_VARIANCE_GAP_MISSING_OBSERVED_LOCATOR =
  "deployment_variance_missing_observed_locator";
export const DEPLOYMENT_VARIANCE_GAP_DRIFT_WITHOUT_LOCATOR =
  "deployment_variance_drift_without_locator";
export const DEPLOYMENT_VARIANCE_GAP_MISSING_PROOF_BOUNDARY =
  "deployment_variance_missing_proof_boundary";

const OUTREACH_LABEL_PATTERN = /(?:DeFragment|HolisticMeta|RGEM|Vendor)-reported/i;

export function isOutreachVarianceLabel(label: string): boolean {
  return OUTREACH_LABEL_PATTERN.test(label.trim());
}

function hasObservedLocator(record: DeploymentContextVarianceRecord): boolean {
  const locator = record.observed_locator;
  if (!locator) return false;
  const pathValue = locator.path?.trim() ?? "";
  const uriValue = locator.uri?.trim() ?? "";
  return pathValue.length > 0 || uriValue.length > 0;
}

export function collectDeploymentVarianceAdvisoryGaps(
  records: DeploymentContextVarianceRecord[] | undefined,
): EnvelopeGap[] {
  if (!records?.length) return [];
  const gaps: EnvelopeGap[] = [];
  for (const record of records) {
    const label = record.reported_claim_label?.trim() ?? "";
    const outreach = isOutreachVarianceLabel(label);
    const located = hasObservedLocator(record);
    const status = record.variance_status;
    const boundary = record.proof_boundary?.trim() ?? "";

    if (outreach && !located) {
      gaps.push({
        code: DEPLOYMENT_VARIANCE_GAP_MISSING_OBSERVED_LOCATOR,
        artifact_kind: null,
        phase: null,
        detail: `record_id=${record.record_id} reported_claim_label=${label || "(empty)"}`,
        severity: "warn",
        source: "validate",
      });
    }
    if ((status === "drift" || status === "unresolved") && !located) {
      gaps.push({
        code: DEPLOYMENT_VARIANCE_GAP_DRIFT_WITHOUT_LOCATOR,
        artifact_kind: null,
        phase: null,
        detail: `record_id=${record.record_id} variance_status=${status}`,
        severity: "warn",
        source: "validate",
      });
    }
    if (outreach && boundary.length === 0) {
      gaps.push({
        code: DEPLOYMENT_VARIANCE_GAP_MISSING_PROOF_BOUNDARY,
        artifact_kind: null,
        phase: null,
        detail: `record_id=${record.record_id} outreach label without proof_boundary`,
        severity: "warn",
        source: "validate",
      });
    }
  }
  return gaps;
}