/**
 * [REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY] R4 composition: tied_detail_shape_repair dry-run/apply.
 */

import { describe, it } from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runDetailShapeRepair } from "./detail-shape-repair.js";
import { detectDoubleWrapInYamlText } from "./detail-shape.js";

const fixtureRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../test/fixtures/detail-shape");

describe("runDetailShapeRepair", () => {
  it("dry-run then apply flattens double-wrap fixture", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tied-repair-"));
    try {
      const token = "REQ-TEST-DOUBLE";
      fs.mkdirSync(path.join(dir, "requirements"), { recursive: true });
      fs.copyFileSync(
        path.join(fixtureRoot, "REQ-TEST-DOUBLE.yaml"),
        path.join(dir, "requirements", `${token}.yaml`),
      );
      const dry = runDetailShapeRepair({ base_path: dir, dry_run: true });
      assert.equal(dry.scanned, 1);
      assert.equal(dry.items[0]?.action, "would_repair");

      const applied = runDetailShapeRepair({ base_path: dir, dry_run: false });
      assert.equal(applied.items[0]?.action, "repaired");
      const raw = fs.readFileSync(path.join(dir, "requirements", `${token}.yaml`), "utf8");
      assert.equal(detectDoubleWrapInYamlText(raw, token), false);

      const secondScan = runDetailShapeRepair({ base_path: dir, dry_run: true });
      assert.equal(secondScan.scanned, 0);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});