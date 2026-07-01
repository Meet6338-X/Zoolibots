import { Hono } from "hono";
import { resolveApiKey, createUser, issueApiKey } from "../credits/auth.ts";
import { balance, grant, purchase, recentUsage, ledgerHistory } from "../credits/ledger.ts";
import { setPrice, listPrices, costOf, resolveRef } from "../credits/pricing.ts";
import { listActions } from "../actions/registry.ts";
import { listSkills } from "../cli/registry.ts";

export const api = new Hono();

const ADMIN_KEY = process.env.ADMIN_KEY ?? "dev-admin";

function adminGuard(c: { req: { header: (k: string) => string | undefined } }) {
  return c.req.header("x-admin-key") === ADMIN_KEY;
}

async function userFromRequest(c: { req: { header: (k: string) => string | undefined } }) {
  const auth = c.req.header("authorization") ?? "";
  const key = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!key) return null;
  return resolveApiKey(key);
}

api.get("/health", (c) => c.json({ ok: true, service: "zoolibots" }));

// ---- public catalog (no auth) ----
api.get("/v1/catalog", (c) => {
  return c.json({
    skills: listSkills().length,
    actions: listActions().length,
  });
});

// ---- authenticated user routes ----
api.get("/v1/credits/balance", async (c) => {
  const auth = await userFromRequest(c);
  if (!auth) return c.json({ error: "unauthorized" }, 401);
  return c.json({ balance: await balance(auth.userId) });
});

api.get("/v1/credits/usage", async (c) => {
  const auth = await userFromRequest(c);
  if (!auth) return c.json({ error: "unauthorized" }, 401);
  return c.json({ usage: await recentUsage(auth.userId, 50) });
});

api.get("/v1/credits/ledger", async (c) => {
  const auth = await userFromRequest(c);
  if (!auth) return c.json({ error: "unauthorized" }, 401);
  return c.json({ ledger: await ledgerHistory(auth.userId, 100) });
});

api.get("/v1/pricing", async (c) => {
  const auth = await userFromRequest(c);
  if (!auth) return c.json({ error: "unauthorized" }, 401);
  const overrides = await listPrices();
  const skills = await Promise.all(
    listSkills().map(async (s) => ({ kind: "skill", id: s.id, credits: await costOf("skill", s.id) }))
  );
  const actions = await Promise.all(
    listActions().map(async (a) => ({ kind: "action", id: a.id, credits: await costOf("action", a.id) }))
  );
  return c.json({ overrides, skills, actions });
});

// ---- admin routes (X-Admin-Key) ----
api.post("/v1/admin/users", async (c) => {
  if (!adminGuard(c)) return c.json({ error: "forbidden" }, 403);
  const { name, email, type } = await c.req.json().catch(() => ({}));
  if (!name) return c.json({ error: "name required" }, 400);
  const userId = await createUser(name, email, type ?? "business");
  const key = await issueApiKey(userId, "initial");
  return c.json({ user_id: userId, api_key: key }, 201);
});

api.post("/v1/admin/keys", async (c) => {
  if (!adminGuard(c)) return c.json({ error: "forbidden" }, 403);
  const { user_id, label } = await c.req.json().catch(() => ({}));
  if (!user_id) return c.json({ error: "user_id required" }, 400);
  const key = await issueApiKey(user_id, label);
  return c.json({ api_key: key }, 201);
});

api.post("/v1/admin/credits/grant", async (c) => {
  if (!adminGuard(c)) return c.json({ error: "forbidden" }, 403);
  const { user_id, amount, note, type } = await c.req.json().catch(() => ({}));
  if (!user_id || !amount || amount <= 0) return c.json({ error: "user_id and positive amount required" }, 400);
  if (type === "purchase") await purchase(user_id, amount, note);
  else await grant(user_id, amount, note);
  return c.json({ balance: await balance(user_id) });
});

api.post("/v1/admin/pricing", async (c) => {
  if (!adminGuard(c)) return c.json({ error: "forbidden" }, 403);
  const { kind, ref_id, credits } = await c.req.json().catch(() => ({}));
  if (!kind || !ref_id || credits == null) return c.json({ error: "kind, ref_id, credits required" }, 400);
  if (!["skill", "action"].includes(kind)) return c.json({ error: "kind must be skill|action" }, 400);
  const canonical = resolveRef(kind, ref_id);
  if (!canonical) return c.json({ error: `unknown ${kind}: ${ref_id}` }, 404);
  await setPrice(kind, canonical, credits);
  return c.json({ ok: true, kind, ref_id: canonical, credits });
});
