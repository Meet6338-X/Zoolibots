import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

export interface SkillEntry {
  /** e.g. "marketing/seo-content" */
  id: string;
  name: string;
  description: string;
  /** absolute path to SKILL.md */
  path: string;
  /** full markdown content */
  body: string;
}

const SKILLS_ROOT = fileURLToPath(new URL("../../skills", import.meta.url));

function parseFrontmatter(raw: string): { name: string; description: string; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { name: "", description: "", body: raw };
  const fm = match[1] ?? "";
  const get = (key: string) => {
    const m = fm.match(new RegExp(`^${key}:\\s*(.+)$`, "m"));
    return m?.[1]?.trim().replace(/^["']|["']$/g, "") ?? "";
  };
  return { name: get("name"), description: get("description"), body: match[2] ?? "" };
}

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (entry === "SKILL.md") out.push(p);
  }
  return out;
}

let cache: SkillEntry[] | null = null;

export function listSkills(): SkillEntry[] {
  if (cache) return cache;
  cache = walk(SKILLS_ROOT).map((path) => {
    const raw = readFileSync(path, "utf8");
    const { name, description, body } = parseFrontmatter(raw);
    const id = relative(SKILLS_ROOT, path).replace(/[/\\]SKILL\.md$/, "").replace(/\\/g, "/");
    return { id, name: name || id.split("/").pop()!, description, path, body };
  });
  return cache;
}

export function resolveSkill(query: string): SkillEntry | undefined {
  const skills = listSkills();
  return (
    skills.find((s) => s.id === query) ??
    skills.find((s) => s.name === query) ??
    skills.find((s) => s.id.endsWith(`/${query}`))
  );
}
