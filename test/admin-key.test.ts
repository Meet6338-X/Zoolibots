import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { app } from "../src/app.ts";
import { usableAdminKey } from "../src/credits/auth.ts";

const originalAdminKey = process.env.ADMIN_KEY;

beforeEach(() => {
  delete process.env.ADMIN_KEY;
});

afterEach(() => {
  if (originalAdminKey === undefined) delete process.env.ADMIN_KEY;
  else process.env.ADMIN_KEY = originalAdminKey;
});

describe("usableAdminKey", () => {
  test("refuses an unset, empty, or whitespace-only key", () => {
    expect(usableAdminKey(undefined)).toBeNull();
    expect(usableAdminKey("")).toBeNull();
    expect(usableAdminKey("   ")).toBeNull();
  });

  test("refuses the placeholder change-me, with or without surrounding spaces", () => {
    expect(usableAdminKey("change-me")).toBeNull();
    expect(usableAdminKey(" change-me ")).toBeNull();
  });

  test("accepts a real key and trims it", () => {
    expect(usableAdminKey("  s3cret-admin-key  ")).toBe("s3cret-admin-key");
  });
});

describe("admin routes with an unusable ADMIN_KEY", () => {
  test("an empty ADMIN_KEY returns 503 admin_key_not_configured", async () => {
    process.env.ADMIN_KEY = "";
    const response = await app.request("/v1/admin/users", {
      method: "POST",
      headers: { "X-Admin-Key": "" },
    });
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ error: "admin_key_not_configured" });
  });

  test("the placeholder ADMIN_KEY returns 503 even when the placeholder is sent", async () => {
    process.env.ADMIN_KEY = "change-me";
    const response = await app.request("/v1/admin/users", {
      method: "POST",
      headers: { "X-Admin-Key": "change-me" },
    });
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ error: "admin_key_not_configured" });
  });
});
