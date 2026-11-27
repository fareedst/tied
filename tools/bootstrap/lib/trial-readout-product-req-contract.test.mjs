/**
 * [REQ-WF_TRIAL_NL_PREDICTABILITY] [IMPL-WF_TRIAL_NL_PREDICTABILITY]
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { TIED_REPO_ROOT } from "./constants.mjs";

const READOUTS = path.join(TIED_REPO_ROOT, "docs/agent-harness-evaluation/readouts");
const GRANDFATHER_JSON = path.join(
  TIED_REPO_ROOT,
  "tied-project/non-tied-plans/wf-trial-nl-nondeterminism-product-lexicon/evidence/extract-parse-failures.json",
);
const WF_REF = path.join(TIED_REPO_ROOT, "tools/bundled-record-wf-trial-skill/reference.md");
const PRODUCT_REQ = /\|\s*\*\*Product REQ\*\*\s*\|\s*`?(REQ-[A-Z0-9_]+)`?\s*\|/;

describe("trial readout product REQ contract [REQ-WF_TRIAL_NL_PREDICTABILITY]", () => {
  it("T-WF-NLP-RO-REF reference mandates Product REQ metadata row", () => {
    const body = fs.readFileSync(WF_REF, "utf8");
    assert.match(body, /\*\*Product REQ\*\*/);
  });

  it("T-WF-NLP-RO-01 PROMPT-WF readouts include Product REQ (grandfather known gaps)", () => {
    const grandfather = new Set(
      JSON.parse(fs.readFileSync(GRANDFATHER_JSON, "utf8")).map((r) =>
        path.basename(r.path),
      ),
    );
    const files = fs
      .readdirSync(READOUTS)
      .filter((f) => f.startsWith("trial-readout-PROMPT-WF-") && f.endsWith(".md"))
      .sort();

    assert.ok(files.length >= 80);

    const failures = [];
    for (const file of files) {
      if (grandfather.has(file)) continue;
      const body = fs.readFileSync(path.join(READOUTS, file), "utf8");
      if (!PRODUCT_REQ.test(body)) {
        failures.push(file);
      }
    }
    if (failures.length) {
      assert.fail(`${failures.length} readout(s) missing Product REQ row:\n${failures.slice(0, 8).join("\n")}`);
    }
  });
});