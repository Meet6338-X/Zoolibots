import type { ActionEntry } from "./registry.ts";
import { resolveSkill } from "../cli/registry.ts";
import { streamPrompt } from "../cli/run.ts";

/** Env vars that unlock real integrations for Tier 2/3 actions. */
const INTEGRATION_ENV: Record<string, string[]> = {
  "tier-2-integrations/cold-email-campaign": ["BREVO_API_KEY", "SMTP_HOST", "RESEND_API_KEY"],
  "tier-2-integrations/whatsapp-broadcast": ["META_WHATSKEY", "WHATSAPP_TOKEN", "AI_SENSY_API_KEY", "WATI_API_KEY"],
  "tier-2-integrations/lead-scraping": ["APIFY_TOKEN", "SERPAPI_KEY", "SCRAPINGDOG_API_KEY"],
  "tier-2-integrations/social-publishing": ["POSTIZ_URL", "BUFFER_API_KEY", "META_ACCESS_TOKEN", "LINKEDIN_ACCESS_TOKEN"],
  "tier-2-integrations/google-business-posts": ["GOOGLE_ACCESS_TOKEN", "GBP_ACCESS_TOKEN"],
  "tier-2-integrations/sms-alerts": ["MSG91_AUTH_KEY", "TWILIO_ACCOUNT_SID", "TEXTLOCAL_API_KEY"],
  "tier-2-integrations/review-monitoring": ["APIFY_TOKEN", "GBP_ACCESS_TOKEN", "OUTSCRAPER_API_KEY"],
  "tier-2-integrations/rank-tracking": ["SERPAPI_KEY", "DATAFORSEO_LOGIN", "SERPOSCOPE_URL"],
  "tier-3-platform/growth-audit": ["DATABASE_URL", "POSTGRES_URL", "POSTHOG_API_KEY"],
  "tier-3-platform/churn-radar": ["DATABASE_URL", "POSTGRES_URL", "POSTHOG_API_KEY"],
  "tier-3-platform/cash-flow-forecast": ["DATABASE_URL", "POSTGRES_URL"],
  "tier-3-platform/content-calendar": ["DATABASE_URL", "POSTGRES_URL"],
  "tier-3-platform/tender-alerts": ["DATABASE_URL", "POSTGRES_URL", "APIFY_TOKEN"],
};

/** Extract `skills/<domain>/<name>` references from ACTION.md body. */
function referencedSkills(body: string) {
  const refs = new Set<string>();
  for (const m of body.matchAll(/skills\/([a-z0-9-]+\/[a-z0-9-]+)/g)) {
    refs.add(m[1]!);
  }
  // also match bare skill ids like `outreach-sequences` in backticks that resolve
  for (const m of body.matchAll(/`([a-z][a-z0-9-]+)`/g)) {
    const name = m[1]!;
    if (resolveSkill(name)) refs.add(resolveSkill(name)!.id);
  }
  return [...refs].map((id) => resolveSkill(id)).filter((s): s is NonNullable<typeof s> => Boolean(s));
}

function integrationStatus(action: ActionEntry): string {
  const keys = INTEGRATION_ENV[action.id] ?? INTEGRATION_ENV[action.id.split("/").slice(0, 2).join("/") + "/*"] ?? [];
  if (!keys.length) return "";
  const configured = keys.filter((k) => process.env[k]);
  const missing = keys.filter((k) => !process.env[k]);
  if (!configured.length) {
    return `\n\n⚠️ INTEGRATIONS NOT CONFIGURED — this action will produce the plan/artifacts, but real API calls need env keys. Missing: ${missing.join(", ")}`;
  }
  return `\n\n✓ INTEGRATIONS CONFIGURED: ${configured.join(", ")}${missing.length ? ` (also available: ${missing.join(", ")})` : ""}`;
}

export async function runAction(
  action: ActionEntry,
  input: string,
  opts: { modelId?: string } = {}
) {
  const skills = referencedSkills(action.body);
  const skillBlocks = skills
    .map((s) => `\n\n--- REFERENCED SKILL: ${s.name} (${s.id}) ---\n${s.body}`)
    .join("");

  const system = [
    `You are executing the Zoolibots ACTION "${action.name}" (${action.id}).`,
    `Follow the ACTION spec exactly — produce the real deliverable, not a description of it.`,
    `Be concrete and complete: full copy, full tables, full documents the user can use immediately.`,
    `If the user's input lacks required fields, ask for them concisely OR produce a complete draft with clearly-marked placeholders.`,
    ``,
    `--- ACTION SPEC ---`,
    action.body,
    skillBlocks,
    integrationStatus(action),
  ].join("\n");

  return streamPrompt(system, input, { modelId: opts.modelId });
}
