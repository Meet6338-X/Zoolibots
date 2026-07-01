import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

export interface ActionEntry {
  /** e.g. "tier-1-llm/outreach-sequence" */
  id: string;
  name: string;
  tier: string;
  credits: number;
  requires: string[];
  status: string;
  /** absolute path to ACTION.md */
  path: string;
  /** full markdown content */
  body: string;
}

const ACTIONS_ROOT = fileURLToPath(new URL("../../actions", import.meta.url));

function parseFrontmatter(raw: string) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { fm: "", body: raw };
  return { fm: match[1] ?? "", body: match[2] ?? "" };
}

function fmValue(fm: string, key: string): string {
  const m = fm.match(new RegExp(`^${key}:\\s*(.+)$`, "m"));
  return m?.[1]?.trim().replace(/^["']|["']$/g, "") ?? "";
}

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (entry === "ACTION.md") out.push(p);
  }
  return out;
}

let cache: ActionEntry[] | null = null;

export function listActions(): ActionEntry[] {
  if (cache) return cache;
  cache = walk(ACTIONS_ROOT).map((path) => {
    const raw = readFileSync(path, "utf8");
    const { fm, body } = parseFrontmatter(raw);
    const id = relative(ACTIONS_ROOT, path).replace(/[/\\]ACTION\.md$/, "").replace(/\\/g, "/");
    const requiresRaw = fmValue(fm, "requires");
    return {
      id,
      name: fmValue(fm, "name") || id.split("/").pop()!,
      tier: id.split("/")[0] || fmValue(fm, "tier") || "",
      credits: Number(fmValue(fm, "credits")) || 0,
      requires: requiresRaw ? requiresRaw.replace(/[\[\]]/g, "").split(",").map((s) => s.trim()).filter(Boolean) : [],
      status: fmValue(fm, "status") || "spec",
      path,
      body,
    };
  });
  return cache;
}

export function resolveAction(query: string): ActionEntry | undefined {
  const actions = listActions();
  return (
    actions.find((a) => a.id === query) ??
    actions.find((a) => a.name === query) ??
    actions.find((a) => a.id.endsWith(`/${query}`)) ??
    actions.find((a) => a.id.split("/").pop() === query)
  );
}
