import { expect, test } from "@jest/globals";
import { divide } from "../src/divide.js";

test("success", () => {
  expect(divide(6, 2)).toEqual(3);
});