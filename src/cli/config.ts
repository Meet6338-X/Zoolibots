import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PROJECT_ROOT } from "../paths.ts";
import { col } from "./ui.ts";

export type Provider = "openai" | "anthropic" | "google";

export const PROVIDERS: { id: Provider; label: string; envKey: string; model: string }[] = [
  { id: "openai", label: "OpenAI (GPT-4o etc.)", envKey: "OPENAI_API_KEY", model: "gpt-4o-mini" },
  { id: "anthropic", label: "Anthropic (Claude)", envKey: "ANTHROPIC_API_KEY", model: "claude-sonnet-4-5" },
  { id: "google", label: "Google (Gemini)", envKey: "GOOGLE_GENERATIVE_AI_API_KEY", model: "gemini-2.0-flash" },
];

const ENV_PATH = join(PROJECT_ROOT, ".env");

/** Load .env from project root if present (Node 20.12+). */
export function loadEnv() {
  if (existsSync(ENV_PATH)) {
    try {
      process.loadEnvFile(ENV_PATH);
    } catch {
      // ignore malformed .env
    }
  }
}

export function activeProvider(): { provider: Provider; apiKey?: string; model: string } | null {
  const wanted = (process.env.AI_PROVIDER ?? "").toLowerCase();
  const list = PROVIDERS.filter((p) => wanted === "" || p.id === wanted);
  for (const p of list) {
    const key = process.env[p.envKey];
    if (key) return { provider: p.id, apiKey: key, model: process.env.AI_MODEL ?? p.model };
  }
  return null;
}

function upsertEnv(key: string, value: string) {
  let lines: string[] = [];
  if (existsSync(ENV_PATH)) {
    lines = readFileSync(ENV_PATH, "utf8").split(/\r?\n/);
  }
  const idx = lines.findIndex((l) => l.startsWith(`${key}=`));
  const line = `${key}=${value}`;
  if (idx >= 0) lines[idx] = line;
  else {
    if (lines.length && lines[lines.length - 1] !== "") lines.push("");
    lines.push(line);
  }
  writeFileSync(ENV_PATH, lines.join("\n") + "\n");
}

let stdinBuffer = "";
let stdinEnded = false;
let stdinHooked = false;
const lineWaiters: ((line: string) => void)[] = [];

function hookStdin() {
  if (stdinHooked) return;
  stdinHooked = true;
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (chunk: string) => {
    stdinBuffer += chunk;
    let idx: number;
    while ((idx = stdinBuffer.indexOf("\n")) >= 0 && lineWaiters.length) {
      const line = stdinBuffer.slice(0, idx).replace(/\r$/, "");
      stdinBuffer = stdinBuffer.slice(idx + 1);
      lineWaiters.shift()!(line);
    }
  });
  process.stdin.on("end", () => {
    stdinEnded = true;
    while (lineWaiters.length) {
      lineWaiters.shift()!(stdinBuffer.replace(/\r$/, ""));
      stdinBuffer = "";
    }
  });
  process.stdin.resume();
}

/** Read one line from stdin. Works for TTY and piped input. */
function ask(prompt: string): Promise<string> {
  hookStdin();
  process.stdout.write(prompt);
  if (stdinBuffer.includes("\n")) {
    const idx = stdinBuffer.indexOf("\n");
    const line = stdinBuffer.slice(0, idx).replace(/\r$/, "");
    stdinBuffer = stdinBuffer.slice(idx + 1);
    return Promise.resolve(line);
  }
  if (stdinEnded) return Promise.resolve(stdinBuffer.replace(/\r$/, ""));
  return new Promise((resolve) => lineWaiters.push(resolve));
}

/** Interactive first-run setup: pick provider, paste API key, save to .env. */
export async function setupCredentials(): Promise<boolean> {
  console.log(col.yellow("No AI provider configured. Let's set one up (saved to .env).\n"));
  PROVIDERS.forEach((p, i) => console.log(`  ${col.cyan(String(i + 1))}) ${p.label}`));
  const pick = await ask(col.yellow("Choose provider [1-3]: "));
  const provider = PROVIDERS[Number(pick) - 1];
  if (!provider) {
    console.error(col.red("Invalid choice."));
    return false;
  }
  const key = (await ask(col.yellow(`Paste your ${provider.label.split(" ")[0]} API key: `))).trim();
  if (!key) {
    console.error(col.red("No key entered."));
    return false;
  }
  upsertEnv(provider.envKey, key);
  upsertEnv("AI_PROVIDER", provider.id);
  process.env[provider.envKey] = key;
  process.env.AI_PROVIDER = provider.id;
  console.log(`\n${col.green("Saved to .env.")} Provider: ${col.cyan(provider.id)}`);
  return true;
}
