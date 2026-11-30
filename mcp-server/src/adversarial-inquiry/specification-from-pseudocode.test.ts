import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parseSpecificationFromPseudocode } from "./specification-from-pseudocode.js";

describe("PARSE_SPECIFICATION_FROM_PSEUDOCODE REQ-TIED_ADVERSARIAL_INQUIRY", () => {
  it("J1 binds // S-05 on a single behavior line", () => {
    const rows = parseSpecificationFromPseudocode("Reject invalid schema // S-05");
    assert.equal(rows.length, 1);
    assert.equal(rows[0]?.id, "S-05");
    assert.equal(rows[0]?.kind, "behavior");
    assert.match(rows[0]?.value ?? "", /Reject invalid schema/);
  });

  it("J2 emits only S-01 in tagged sidecar mode (untagged line omitted)", () => {
    const rows = parseSpecificationFromPseudocode("Setup context\n// S-01 verify parse");
    assert.deepEqual(
      rows.map((row) => row.id),
      ["S-01"],
    );
  });

  it("J3 expands comma-separated tags on one line", () => {
    const rows = parseSpecificationFromPseudocode("// S-14, S-16 shared behavior on one line");
    assert.deepEqual(
      rows.map((row) => row.id),
      ["S-14", "S-16"],
    );
    assert.equal(rows[0]?.value, rows[1]?.value);
  });

  it("J4 strips numbered list markers before tag extraction", () => {
    const rows = parseSpecificationFromPseudocode("1. First\n2. // S-02 second");
    assert.deepEqual(
      rows.map((row) => row.id),
      ["S-02"],
    );
  });

  it("J5 ignores blank lines", () => {
    const rows = parseSpecificationFromPseudocode("\n\n  \nOne line\n");
    assert.equal(rows.length, 1);
    assert.equal(rows[0]?.id, "statement-1");
  });

  it("J6 preserves statement-N-only shape when no S-nn tokens appear", () => {
    const rows = parseSpecificationFromPseudocode("First behavior\nSecond behavior");
    assert.deepEqual(
      rows.map((row) => row.id),
      ["statement-1", "statement-2"],
    );
  });

  it("J7 omits statement-N rows for untagged prose when sidecar has any S-nn", () => {
    const pseudo = [
      "Parse header",
      "Validate checksum",
      "Reject empty payload",
      "Normalize encoding",
      "Apply schema",
      "Return result",
      "// S-01 pointer anchor",
    ].join("\n");
    const rows = parseSpecificationFromPseudocode(pseudo);
    assert.deepEqual(
      rows.map((row) => row.id),
      ["S-01"],
    );
    assert.equal(
      rows.some((row) => /^statement-\d+$/u.test(row.id)),
      false,
    );
  });
});