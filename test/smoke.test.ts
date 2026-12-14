import { describe, expect, test } from "bun:test";
import { app } from "../src/app.ts";
import { listSkills } from "../src/cli/registry.ts";
import { listActions } from "../src/actions/registry.ts";

describe("catalog registry", () => {
  test("ships 66 skills", () => {
    expect(listSkills()).toHaveLength(66);
  });

  test("ships 22 actions across 3 tiers", () => {
    const actions = listActions();
    expect(actions).toHaveLength(22);
    expect(new Set(actions.map((action) => action.tier)).size).toBe(3);
  });

  test("every action has a positive credit cost and a spec body", () => {
    for (const action of listActions()) {
      expect(action.credits).toBeGreaterThan(0);
      expect(action.body.length).toBeGreaterThan(100);
    }
  });
});

describe("HTTP surface", () => {
  test("health reports version and catalog size", async () => {
    const response = await app.request("/health");
    expect(response.status).toBe(200);
    const body = (await response.json()) as {
      status: string;
      version: string;
      skills: number;
      actions: number;
    };
    expect(body.status).toBe("ok");
    expect(body.version).toBe("4.1.0");
    expect(body.skills).toBe(66);
    expect(body.actions).toBe(22);
  });

  test("catalog is public and complete", async () => {
    const response = await app.request("/v1/catalog");
    expect(response.status).toBe(200);
    const body = (await response.json()) as {
      counts: { skills: number; actions: number; domains: number; tiers: number };
    };
    expect(body.counts.skills).toBe(66);
    expect(body.counts.actions).toBe(22);
    expect(body.counts.domains).toBe(13);
    expect(body.counts.tiers).toBe(3);
  });

  test("credit routes reject requests without a bearer key", async () => {
    const response = await app.request("/v1/credits/balance");
    expect(response.status).toBe(401);
  });

  test("admin routes reject requests without the admin key", async () => {
    const response = await app.request("/v1/admin/users", { method: "POST" });
    expect([401, 503]).toContain(response.status);
  });
});
