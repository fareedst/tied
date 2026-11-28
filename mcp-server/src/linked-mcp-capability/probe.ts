/**
 * [REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION] [IMPL-TIED_LINKED_CLIENT_MCP_CONSUMPTION]
 * Compare boot-time server_info adversarial-inquiry extension with on-disk store dist.
 */

import { buildServerInfoSnapshot } from "../server-info/build.js";
import { getServerInfoRuntimeContext } from "../server-info/runtime-context.js";
import {
  computeAdversarialInquiryDistFingerprintFromEnv,
  resolveStoreRootFromEnv,
} from "./dist-fingerprint.js";
import { getAdversarialInquiryBootSnapshot } from "./runtime-snapshot.js";

export type LinkedMcpCapabilityProbeResult = {
  ok: boolean;
  stale: boolean;
  diagnostics: string[];
  store_root: string | null;
  boot: {
    dist_fingerprint: string | null;
    captured_at: string | null;
    mode_b_test_classifiers: string[];
  };
  disk: {
    dist_fingerprint: string | null;
    error: string | null;
  };
  server_info: {
    dist_fingerprint: string | null;
    tool_revision: string | null;
    mode_b_test_classifiers: string[];
  };
};

function extensionRecord(snapshot: Awaited<ReturnType<typeof buildServerInfoSnapshot>>) {
  const raw = snapshot.extensions["tied.adversarial-inquiry"];
  if (!raw || typeof raw !== "object") {
    return {
      dist_fingerprint: null,
      tool_revision: null,
      mode_b_test_classifiers: [] as string[],
    };
  }
  const record = raw as Record<string, unknown>;
  const classifiers = Array.isArray(record.mode_b_test_classifiers)
    ? record.mode_b_test_classifiers.filter((item): item is string => typeof item === "string")
    : [];
  return {
    dist_fingerprint: typeof record.dist_fingerprint === "string" ? record.dist_fingerprint : null,
    tool_revision: typeof record.tool_revision === "string" ? record.tool_revision : null,
    mode_b_test_classifiers: classifiers,
  };
}

// [REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION] How: live server_info + disk fingerprint vs boot snapshot; stale when disk or classifiers drift.
export async function runLinkedMcpCapabilityProbe(
  env: NodeJS.ProcessEnv = process.env,
): Promise<LinkedMcpCapabilityProbeResult> {
  const boot = getAdversarialInquiryBootSnapshot();
  const disk = computeAdversarialInquiryDistFingerprintFromEnv(env);
  const serverSnapshot = await buildServerInfoSnapshot({
    ...getServerInfoRuntimeContext(),
    processEnv: env,
  });
  const serverInfo = extensionRecord(serverSnapshot);
  const diagnostics: string[] = [];

  if (!serverInfo.mode_b_test_classifiers.includes("csharp")) {
    diagnostics.push("STALE_LINKED_MCP:missing_classifier:csharp");
  }
  if (!boot) {
    diagnostics.push("STALE_LINKED_MCP:boot_snapshot_missing");
  } else if (disk.ok && boot.dist_fingerprint !== disk.fingerprint) {
    diagnostics.push("STALE_LINKED_MCP:dist_fingerprint_boot_vs_disk");
  }

  return {
    ok: disk.ok || Boolean(boot?.dist_fingerprint),
    stale: diagnostics.length > 0,
    diagnostics,
    store_root: resolveStoreRootFromEnv(env),
    boot: {
      dist_fingerprint: boot?.dist_fingerprint ?? null,
      captured_at: boot?.captured_at ?? null,
      mode_b_test_classifiers: [...(boot?.mode_b_test_classifiers ?? [])],
    },
    disk: {
      dist_fingerprint: disk.ok ? disk.fingerprint : null,
      error: disk.ok ? null : `${disk.code}: ${disk.message}`,
    },
    server_info: serverInfo,
  };
}