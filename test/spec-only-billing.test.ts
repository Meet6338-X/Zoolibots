import { describe, expect, test } from "bun:test";
import { isSpecOnlyTier } from "../src/mcp/server.ts";

describe("spec-only billing", () => {
  test("tier-1-llm actions are debited", () => {
    expect(isSpecOnlyTier("tier-1-llm")).toBe(false);
  });

  test("tier-2-integrations actions are not debited", () => {
    expect(isSpecOnlyTier("tier-2-integrations")).toBe(true);
  });

  test("tier-3-platform actions are not debited", () => {
    expect(isSpecOnlyTier("tier-3-platform")).toBe(true);
  });
});
