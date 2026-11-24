/**
 * [REQ-TIED_FARLEY_EXECUTABLE_SPEC_WAVE3] Methodology composition matrix §2 row 21 contract.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const matrixPath = path.join(repoRoot, "docs", "comparisons", "methodology-composition-matrix.md");

describe("methodology composition matrix farley row [REQ-TIED_FARLEY_EXECUTABLE_SPEC_WAVE3]", () => {
  it("§2 row 21 Farley executable spec identity (global §2 count owned by Breunig row test)", () => {
    assert.ok(fs.existsSync(matrixPath), `missing matrix: ${matrixPath}`);
    const text = fs.readFileSync(matrixPath, "utf8");
    assert.ok(
      text.includes("Executable specification (Farley / agent-era ATDD)"),
      "row 21 framework label missing",
    );
    assert.ok(
      text.includes("REQ-TIED_FARLEY_EXECUTABLE_SPEC_WAVE3"),
      "row 21 must reference REQ token",
    );
    assert.ok(
      text.includes("farley-executable-spec-compose.md"),
      "row 21 must reference compose guide",
    );
    const section2Start = text.indexOf("## §2 — Layer C adjacent frameworks");
    const section3Start = text.indexOf("## §3 — Sponsor fill-in checklist");
    const section2 = text.slice(section2Start, section3Start);
    const row21Line = section2.split("\n").find((line) => line.startsWith("| 21 |"));
    assert.ok(row21Line, "missing §2 row 21 table line");
    assert.match(row21Line, /Farley-reported/i, "row 21 sponsor_notes must label Farley-reported");
    assert.match(row21Line, /\b6\b|row 6/i, "row 21 sponsor_notes should pair ATDD row 6");
  });
});