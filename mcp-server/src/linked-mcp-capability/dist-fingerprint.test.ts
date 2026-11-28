import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import {
  computeAdversarialInquiryDistFingerprint,
  computeAdversarialInquiryDistFingerprintFromEnv,
} from "./dist-fingerprint.js";

describe("adversarial-inquiry dist fingerprint [REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION]", () => {
  it("H1 produces deterministic SHA-256 for a fixture tree", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "tied-dist-fp-"));
    const distDir = path.join(root, "mcp-server", "dist", "adversarial-inquiry");
    fs.mkdirSync(distDir, { recursive: true });
    fs.writeFileSync(path.join(distDir, "b.js"), "second");
    fs.writeFileSync(path.join(distDir, "a.js"), "first");
    const first = computeAdversarialInquiryDistFingerprint(root);
    const second = computeAdversarialInquiryDistFingerprint(root);
    assert.equal(first.ok, true);
    assert.equal(second.ok, true);
  if (first.ok && second.ok) {
    assert.equal(first.fingerprint, second.fingerprint);
    assert.equal(first.fileCount, 2);
  }
  });

  it("H2 ignores file list order when hashing", () => {
    const rootA = fs.mkdtempSync(path.join(os.tmpdir(), "tied-dist-fp-a-"));
    const rootB = fs.mkdtempSync(path.join(os.tmpdir(), "tied-dist-fp-b-"));
    const writePair = (root: string, order: ["a.js", "b.js"] | ["b.js", "a.js"]) => {
      const distDir = path.join(root, "mcp-server", "dist", "adversarial-inquiry");
      fs.mkdirSync(distDir, { recursive: true });
      for (const name of order) {
        fs.writeFileSync(path.join(distDir, name), name === "a.js" ? "alpha" : "beta");
      }
    };
    writePair(rootA, ["a.js", "b.js"]);
    writePair(rootB, ["b.js", "a.js"]);
    const fpA = computeAdversarialInquiryDistFingerprint(rootA);
    const fpB = computeAdversarialInquiryDistFingerprint(rootB);
    assert.equal(fpA.ok, true);
    assert.equal(fpB.ok, true);
    if (fpA.ok && fpB.ok) {
      assert.equal(fpA.fingerprint, fpB.fingerprint);
    }
  });

  it("H3 returns DIST_INCOMPLETE when store root has no adversarial-inquiry dist", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "tied-dist-fp-missing-"));
    const result = computeAdversarialInquiryDistFingerprintFromEnv({
      TIED_STORE_ROOT: root,
    } as NodeJS.ProcessEnv);
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.code, "DIST_INCOMPLETE");
    }
  });

  it("H4 returns DIST_INCOMPLETE when adversarial-inquiry dist is empty", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "tied-dist-fp-empty-"));
    const distDir = path.join(root, "mcp-server", "dist", "adversarial-inquiry");
    fs.mkdirSync(distDir, { recursive: true });
    const result = computeAdversarialInquiryDistFingerprint(root);
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.code, "DIST_INCOMPLETE");
    }
  });
});