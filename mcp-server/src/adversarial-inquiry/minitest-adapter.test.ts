import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { classifyFidelity, normalizeFidelityEvidence } from "./core.js";
import { parseMinitestAssertions } from "./minitest-adapter.js";

describe("PARSE_MINITEST_ASSERTIONS REQ-TIED_ADVERSARIAL_INQUIRY", () => {
  it("normalizes the supported Ruby Minitest assertion subset with locations", () => {
    const result = parseMinitestAssertions({
      sourceRevision: "ruby-rev-1",
      source: [
        "require \"minitest/autorun\"",
        "class ValidatorTest < Minitest::Test",
        "  def test_values",
        "    assert value",
        "    assert_equal expected, value",
        "    assert_empty errors",
        "    assert_raises(ArgumentError) { validate(nil) }",
        "    refute invalid",
        "  end",
        "end",
      ].join("\n"),
    });

    assert.deepEqual(result.diagnostics, []);
    assert.deepEqual(result.observations.map((item) => item.kind), [
      "behavior",
      "behavior",
      "behavior",
      "failure",
      "behavior",
    ]);
    assert.equal(result.observations[1]?.value, "assert_equal expected, value");
    assert.equal(result.observations[3]?.value, "assert_raises(ArgumentError)");
    assert.equal(result.observations[0]?.source.line, 4);
    assert.equal(result.observations.every((item) => item.blockRevision === "ruby-rev-1"), true);
  });

  it("R1 honors trailing # S-02 on assertion line", () => {
    const result = parseMinitestAssertions({
      sourceRevision: "ruby-rev-1",
      source: [
        "def test_foo",
        "  assert_equal 1, x # S-02",
        "end",
      ].join("\n"),
    });
    assert.equal(result.observations[0]?.statementId, "S-02");
  });

  // REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH consumer MT-T1..MT-T4
  it("MT-T1 sets evidenceBinding statement_tag on tagged assert_equal", () => {
    const result = parseMinitestAssertions({
      sourceRevision: "ruby-rev-1",
      source: "assert_equal 1, x # S-02\n",
    });
    const tagged = result.observations.find((o) => o.statementId === "S-02");
    assert.ok(tagged);
    assert.equal(tagged!.evidenceBinding, "statement_tag");
  });

  it("MT-T2 leaves untagged assert_equal without evidenceBinding", () => {
    const result = parseMinitestAssertions({
      sourceRevision: "ruby-rev-1",
      source: "assert_equal expected, value\n",
    });
    assert.ok(result.observations[0]);
    assert.equal(result.observations[0]!.evidenceBinding, undefined);
  });

  it("MT-T3 uses spec order from S-nn id", () => {
    const result = parseMinitestAssertions({
      sourceRevision: "ruby-rev-1",
      source: [
        "assert value",
        "assert other # S-17",
      ].join("\n"),
    });
    const obs = result.observations.find((o) => o.statementId === "S-17");
    assert.ok(obs);
    assert.equal(obs!.order, 17);
  });

  it("MT-T4 avoids strict semantic_fidelity when tag-bound with value mismatch", () => {
    const parsed = parseMinitestAssertions({
      sourceRevision: "block-rev-1",
      blockRevision: "block-rev-1",
      source: "assert_equal 1, x # S-17\n",
    });
    const obs = parsed.observations.find((o) => o.statementId === "S-17");
    assert.ok(obs?.evidenceBinding === "statement_tag");
    const normalized = normalizeFidelityEvidence({
      blockRevision: "block-rev-1",
      specification: [
        {
          id: "S-17",
          kind: "behavior",
          value: "spec prose differs",
          order: 17,
          source: { location: "spec:1", line: 1, column: 1 },
        },
      ],
      testEvidence: [obs!],
      productionEvidence: [],
    });
    const strict = classifyFidelity(normalized, { evidenceLocusProfile: "test_only" }).findings.find(
      (f) =>
        f.kind === "reliability"
        && f.proofBoundary === "semantic_fidelity"
        && f.statementId === "S-17",
    );
    assert.equal(strict, undefined);
  });

  it("T-MINITEST-LOC-1 uses full testCaseId path without double .rb suffix", () => {
    const result = parseMinitestAssertions({
      sourceRevision: "ruby-rev-1",
      testCaseId: "tests/test-fetch-server.rb",
      source: "line one\n  assert value\n",
    });
    assert.equal(result.observations[0]?.source.location, "tests/test-fetch-server.rb:2");
    assert.doesNotMatch(
      result.observations[0]?.source.location ?? "",
      /\.rb\.rb:/u,
      "Mode B test_path must not produce doubled .rb extension",
    );
  });

  it("T-MINITEST-LOC-2 defaults location prefix to minitest.rb when testCaseId omitted", () => {
    const result = parseMinitestAssertions({
      sourceRevision: "ruby-rev-1",
      source: "assert value\n",
    });
    assert.equal(result.observations[0]?.source.location, "minitest.rb:1");
  });

  it("T-MINITEST-LOC-3 appends .rb once for short testCaseId without extension", () => {
    const result = parseMinitestAssertions({
      sourceRevision: "ruby-rev-1",
      testCaseId: "ValidatorTest",
      source: "assert value\n",
    });
    assert.equal(result.observations[0]?.source.location, "ValidatorTest.rb:1");
  });

  it("fails closed for unsupported assertion constructs", () => {
    const result = parseMinitestAssertions({
      sourceRevision: "ruby-rev-1",
      source: "assert_includes values, expected\nexpect(value).must_equal expected\n",
    });

    assert.equal(result.observations.length, 0);
    assert.deepEqual(result.diagnostics.map((item) => item.code), [
      "unsupported_adapter",
      "unsupported_adapter",
    ]);
  });
});
