import { serve } from "@hono/node-server";
import { app } from "./app.ts";
import { usableAdminKey } from "./credits/auth.ts";
import { loadEnv } from "./env.ts";
import { ZOOLIBOTS_VERSION } from "./version.ts";

loadEnv();

if (!usableAdminKey(process.env.ADMIN_KEY)) {
  console.warn("ADMIN_KEY is empty or a placeholder: admin routes are refused until a real key is set.");
}

const port = Number(process.env.PORT ?? 3000);
const hostname = process.env.HOST ?? "0.0.0.0";

serve({ fetch: app.fetch, port, hostname }, (info) => {
  console.log(`Zoolibots v${ZOOLIBOTS_VERSION} listening on http://${hostname}:${info.port}`);
  console.log(`  health   http://localhost:${info.port}/health`);
  console.log(`  catalog  http://localhost:${info.port}/v1/catalog`);
  console.log(`  mcp      http://localhost:${info.port}/mcp`);
});

export { app };
