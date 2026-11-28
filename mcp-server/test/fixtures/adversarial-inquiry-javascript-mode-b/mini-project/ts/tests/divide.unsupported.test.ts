import { expect, it } from "vitest";
import { divide } from "../src/divide.js";

it("snapshot", () => {
  expect(divide(6, 2)).toMatchSnapshot();
});