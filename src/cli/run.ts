import { streamText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import { createAnthropic } from "@ai-sdk/anthropic";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import type { LanguageModel } from "ai";
import type { SkillEntry } from "./registry.ts";
import { activeProvider } from "./config.ts";

function buildModel(provider: NonNullable<ReturnType<typeof activeProvider>>, modelId?: string): LanguageModel {
  const model = modelId ?? provider.model;
  switch (provider.provider) {
    case "openai":
      return createOpenAI({ apiKey: provider.apiKey })(model);
    case "anthropic":
      return createAnthropic({ apiKey: provider.apiKey })(model);
    case "google":
      return createGoogleGenerativeAI({ apiKey: provider.apiKey })(model);
  }
}

/** Stream an LLM completion. Returns the full text; deltas are written to stdout unless silent. */
export async function streamPrompt(
  system: string,
  prompt: string,
  opts: { modelId?: string; silent?: boolean } = {}
): Promise<string> {
  const cfg = activeProvider();
  if (!cfg) throw new Error("NO_PROVIDER");

  const model = buildModel(cfg, opts.modelId);
  const result = streamText({ model, system, prompt });

  let full = "";
  for await (const delta of result.textStream) {
    full += delta;
    if (!opts.silent) process.stdout.write(delta);
  }
  if (!opts.silent) process.stdout.write("\n");
  return full;
}

export async function runSkill(skill: SkillEntry, prompt: string, modelId?: string, silent = false) {
  const system = `You are an expert business operations assistant. Follow the skill framework below exactly. Be concrete, actionable, and concise. Use the user's context; ask a clarifying question only if the request is impossible to answer without it.\n\n--- SKILL: ${skill.name} ---\n${skill.body}`;
  return streamPrompt(system, prompt, { modelId, silent });
}
