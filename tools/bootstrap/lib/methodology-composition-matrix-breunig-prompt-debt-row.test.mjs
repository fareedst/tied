/**
 * [REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3] Methodology composition matrix §2 row 22 contract.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const matrixPath = path.join(repoRoot, "docs", "comparisons", "methodology-composition-matrix.md");

function countSection2DataRows(text) {
  const section2Start = text.indexOf("## §2 — Layer C adjacent frameworks");
  assert.ok(section2Start >= 0, "missing §2 heading");
  const section3Start = text.indexOf("## §3 — Sponsor fill-in checklist");
  assert.ok(section3Start > section2Start, "missing §3 heading");
  const slice = text.slice(section2Start, section3Start);
  const matches = [...slice.matchAll(/^\| (\d+) \|/gm)];
  return matches.map((m) => Number(m[1], 10));
}

describe("methodology composition matrix breunig row [REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3]", () => {
  it("has exactly 22 §2 data rows including prompt debt row 22", () => {
    assert.ok(fs.existsSync(matrixPath), `missing matrix: ${matrixPath}`);
    const text = fs.readFileSync(matrixPath, "utf8");
    assert.match(text, /§2 \*\*22\*\* rows/);
    assert.match(text, /exactly \*\*22\*\* data rows/);
    const rowNumbers = countSection2DataRows(text);
    assert.deepEqual(rowNumbers, Array.from({ length: 22 }, (_, i) => i + 1));
    assert.ok(
      text.includes("Prompt debt (measured contract vs NL harness spec)"),
      "row 22 framework label missing",
    );
    assert.ok(
      text.includes("REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3"),
      "row 22 must reference REQ token",
    );
    assert.ok(
      text.includes("breunig-prompt-debt-compose.md"),
      "row 22 must reference compose guide",
    );
    assert.ok(
      text.includes("prompt-debt-client-eval-playbook.md"),
      "row 22 must reference client eval playbook",
    );
    const section2Start = text.indexOf("## §2 — Layer C adjacent frameworks");
    const section3Start = text.indexOf("## §3 — Sponsor fill-in checklist");
    const section2 = text.slice(section2Start, section3Start);
    const row22Line = section2.split("\n").find((line) => line.startsWith("| 22 |"));
    assert.ok(row22Line, "missing §2 row 22 table line");
    assert.match(row22Line, /Breunig-reported/i, "row 22 sponsor_notes must label Breunig-reported");
    assert.match(row22Line, /\b21\b|row 21/i, "row 22 sponsor_notes should pair Farley row 21");
  });
});