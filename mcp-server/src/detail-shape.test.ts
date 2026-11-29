/**
 * [REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY] Phase 0 / R1 detail-shape unit tests.
 */

import { describe, it } from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  detectDoubleWrapInYamlText,
  isDetailDoubleWrapped,
  peelDetailRecord,
  scanDoubleWrappedDetailFiles,
} from "./detail-shape.js";
import { loadDetail, updateDetail } from "./detail-loader.js";
import { validateConsistency } from "./consistency-validator.js";
import { clearBasePathCache, insertRecord } from "./yaml-loader.js";
import {
  bindWritableProjectCorpus,
  restoreClientPathEnv,
  snapshotClientPathEnv,
} from "./test-helpers/client-path-env.js";

const fixtureRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../test/fixtures/detail-shape");

describe("detail-shape detect and peel [R1]", () => {
  it("detects double-wrap fixture and not single-wrap control", () => {
    const doubleRaw = fs.readFileSync(path.join(fixtureRoot, "REQ-TEST-DOUBLE.yaml"), "utf8");
    const singleRaw = fs.readFileSync(path.join(fixtureRoot, "REQ-TEST-SINGLE.yaml"), "utf8");
    assert.equal(detectDoubleWrapInYamlText(doubleRaw, "REQ-TEST-DOUBLE"), true);
    assert.equal(detectDoubleWrapInYamlText(singleRaw, "REQ-TEST-SINGLE"), false);
  });

  it("peels nested token body", () => {
    const record: Record<string, unknown> = {
      "REQ-PEEL": { name: "inner", cross_references: [] as string[] },
    };
    assert.equal(isDetailDoubleWrapped(record, "REQ-PEEL"), true);
    const peeled = peelDetailRecord(record, "REQ-PEEL");
    assert.equal(peeled.name, "inner");
    assert.equal("REQ-PEEL" in peeled, false);
  });
});

describe("detail loader fail-closed on mutate [R0.1]", () => {
  it("updateDetail refuses double-wrapped file without rewriting disk", () => {
    const saved = snapshotClientPathEnv();
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tied-shape-"));
    try {
      bindWritableProjectCorpus(dir);
      clearBasePathCache();
      const token = "REQ-TEST-DOUBLE";
      const rel = `requirements/${token}.yaml`;
      fs.mkdirSync(path.join(dir, "requirements"), { recursive: true });
      fs.copyFileSync(path.join(fixtureRoot, "REQ-TEST-DOUBLE.yaml"), path.join(dir, rel));
      insertRecord("requirements", token, {
        name: "Double-wrap fixture",
        status: "Draft",
        detail_file: rel,
      });
      clearBasePathCache();
      const before = fs.readFileSync(path.join(dir, rel), "utf8");
      const upd = updateDetail(token, { name: "mutated" });
      assert.equal(upd.ok, false);
      if (!upd.ok) assert.match(upd.error, /DETAIL_DOUBLE_WRAP/);
      const after = fs.readFileSync(path.join(dir, rel), "utf8");
      assert.equal(after, before);
    } finally {
      restoreClientPathEnv(saved);
      clearBasePathCache();
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it("loadDetail peels for read without error", () => {
    const saved = snapshotClientPathEnv();
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tied-shape-read-"));
    try {
      bindWritableProjectCorpus(dir);
      clearBasePathCache();
      const token = "REQ-TEST-DOUBLE";
      const rel = `requirements/${token}.yaml`;
      fs.mkdirSync(path.join(dir, "requirements"), { recursive: true });
      fs.copyFileSync(path.join(fixtureRoot, "REQ-TEST-DOUBLE.yaml"), path.join(dir, rel));
      insertRecord("requirements", token, {
        name: "Double-wrap fixture",
        status: "Draft",
        detail_file: rel,
      });
      clearBasePathCache();
      const loaded = loadDetail(token);
      assert.ok(loaded);
      assert.equal(loaded!.name, "Double-wrap fixture");
      assert.equal("REQ-TEST-DOUBLE" in (loaded as Record<string, unknown>), false);
    } finally {
      restoreClientPathEnv(saved);
      clearBasePathCache();
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe("consistency shape_issues [R0.2]", () => {
  it("reports double_wrapped_token on fixture tree", () => {
    const saved = snapshotClientPathEnv();
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tied-shape-val-"));
    try {
      bindWritableProjectCorpus(dir);
      clearBasePathCache();
      const token = "REQ-TEST-DOUBLE";
      const rel = `requirements/${token}.yaml`;
      fs.mkdirSync(path.join(dir, "requirements"), { recursive: true });
      fs.copyFileSync(path.join(fixtureRoot, "REQ-TEST-DOUBLE.yaml"), path.join(dir, rel));
      insertRecord("requirements", token, {
        name: "Double-wrap fixture",
        status: "Draft",
        detail_file: rel,
      });
      clearBasePathCache();
      const report = validateConsistency({ include_detail_files: true, require_detail_record: false });
      assert.ok(report.shape_issues.some((s) => s.token === token && s.kind === "double_wrapped_token"));
      assert.equal(report.ok, false);
    } finally {
      restoreClientPathEnv(saved);
      clearBasePathCache();
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe("store scan sample [R0.3]", () => {
  it("store tied-project corpus has no remaining double-wrap (post b-shape-4)", () => {
    const storeRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
    const base = path.join(storeRoot, "tied-project");
    if (!fs.existsSync(base)) return;
    const hits = scanDoubleWrappedDetailFiles(base);
    assert.equal(hits.length, 0, `unexpected double-wrap: ${hits.slice(0, 5).map((h) => h.token).join(", ")}`);
    const golden = path.join(base, "architecture-decisions/ARCH-TIED_AGENT_LOADER_REFRESH.yaml");
    if (fs.existsSync(golden)) {
      const raw = fs.readFileSync(golden, "utf8");
      assert.equal(detectDoubleWrapInYamlText(raw, "ARCH-TIED_AGENT_LOADER_REFRESH"), false);
    }
  });
});