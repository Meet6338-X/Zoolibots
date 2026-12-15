import { createHash, randomBytes } from "node:crypto";
import { db } from "../db/client.ts";

const PLACEHOLDER_ADMIN_KEYS = new Set(["change-me", "dev-admin"]);

export function usableAdminKey(value: string | undefined): string | null {
  const key = value?.trim();
  if (!key || PLACEHOLDER_ADMIN_KEYS.has(key)) return null;
  return key;
}

export function hashApiKey(key: string): string {
  return createHash("sha256").update(key).digest("hex");
}

export function generateApiKey(): string {
  return `zk_live_${randomBytes(24).toString("hex")}`;
}

export async function createUser(name: string, email?: string, type = "business"): Promise<string> {
  const sql = db();
  const [row] = await sql`insert into users (name, email, type) values (${name}, ${email ?? null}, ${type}) returning id`;
  await sql`insert into credit_accounts (user_id) values (${row!.id}) on conflict do nothing`;
  return row!.id as string;
}

export async function issueApiKey(userId: string, label?: string): Promise<string> {
  const sql = db();
  const key = generateApiKey();
  await sql`insert into api_keys (user_id, key_hash, label) values (${userId}, ${hashApiKey(key)}, ${label ?? null})`;
  return key;
}

export async function revokeApiKey(key: string): Promise<void> {
  await db()`update api_keys set revoked_at = now() where key_hash = ${hashApiKey(key)}`;
}

export async function resolveApiKey(key: string): Promise<{ userId: string } | null> {
  const sql = db();
  const [row] = await sql`
    select user_id from api_keys
    where key_hash = ${hashApiKey(key)} and revoked_at is null
    limit 1`;
  return row ? { userId: row.user_id as string } : null;
}
