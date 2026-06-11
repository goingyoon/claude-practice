import { describe, it, expect } from "vitest";
import { greet } from "../src/index.js";

describe("greet", () => {
  it("returns a greeting string", () => {
    expect(greet("Claude")).toBe("Hello, Claude!");
  });
});
