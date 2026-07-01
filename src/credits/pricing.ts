import { listActions } from "../actions/registry.ts";
import { listSkills } from "../cli/registry.ts";
import { db } from "../db/client.ts";

const DEFAULT_SKILL_COST = 1;
const DEFAULT_ACTION_COST = 5;

/** Credit cost for a skill/action: DB pricing override > ACTION.md frontmatter > defaults. */
export async function costOf(kind: "skill" | "action", refId: string): Promise<number> {
  const sql = db();
  const [override] = await sql`select credits from pricing where kind = ${kind} and ref_id = ${refId}`;
  if (override) return override.credits as number;

  if (kind === "action") {
    const action = listActions().find((a) => a.id === refId);
    if (action?.credits) return action.credits;
    // allow resolution by short name
    const byName = listActions().find((a) => a.name === refId || a.id.endsWith(`/${refId}`));
    if (byName?.credits) return byName.credits;
    return DEFAULT_ACTION_COST;
  }

  // skills have no frontmatter cost — check DB override only, else default
  return DEFAULT_SKILL_COST;
}

export async function setPrice(kind: "skill" | "action", refId: string, credits: number) {
  await db()`
    insert into pricing (kind, ref_id, credits) values (${kind}, ${refId}, ${credits})
    on conflict (kind, ref_id) do update set credits = ${credits}, updated_at = now()`;
}

export async function listPrices() {
  return db()`select * from pricing order by kind, ref_id`;
}

/** Resolve a user-supplied skill/action ref to canonical id. */
export function resolveRef(kind: "skill" | "action", ref: string): string | null {
  if (kind === "action") {
    const a = listActions().find((x) => x.id === ref || x.name === ref || x.id.endsWith(`/${ref}`));
    return a?.id ?? null;
  }
  const s = listSkills().find((x) => x.id === ref || x.name === ref || x.id.endsWith(`/${ref}`));
  return s?.id ?? null;
}
