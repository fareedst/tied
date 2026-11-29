/**
 * [REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST] [IMPL-TIED_CLIENT_FEEDBACK_STORE_INGEST]
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { loadFeedback } from "./feedback.js";
import {
  ingestFeedbackToStore,
  resolveStoreTiedProjectPath,
  sanitizeClientSlug,
  type IngestToStoreParams,
} from "./feedback-upstream-store.js";
import type { FeedbackEntry } from "./feedback.js";

function layout(): { clientRoot: string; storeRoot: string; clientTied: string; storeTied: string } {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "cfsi-"));
  const clientRoot = path.join(base, "client-repo");
  const storeRoot = path.join(base, "store-repo");
  const clientTied = path.join(clientRoot, "tied-project");
  const storeTied = path.join(storeRoot, "tied-project");
  fs.mkdirSync(clientTied, { recursive: true });
  fs.mkdirSync(storeTied, { recursive: true });
  return { clientRoot, storeRoot, clientTied, storeTied };
}

function sampleEntry(overrides: Partial<FeedbackEntry> = {}): FeedbackEntry {
  return {
    id: "fb-client-001",
    type: "bug_report",
    title: "Witness lint stall",
    description: "Lint blocked the commit for several minutes with no actionable ref.",
    created_at: "2026-11-28T12:00:00.000Z",
    occurred_at: "2026-11-28T11:58:00.000Z",
    idempotency_key: "idem-cfsi-1",
    privacy_tier: "operator_local",
    ...overrides,
  };
}

function baseParams(
  clientTied: string,
  storeRoot: string,
  entry: FeedbackEntry,
  extra: Partial<IngestToStoreParams> = {},
): IngestToStoreParams {
  return {
    upstream_to_store: true,
    privacy_tier: "operator_local",
    client_tied_base_path: clientTied,
    entry,
    client_project: "demo-client",
    env: { ...process.env, TIED_STORE_ROOT: storeRoot },
    ...extra,
  };
}

describe("sanitizeClientSlug [IMPL-TIED_CLIENT_FEEDBACK_STORE_INGEST]", () => {
  it("rejects traversal segments", () => {
    const bad = sanitizeClientSlug("../escape");
    assert.equal(bad.ok, false);
  });
});

describe("ingestFeedbackToStore [REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST]", () => {
  it("U2 skipped_not_requested when flag false", () => {
    const { clientTied, storeRoot } = layout();
    try {
      const receipt = ingestFeedbackToStore(
        baseParams(clientTied, storeRoot, sampleEntry(), { upstream_to_store: false }),
      );
      assert.equal(receipt.disposition, "skipped_not_requested");
    } finally {
      fs.rmSync(path.dirname(clientTied), { recursive: true, force: true });
    }
  });

  it("U1 happy path writes inbox and store index row", () => {
    const { clientTied, storeRoot, storeTied } = layout();
    try {
      const receipt = ingestFeedbackToStore(baseParams(clientTied, storeRoot, sampleEntry()));
      assert.equal(receipt.disposition, "ingested");
      assert.ok(receipt.store_feedback_id);
      assert.ok(receipt.body_ref);
      const inboxAbs = path.join(storeTied, receipt.body_ref!);
      assert.ok(fs.existsSync(inboxAbs));
      const md = fs.readFileSync(inboxAbs, "utf8");
      assert.match(md, /Witness lint stall/);
      assert.match(md, /fb-client-001/);
      assert.match(md, /2026-11-28T12:00:00.000Z/);
      const storeData = loadFeedback(storeTied);
      const row = storeData.entries.find((e) => e.id === receipt.store_feedback_id);
      assert.ok(row);
      assert.equal(row?.context?.source_origin, "client_originated");
      assert.equal(row?.context?.source_feedback_id, "fb-client-001");
      assert.equal(row?.context?.body_ref, receipt.body_ref);
    } finally {
      fs.rmSync(path.dirname(clientTied), { recursive: true, force: true });
    }
  });

  it("U3 skipped_no_store when TIED_STORE_ROOT unset", () => {
    const { clientTied, storeRoot } = layout();
    try {
      const { TIED_STORE_ROOT: _drop, ...envWithoutStore } = {
        ...process.env,
        TIED_STORE_ROOT: storeRoot,
      };
      delete (envWithoutStore as Record<string, string | undefined>).TIED_STORE_ROOT;
      const receipt = ingestFeedbackToStore(
        baseParams(clientTied, storeRoot, sampleEntry(), { env: envWithoutStore }),
      );
      assert.equal(receipt.disposition, "skipped_no_store");
    } finally {
      fs.rmSync(path.dirname(clientTied), { recursive: true, force: true });
    }
  });

  it("U3 skipped_same_repo when store root equals client root", () => {
    const { clientTied, clientRoot } = layout();
    try {
      const receipt = ingestFeedbackToStore(
        baseParams(clientTied, clientRoot, sampleEntry()),
      );
      assert.equal(receipt.disposition, "skipped_same_repo");
    } finally {
      fs.rmSync(path.dirname(clientTied), { recursive: true, force: true });
    }
  });

  it("U4 skipped_privacy when tier not operator_local", () => {
    const { clientTied, storeRoot } = layout();
    try {
      const receipt = ingestFeedbackToStore(
        baseParams(clientTied, storeRoot, sampleEntry(), { privacy_tier: "shareable_hashed" }),
      );
      assert.equal(receipt.disposition, "skipped_privacy");
    } finally {
      fs.rmSync(path.dirname(clientTied), { recursive: true, force: true });
    }
  });

  it("U6 idempotent replay does not duplicate inbox", () => {
    const { clientTied, storeRoot, storeTied } = layout();
    try {
      const first = ingestFeedbackToStore(baseParams(clientTied, storeRoot, sampleEntry()));
      assert.equal(first.disposition, "ingested");
      const second = ingestFeedbackToStore(baseParams(clientTied, storeRoot, sampleEntry()));
      assert.equal(second.disposition, "idempotent_replay");
      assert.equal(second.store_feedback_id, first.store_feedback_id);
      const storeData = loadFeedback(storeTied);
      const matches = storeData.entries.filter((e) => e.idempotency_key === "idem-cfsi-1");
      assert.equal(matches.length, 1);
    } finally {
      fs.rmSync(path.dirname(clientTied), { recursive: true, force: true });
    }
  });

  it("U5 failed store leg returns failed disposition", () => {
    const { clientTied, storeRoot, storeTied } = layout();
    try {
      fs.writeFileSync(path.join(storeTied, "feedback.yaml"), "not-a-dir", "utf8");
      const blockFile = path.join(storeTied, "client-feedback");
      fs.writeFileSync(blockFile, "blocking", "utf8");
      const receipt = ingestFeedbackToStore(baseParams(clientTied, storeRoot, sampleEntry()));
      assert.equal(receipt.disposition, "failed");
      assert.ok(receipt.error);
    } finally {
      fs.rmSync(path.dirname(clientTied), { recursive: true, force: true });
    }
  });
});

describe("resolveStoreTiedProjectPath [ARCH-TIED_CLIENT_FEEDBACK_STORE_INGEST]", () => {
  it("resolves store tied-project under env root", () => {
    const { clientTied, storeRoot, storeTied } = layout();
    try {
      const resolved = resolveStoreTiedProjectPath(clientTied, {
        TIED_STORE_ROOT: storeRoot,
      });
      assert.equal(resolved.ok, true);
      if (resolved.ok) {
        assert.equal(resolved.storeTiedPath, storeTied);
      }
    } finally {
      fs.rmSync(path.dirname(clientTied), { recursive: true, force: true });
    }
  });
});