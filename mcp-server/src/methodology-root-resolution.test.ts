/**
 * [REQ-TIED_MCP_INDEX_READ_INTROSPECTION] [IMPL-TIED_MCP_INDEX_READ_INTROSPECTION]
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, it } from "node:test";
import {
  deriveIndexReadMode,
  resolveMethodologyRootWithMetadata,
} from "./methodology-root-resolution.js";

describe("resolveMethodologyRootWithMetadata [REQ-TIED_MCP_INDEX_READ_INTROSPECTION]", () => {
  const savedEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...savedEnv };
  });

  it("U2: linked stub uses TIED_STORE_ROOT store corpus before legacy null", () => {
    const clientRoot = fs.mkdtempSync(path.join(os.tmpdir(), "iri-linked-"));
    const storeRoot = fs.mkdtempSync(path.join(os.tmpdir(), "iri-store-"));
    const tiedDir = path.join(clientRoot, "tied-project");
    const storeBundle = path.join(storeRoot, "tied-bundle");
    fs.mkdirSync(tiedDir, { recursive: true });
    fs.mkdirSync(path.join(tiedDir, ".linked-methodology-view"), { recursive: true });
    fs.mkdirSync(storeBundle, { recursive: true });
    fs.writeFileSync(path.join(storeBundle, "requirements.yaml"), "{}\n", "utf8");
    fs.writeFileSync(path.join(tiedDir, "requirements.yaml"), "{}\n", "utf8");
    try {
      const meta = resolveMethodologyRootWithMetadata({
        basePath: tiedDir,
        processEnv: {
          ...savedEnv,
          TIED_STORE_ROOT: storeRoot,
        },
      });
      assert.equal(meta.source, "store_root_env");
      assert.equal(meta.root, storeBundle);
      assert.equal(deriveIndexReadMode(meta), "merged");
    } finally {
      fs.rmSync(clientRoot, { recursive: true, force: true });
      fs.rmSync(storeRoot, { recursive: true, force: true });
    }
  });

  it("U4: linked stub without store env returns legacy_linked_degraded", () => {
    const clientRoot = fs.mkdtempSync(path.join(os.tmpdir(), "iri-linked-null-"));
    const tiedDir = path.join(clientRoot, "tied-project");
    fs.mkdirSync(tiedDir, { recursive: true });
    fs.mkdirSync(path.join(tiedDir, ".linked-methodology-view"), { recursive: true });
    fs.writeFileSync(path.join(tiedDir, "requirements.yaml"), "{}\n", "utf8");
    try {
      const env = { ...savedEnv };
      delete env.TIED_STORE_ROOT;
      delete env.TIED_MCP_TEST_REPO_ROOT;
      const meta = resolveMethodologyRootWithMetadata({
        basePath: tiedDir,
        processEnv: env,
      });
      assert.equal(meta.root, null);
      assert.equal(meta.source, "legacy_linked_degraded");
      assert.equal(deriveIndexReadMode(meta), "project_only");
    } finally {
      fs.rmSync(clientRoot, { recursive: true, force: true });
    }
  });

  it("M2: store sibling without env uses store_sibling", () => {
    const storeCheckout = fs.mkdtempSync(path.join(os.tmpdir(), "iri-store-sibling-"));
    const tiedDir = path.join(storeCheckout, "tied-project");
    const bundleDir = path.join(storeCheckout, "tied-bundle");
    fs.mkdirSync(tiedDir, { recursive: true });
    fs.mkdirSync(bundleDir, { recursive: true });
    fs.writeFileSync(path.join(bundleDir, "requirements.yaml"), "{}\n", "utf8");
    fs.writeFileSync(path.join(tiedDir, "requirements.yaml"), "{}\n", "utf8");
    try {
      const meta = resolveMethodologyRootWithMetadata({
        basePath: tiedDir,
        processEnv: {
          ...savedEnv,
          TIED_STORE_ROOT: undefined,
          TIED_MCP_TEST_REPO_ROOT: undefined,
          TIED_CLIENT_BUNDLE_PATH: undefined,
          TIED_METHODOLOGY_BUNDLE_PATH: undefined,
        },
      });
      assert.equal(meta.source, "store_sibling");
      assert.equal(meta.root, bundleDir);
    } finally {
      fs.rmSync(storeCheckout, { recursive: true, force: true });
    }
  });
});