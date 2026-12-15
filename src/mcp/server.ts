import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";
import { listSkills, resolveSkill } from "../cli/registry.ts";
import { listActions, resolveAction } from "../actions/registry.ts";
import { runSkill } from "../cli/run.ts";
import { runAction } from "../actions/runner.ts";
import { balance, debit, grant, refund, logUsage, recentUsage, InsufficientCreditsError } from "../credits/ledger.ts";
import { costOf, resolveRef } from "../credits/pricing.ts";

export interface McpContext {
  userId: string;
}

const SPEC_ONLY_TIERS = new Set(["tier-2-integrations", "tier-3-platform"]);

/** Tier 2 and 3 actions return the spec deliverable only until their live provider clients exist, so they are not debited. */
export function isSpecOnlyTier(tier: string): boolean {
  return SPEC_ONLY_TIERS.has(tier);
}

function textResult(text: string) {
  return { content: [{ type: "text" as const, text }] };
}

function errorResult(err: unknown) {
  const msg = err instanceof InsufficientCreditsError
    ? `INSUFFICIENT_CREDITS: balance=${err.balance} required=${err.required}. Top up via your Zoolibots account.`
    : `ERROR: ${err instanceof Error ? err.message : String(err)}`;
  return { content: [{ type: "text" as const, text: msg }], isError: true };
}

/** Build a fresh MCP server bound to an authenticated user. */
export function createMcpServer(ctx: McpContext): McpServer {
  const server = new McpServer({ name: "zoolibots", version: "0.1.0" });

  server.registerTool(
    "zk_list_skills",
    {
      description: "List all available Zoolibots business-operation skills (66 skills across marketing, sales, finance, operations, product, customer-success, ecommerce, strategy).",
      inputSchema: {},
    },
    async () => {
      const skills = listSkills();
      const lines = skills.map((s) => `- ${s.id} — ${s.description}`);
      return textResult(`${skills.length} skills:\n\n${lines.join("\n")}`);
    }
  );

  server.registerTool(
    "zk_run_skill",
    {
      description: "Run a business-operation skill (advisory frameworks, playbooks). Costs credits based on pricing. Returns expert guidance as text.",
      inputSchema: {
        skill: z.string().describe("Skill id (e.g. marketing/seo-content) or name"),
        prompt: z.string().describe("Your task/question for the skill"),
        idempotencyKey: z.string().min(1).max(128).optional().describe("Repeat-safe key: a repeated key is charged once"),
      },
    },
    async ({ skill: skillRef, prompt, idempotencyKey }) => {
      const skill = resolveSkill(skillRef);
      if (!skill) return errorResult(new Error(`Unknown skill: ${skillRef}`));
      const refId = skill.id;
      const cost = await costOf("skill", refId);

      let charged: boolean;
      try {
        charged = await debit(ctx.userId, cost, "skill", refId, undefined, idempotencyKey);
      } catch (e) {
        return errorResult(e);
      }

      try {
        const output = await runSkill(skill, prompt, undefined, true);
        await logUsage({ userId: ctx.userId, kind: "skill", refId, creditsCharged: cost, inputSummary: prompt, outputText: output });
        return textResult(`[${refId} · -${cost}cr · balance ${await balance(ctx.userId)}]\n\n${output}`);
      } catch (e) {
        if (charged) await refund(ctx.userId, cost, "skill", refId, "execution failed", idempotencyKey).catch(() => {});
        await logUsage({ userId: ctx.userId, kind: "skill", refId, creditsCharged: 0, inputSummary: prompt, status: "error" });
        return errorResult(e);
      }
    }
  );

  server.registerTool(
    "zk_list_actions",
    {
      description: "List all executable Zoolibots actions (22 actions in 3 tiers: LLM-only, API-integrated, platform). Actions produce deliverables, not just advice.",
      inputSchema: {},
    },
    async () => {
      const actions = listActions();
      const lines = actions.map((a) => `- ${a.id} (${a.tier}, ${a.credits}cr) — requires: ${a.requires.join(", ")}`);
      return textResult(`${actions.length} actions:\n\n${lines.join("\n")}`);
    }
  );

  server.registerTool(
    "zk_run_action",
    {
      description: "Execute a Zoolibots action — produces real deliverables (sequences, proposals, invoices, plans, audits). Costs credits per ACTION.md pricing.",
      inputSchema: {
        action: z.string().describe("Action id (e.g. tier-1-llm/outreach-sequence) or name"),
        input: z.string().describe("The brief/input data for the action"),
        idempotencyKey: z.string().min(1).max(128).optional().describe("Repeat-safe key: a repeated key is charged once"),
      },
    },
    async ({ action: actionRef, input, idempotencyKey }) => {
      const action = resolveAction(actionRef);
      if (!action) return errorResult(new Error(`Unknown action: ${actionRef}`));
      const refId = action.id;
      const specOnly = isSpecOnlyTier(action.tier);
      const cost = specOnly ? 0 : await costOf("action", refId);

      let charged = false;
      if (!specOnly) {
        try {
          charged = await debit(ctx.userId, cost, "action", refId, undefined, idempotencyKey);
        } catch (e) {
          return errorResult(e);
        }
      }

      try {
        const output = await runAction(action, input);
        await logUsage({ userId: ctx.userId, kind: "action", refId, creditsCharged: cost, inputSummary: input, outputText: output });
        return textResult(`[${refId} · -${cost}cr · balance ${await balance(ctx.userId)}]\n\n${output}`);
      } catch (e) {
        if (charged) await refund(ctx.userId, cost, "action", refId, "execution failed", idempotencyKey).catch(() => {});
        await logUsage({ userId: ctx.userId, kind: "action", refId, creditsCharged: 0, inputSummary: input, status: "error" });
        return errorResult(e);
      }
    }
  );

  server.registerTool(
    "zk_credit_balance",
    {
      description: "Check current Zoolibots credit balance and recent usage.",
      inputSchema: {},
    },
    async () => {
      const bal = await balance(ctx.userId);
      const usage = await recentUsage(ctx.userId, 10);
      const lines = usage.map((u) => `- ${u.created_at} ${u.kind}/${u.ref_id} -${u.credits_charged}cr [${u.status}]`);
      return textResult(`Balance: ${bal} credits\n\nRecent usage:\n${lines.join("\n") || "none"}`);
    }
  );

  server.registerTool(
    "zk_pricing",
    {
      description: "List credit costs for all skills and actions (DB overrides + defaults).",
      inputSchema: {},
    },
    async () => {
      const skills = await Promise.all(listSkills().map(async (s) => `- skill ${s.id}: ${await costOf("skill", s.id)}cr`));
      const actions = await Promise.all(listActions().map(async (a) => `- action ${a.id}: ${await costOf("action", a.id)}cr`));
      return textResult(`PRICING\n\n${[...skills, ...actions].join("\n")}`);
    }
  );

  return server;
}

/** Handle a stateless MCP request: fresh server+transport per call, auth via ctx. */
export async function handleMcpRequest(request: Request, ctx: McpContext): Promise<Response> {
  const server = createMcpServer(ctx);
  const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  await server.connect(transport);
  // Stateless mode: transport/server are per-request and GC'd after the response
  // stream completes. Do NOT close here — closing cancels the SSE body mid-flight.
  return transport.handleRequest(request);
}
