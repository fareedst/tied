import { expect, it } from "vitest";
import { divide } from "../src/divide.js";

it("success", () => {
  expect(divide(6, 2)).toBe(3);
  expect(() => divide(1, 0)).toThrow();
});