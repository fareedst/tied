/**
 * [REQ-WF_TRIAL_NL_PREDICTABILITY] [IMPL-WF_TRIAL_NL_PREDICTABILITY]
 */
import assert from "node:assert/strict";
import path from "node:path";
import { describe, it } from "node:test";
import { TIED_REPO_ROOT } from "./constants.mjs";
import {
  checkProductReqAgainstRegistry,
  loadCanonicalRegistry,
  resolveRegistryPath,
} from "./wf-trial-canonical-product-req.mjs";

const REGISTRY = resolveRegistryPath(TIED_REPO_ROOT);

describe("wf-trial canonical product REQ registry [REQ-WF_TRIAL_NL_PREDICTABILITY]", () => {
  const registry = loadCanonicalRegistry(REGISTRY);

  it("T-WF-NLP-REG-01 loads twelve prompt entries", () => {
    assert.equal(registry.entries.length, 12);
    const wf01 = registry.byPrompt.get("PROMPT-WF-01");
    assert.equal(wf01.canonical_product_req, "REQ-SEMVER_SATISFIES");
    assert.ok(wf01.allowed_aliases.includes("REQ-SEMVER_COMPARATOR"));
  });

  it("T-WF-NLP-REG-01 canonical token passes", () => {
    const r = checkProductReqAgainstRegistry({
      registry,
      promptId: "PROMPT-WF-09",
      productReq: "REQ-ORDERED_CONCURRENT_MAP",
    });
    assert.equal(r.ok, true);
  });

  it("T-WF-NLP-REG-01 alias passes", () => {
    const r = checkProductReqAgainstRegistry({
      registry,
      promptId: "PROMPT-WF-09",
      productReq: "REQ-CONCURRENT_ORDERED_MAP",
    });
    assert.equal(r.ok, true);
    assert.equal(r.alias, true);
  });

  it("T-WF-NLP-REG-01 mismatch fails advisory", () => {
    const r = checkProductReqAgainstRegistry({
      registry,
      promptId: "PROMPT-WF-01",
      productReq: "REQ-TOTALLY_WRONG",
    });
    assert.equal(r.ok, false);
    assert.equal(r.canonical, "REQ-SEMVER_SATISFIES");
  });

  it("T-WF-NLP-REG-01 harness prefix on product fails", () => {
    const r = checkProductReqAgainstRegistry({
      registry,
      promptId: "PROMPT-WF-06",
      productReq: "REQ-WF_TRIAL_FOO",
    });
    assert.equal(r.ok, false);
    assert.equal(r.reason, "harness_prefix_on_product");
  });
});