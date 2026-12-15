import { Hono } from "hono";
import { cors } from "hono/cors";
import { timingSafeEqual } from "node:crypto";
import { z } from "zod";
import type { Context, Next } from "hono";
import { listSkills } from "./cli/registry.ts";
import { listActions } from "./actions/registry.ts";
import { handleMcpRequest } from "./mcp/server.ts";
import {
  InsufficientCreditsError,
  balance,
  grant,
  ledgerHistory,
  recentUsage,
} from "./credits/ledger.ts";
import { costOf, resolveRef, setPrice } from "./credits/pricing.ts";
import { createUser, issueApiKey, resolveApiKey, usableAdminKey } from "./credits/auth.ts";
import { ZOOLIBOTS_VERSION } from "./version.ts";

type Variables = { userId: string };
type AppContext = Context<{ Variables: Variables }>;

export const app = new Hono<{ Variables: Variables }>();
const startedAt = Date.now();

app.use(
  "*",
  cors({
    origin: "*",
    allowHeaders: [
      "Authorization",
      "Content-Type",
      "X-Admin-Key",
      "Mcp-Session-Id",
      "Mcp-Protocol-Version",
    ],
    exposeHeaders: ["Mcp-Session-Id"],
  })
);

function bearerToken(c: AppContext): string | null {
  const header = c.req.header("authorization");
  if (!header?.startsWith("Bearer ")) return null;
  const token = header.slice("Bearer ".length).trim();
  return token || null;
}

async function requireUser(c: AppContext, next: Next) {
  const token = bearerToken(c);
  if (!token) return c.json({ error: "missing_bearer_token" }, 401);
  const user = await resolveApiKey(token);
  if (!user) return c.json({ error: "invalid_api_key" }, 401);
  c.set("userId", user.userId);
  await next();
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

async function requireAdmin(c: AppContext, next: Next) {
  const expected = usableAdminKey(process.env.ADMIN_KEY);
  if (!expected) return c.json({ error: "admin_key_not_configured" }, 503);
  const provided = c.req.header("x-admin-key");
  if (!provided || !safeEqual(provided, expected)) {
    return c.json({ error: "invalid_admin_key" }, 401);
  }
  await next();
}

async function readJson(c: AppContext): Promise<unknown> {
  try {
    return await c.req.json();
  } catch {
    return null;
  }
}

const createUserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email().optional(),
  type: z.enum(["buyer", "seller", "business", "admin"]).optional(),
});

const issueKeySchema = z.object({
  userId: z.string().uuid(),
  label: z.string().min(1).optional(),
});

const grantSchema = z.object({
  userId: z.string().uuid(),
  amount: z.number().int().positive(),
  note: z.string().optional(),
});

const priceSchema = z.object({
  kind: z.enum(["skill", "action"]),
  refId: z.string().min(1),
  credits: z.number().int().min(0),
});

app.get("/health", (c) =>
  c.json({
    status: "ok",
    service: "zoolibots",
    version: ZOOLIBOTS_VERSION,
    uptimeSeconds: Math.floor((Date.now() - startedAt) / 1000),
    skills: listSkills().length,
    actions: listActions().length,
  })
);

app.get("/v1/catalog", (c) => {
  const skills = listSkills().map(({ id, name, description }) => ({ id, name, description }));
  const actions = listActions().map(({ id, name, tier, credits, requires, status }) => ({
    id,
    name,
    tier,
    credits,
    requires,
    status,
  }));
  const domains = new Map<string, number>();
  for (const skill of skills) {
    const domain = skill.id.includes("/") ? skill.id.split("/")[0]! : "root";
    domains.set(domain, (domains.get(domain) ?? 0) + 1);
  }
  return c.json({
    version: ZOOLIBOTS_VERSION,
    counts: {
      skills: skills.length,
      actions: actions.length,
      domains: domains.size,
      tiers: new Set(actions.map((action) => action.tier)).size,
    },
    domains: Object.fromEntries([...domains.entries()].sort()),
    skills,
    actions,
  });
});

app.post("/mcp", requireUser, async (c) =>
  handleMcpRequest(c.req.raw, { userId: c.get("userId") })
);

app.get("/v1/credits/balance", requireUser, async (c) => {
  const value = await balance(c.get("userId"));
  return c.json({ balance: value });
});

app.get("/v1/credits/usage", requireUser, async (c) => {
  const requested = Number(c.req.query("limit") ?? 20);
  const limit = Math.min(Math.max(Number.isFinite(requested) ? requested : 20, 1), 100);
  const usage = await recentUsage(c.get("userId"), limit);
  return c.json({ usage });
});

app.get("/v1/credits/ledger", requireUser, async (c) => {
  const requested = Number(c.req.query("limit") ?? 50);
  const limit = Math.min(Math.max(Number.isFinite(requested) ? requested : 50, 1), 200);
  const ledger = await ledgerHistory(c.get("userId"), limit);
  return c.json({ ledger });
});

app.get("/v1/pricing", requireUser, async (c) => {
  const skills = await Promise.all(
    listSkills().map(async (skill) => ({
      id: skill.id,
      name: skill.name,
      credits: await costOf("skill", skill.id),
    }))
  );
  const actions = await Promise.all(
    listActions().map(async (action) => ({
      id: action.id,
      name: action.name,
      tier: action.tier,
      credits: await costOf("action", action.id),
    }))
  );
  return c.json({ skills, actions });
});

app.post("/v1/admin/users", requireAdmin, async (c) => {
  const parsed = createUserSchema.safeParse(await readJson(c));
  if (!parsed.success) return c.json({ error: "invalid_body", issues: parsed.error.issues }, 400);
  const userId = await createUser(parsed.data.name, parsed.data.email, parsed.data.type);
  return c.json({ userId }, 201);
});

app.post("/v1/admin/keys", requireAdmin, async (c) => {
  const parsed = issueKeySchema.safeParse(await readJson(c));
  if (!parsed.success) return c.json({ error: "invalid_body", issues: parsed.error.issues }, 400);
  const apiKey = await issueApiKey(parsed.data.userId, parsed.data.label);
  return c.json({ apiKey }, 201);
});

app.post("/v1/admin/credits/grant", requireAdmin, async (c) => {
  const parsed = grantSchema.safeParse(await readJson(c));
  if (!parsed.success) return c.json({ error: "invalid_body", issues: parsed.error.issues }, 400);
  await grant(parsed.data.userId, parsed.data.amount, parsed.data.note);
  return c.json({ userId: parsed.data.userId, balance: await balance(parsed.data.userId) });
});

app.post("/v1/admin/pricing", requireAdmin, async (c) => {
  const parsed = priceSchema.safeParse(await readJson(c));
  if (!parsed.success) return c.json({ error: "invalid_body", issues: parsed.error.issues }, 400);
  const refId = resolveRef(parsed.data.kind, parsed.data.refId);
  if (!refId) return c.json({ error: "unknown_ref", kind: parsed.data.kind, refId: parsed.data.refId }, 404);
  await setPrice(parsed.data.kind, refId, parsed.data.credits);
  return c.json({ kind: parsed.data.kind, refId, credits: parsed.data.credits });
});

app.notFound((c) => c.json({ error: "not_found", path: c.req.path }, 404));

app.onError((error, c) => {
  if (error instanceof InsufficientCreditsError) {
    return c.json(
      { error: "insufficient_credits", balance: error.balance, required: error.required },
      402
    );
  }
  console.error("[zoolibots]", error);
  const message =
    process.env.NODE_ENV === "production" ? "Internal server error" : error.message;
  return c.json({ error: "internal_error", message }, 500);
});
