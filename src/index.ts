import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { loadEnv } from "./cli/config.ts";
import { api } from "./api/routes.ts";
import { handleMcpRequest } from "./mcp/server.ts";
import { resolveApiKey } from "./credits/auth.ts";
import { migrate } from "./db/client.ts";

loadEnv();

const app = new Hono();

app.route("/", api);

// ---- MCP endpoint (Streamable HTTP, stateless, Bearer-auth) ----
app.all("/mcp", async (c) => {
  const auth = c.req.header("authorization") ?? "";
  const key = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  const resolved = key ? await resolveApiKey(key) : null;
  if (!resolved) {
    return c.json(
      { error: "unauthorized", hint: "Pass Authorization: Bearer <zoolibots api key>" },
      401,
      { "WWW-Authenticate": 'Bearer realm="zoolibots"' }
    );
  }
  return handleMcpRequest(c.req.raw, { userId: resolved.userId });
});

const port = Number(process.env.PORT) || 3000;

// Auto-migrate on boot (idempotent)
migrate()
  .then((ran) => {
    if (ran.length) console.log(`[zoolibots] migrations applied: ${ran.join(", ")}`);
  })
  .catch((e) => {
    console.error("[zoolibots] migration failed:", e instanceof Error ? e.message : e);
    console.error("[zoolibots] is Postgres running? Set DATABASE_URL.");
    process.exit(1);
  });

serve({ fetch: app.fetch, port });
console.log(`[zoolibots] listening on http://localhost:${port}`);
console.log(`[zoolibots] MCP endpoint: http://localhost:${port}/mcp`);
console.log(`[zoolibots] REST API:     http://localhost:${port}/v1/*`);
