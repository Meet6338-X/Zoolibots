#!/usr/bin/env node
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { listSkills, resolveSkill } from "./registry.ts";
import { runSkill } from "./run.ts";
import { activeProvider, loadEnv, setupCredentials } from "./config.ts";
import { ansi, banner, col, hr, ok, warn, err } from "./ui.ts";
import { listActions, resolveAction } from "../actions/registry.ts";
import { runAction } from "../actions/runner.ts";

loadEnv();
const args = process.argv.slice(2);

const DOMAIN_COLORS = [ansi.cyan, ansi.magenta, ansi.yellow, ansi.green, ansi.blue, ansi.red, ansi.gray];
const TIER_LABELS: Record<string, string> = {
  "tier-1-llm": "Tier 1 · LLM only",
  "tier-2-integrations": "Tier 2 · API-integrated",
  "tier-3-platform": "Tier 3 · Platform",
};

function usage() {
  banner();
  const skills = listSkills();
  const byDomain = new Map<string, string[]>();
  for (const s of skills) {
    const domain = s.id.includes("/") ? s.id.split("/")[0]! : "(root)";
    byDomain.set(domain, [...(byDomain.get(domain) ?? []), s.name]);
  }
  hr("usage");
  console.log(`  ${col.cyan("zoolibots list")}                     ${col.dim("list all skills")}`);
  console.log(`  ${col.cyan("zoolibots actions")}                  ${col.dim("list all actions")}`);
  console.log(`  ${col.cyan("zoolibots setup")}                    ${col.dim("configure AI provider + API key")}`);
  console.log(`  ${col.cyan('zoolibots <skill> "<task>"')}          ${col.dim("run a skill with your request")}`);
  console.log(`  ${col.cyan('zoolibots action <id> "<input>"')}    ${col.dim("run an action (add --save to write file)")}`);
  console.log(`  ${col.cyan("zoolibots <skill> --model <id>")}     ${col.dim("override AI model")}\n`);
  hr("skills");
  let i = 0;
  for (const [domain, names] of [...byDomain.entries()].sort()) {
    const color = DOMAIN_COLORS[i++ % DOMAIN_COLORS.length]!;
    console.log(`  ${color}${domain.padEnd(22)}${ansi.reset}${col.dim(names.join(", "))}`);
  }
  console.log();
}

function skillCard(skill: { id: string; name: string; description: string }) {
  const domain = skill.id.includes("/") ? skill.id.split("/")[0]! : "";
  hr("running");
  console.log(`  ${col.bold(skill.name)} ${col.dim(`(${skill.id})`)}`);
  console.log(`  ${col.dim(skill.description)}\n`);
}

async function main() {
  const [cmd, ...rest] = args;

  if (!cmd || cmd === "--help" || cmd === "-h") return usage();

  if (cmd === "list") {
    const skills = listSkills();
    hr("skills");
    let i = 0;
    const byDomain = new Map<string, typeof skills>();
    for (const s of skills) {
      const domain = s.id.includes("/") ? s.id.split("/")[0]! : "(root)";
      byDomain.set(domain, [...(byDomain.get(domain) ?? []), s]);
    }
    for (const [domain, items] of [...byDomain.entries()].sort()) {
      const color = DOMAIN_COLORS[i++ % DOMAIN_COLORS.length]!;
      console.log(`\n  ${color}${ansi.bold}${domain}${ansi.reset}`);
      for (const s of items) {
        console.log(`    ${col.cyan(s.name.padEnd(28))} ${col.dim(s.description.slice(0, 72))}`);
      }
    }
    console.log(`\n  ${col.dim(`${skills.length} skills`)}`);
    return;
  }

  if (cmd === "setup") {
    const okSetup = await setupCredentials();
    if (okSetup) {
      const cfg = activeProvider();
      ok(`Ready. Provider: ${cfg?.provider}, model: ${cfg?.model}`);
    }
    return;
  }

  if (cmd === "actions") {
    const actions = listActions();
    hr("actions");
    const tiers = [...new Set(actions.map((a) => a.tier))];
    for (const tier of tiers.sort()) {
      const items = actions.filter((a) => a.tier === tier);
      const label = TIER_LABELS[tier] ?? tier;
      console.log(`\n  ${col.magenta(col.bold(label))} ${col.dim(`(${items.length})`)}`);
      for (const a of items) {
        const req = a.requires.filter((r) => r !== "llm").join("+") || "llm only";
        console.log(`    ${col.cyan(a.name.padEnd(26))} ${col.dim(`${a.credits}cr`.padEnd(7))} ${col.dim(req)}`);
      }
    }
    console.log(`\n  ${col.dim(`${actions.length} actions — run: zoolibots action <id> "<input>"`)}`);
    return;
  }

  if (cmd === "action") {
    const [actionId, ...actionArgs] = rest;
    if (!actionId) {
      err("Missing action id. Run `zoolibots actions` to list.");
      process.exit(1);
    }
    let modelFlag: string | undefined;
    let saveFile = false;
    const promptParts: string[] = [];
    for (let i = 0; i < actionArgs.length; i++) {
      if (actionArgs[i] === "--model") modelFlag = actionArgs[++i];
      else if (actionArgs[i] === "--save") saveFile = true;
      else promptParts.push(actionArgs[i]!);
    }
    const input = promptParts.join(" ").trim();

    const action = resolveAction(actionId);
    if (!action) {
      err(`Unknown action: ${actionId}`);
      warn("Run `zoolibots actions` to see available actions.\n");
      process.exit(1);
    }

    if (!input) {
      console.log(`\n  ${col.bold(action.name)} ${col.dim(`(${action.id})`)} — ${col.yellow(`${action.credits} credits`)}\n`);
      console.log(`  ${col.dim("Tier: " + action.tier + " | Requires: " + action.requires.join(", "))}\n`);
      console.log(`  ${col.dim(action.body.split("\n").slice(0, 12).join("\n"))}\n`);
      console.log(`  ${col.yellow("Usage:")} ${col.cyan(`zoolibots action ${action.id}`)} ${col.dim('"<your input or brief>"')} ${col.dim("[--save]")}\n`);
      return;
    }

    if (!activeProvider()) {
      console.log(col.yellow("First run — configuring AI provider...\n"));
      const okSetup = await setupCredentials();
      if (!okSetup || !activeProvider()) process.exit(1);
    }

    hr("action");
    console.log(`  ${col.bold(action.name)} ${col.dim(`(${action.id})`)} ${col.yellow(`${action.credits}cr`)}\n`);
    try {
      const output = await runAction(action, input, { modelId: modelFlag });
      if (saveFile) {
        const dir = fileURLToPath(new URL("../../outputs", import.meta.url));
        mkdirSync(dir, { recursive: true });
        const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
        const file = `${dir}/${action.id.replace(/\//g, "-")}-${stamp}.md`;
        writeFileSync(file, `# ${action.name}\n\n**Input:** ${input}\n\n---\n\n${output}\n`);
        ok(`Saved → ${file}`);
      }
    } catch (e) {
      if (e instanceof Error && e.message === "NO_PROVIDER") {
        const okSetup = await setupCredentials();
        if (okSetup) await runAction(action, input, { modelId: modelFlag });
        else process.exit(1);
      } else {
        err(e instanceof Error ? e.message : String(e));
        process.exit(1);
      }
    }
    console.log();
    return;
  }

  let modelFlag: string | undefined;
  const promptParts: string[] = [];
  for (let i = 0; i < rest.length; i++) {
    if (rest[i] === "--model") modelFlag = rest[++i];
    else promptParts.push(rest[i]!);
  }
  const prompt = promptParts.join(" ").trim();

  const skill = resolveSkill(cmd);
  if (!skill) {
    err(`Unknown skill: ${cmd}`);
    warn("Run `zoolibots list` to see available skills.\n");
    usage();
    process.exit(1);
  }

  if (!prompt) {
    console.log(`\n  ${col.bold(skill.name)} ${col.dim(`(${skill.id})`)}\n`);
    console.log(`  ${col.dim(skill.description)}\n`);
    console.log(`  ${col.yellow("Usage:")} ${col.cyan(`zoolibots ${skill.id}`)} ${col.dim('"<your task or question>"')}\n`);
    return;
  }

  if (!activeProvider()) {
    console.log(col.yellow("First run — configuring AI provider...\n"));
    const okSetup = await setupCredentials();
    if (!okSetup || !activeProvider()) process.exit(1);
  }

  skillCard(skill);
  try {
    await runSkill(skill, prompt, modelFlag);
  } catch (e) {
    if (e instanceof Error && e.message === "NO_PROVIDER") {
      const okSetup = await setupCredentials();
      if (okSetup) await runSkill(skill, prompt, modelFlag);
      else process.exit(1);
    } else {
      err(e instanceof Error ? e.message : String(e));
      process.exit(1);
    }
  }
  console.log();
}

main().catch((e) => {
  err(e instanceof Error ? e.message : String(e));
  process.exit(1);
});
