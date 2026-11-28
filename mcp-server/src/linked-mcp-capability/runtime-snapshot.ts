/**
 * [REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION] [IMPL-TIED_LINKED_CLIENT_MCP_CONSUMPTION]
 * Boot-time adversarial-inquiry dist fingerprint for stale linked MCP detection.
 */

import {
  computeAdversarialInquiryDistFingerprintFromEnv,
  type DistFingerprintResult,
} from "./dist-fingerprint.js";
import { MODE_B_TEST_CLASSIFIERS } from "./mode-b-classifiers.js";

export type AdversarialInquiryBootSnapshot = {
  dist_fingerprint: string | null;
  dist_fingerprint_error: string | null;
  mode_b_test_classifiers: readonly string[];
  captured_at: string;
};

let bootSnapshot: AdversarialInquiryBootSnapshot | null = null;

export function captureAdversarialInquiryBootSnapshot(
  env: NodeJS.ProcessEnv = process.env,
): AdversarialInquiryBootSnapshot {
  const capturedAt = new Date().toISOString();
  const result: DistFingerprintResult = computeAdversarialInquiryDistFingerprintFromEnv(env);
  const snapshot: AdversarialInquiryBootSnapshot = {
    dist_fingerprint: result.ok ? result.fingerprint : null,
    dist_fingerprint_error: result.ok ? null : `${result.code}: ${result.message}`,
    mode_b_test_classifiers: [...MODE_B_TEST_CLASSIFIERS],
    captured_at: capturedAt,
  };
  bootSnapshot = snapshot;
  return snapshot;
}

export function getAdversarialInquiryBootSnapshot(): AdversarialInquiryBootSnapshot | null {
  return bootSnapshot;
}

export function resetAdversarialInquiryBootSnapshotForTests(): void {
  bootSnapshot = null;
}