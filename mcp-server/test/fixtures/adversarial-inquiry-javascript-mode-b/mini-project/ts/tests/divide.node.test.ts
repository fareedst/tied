import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { divide } from "../src/divide.js";

describe("divide", () => {
  it("success", () => {
    assert.equal(divide(6, 2), 3);
    assert.throws(() => divide(1, 0));
  });
});