import postgres from "postgres";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { PROJECT_ROOT } from "../paths.ts";

type Sql = ReturnType<typeof postgres>;

let client: Sql | null = null;

/** Lazily create one shared postgres.js pool for the process. */
export function db(): Sql {
  if (!client) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error("DATABASE_URL is not set");
    client = postgres(connectionString, {
      max: 20,
      idle_timeout: 30,
      connect_timeout: 10,
      onnotice: () => {},
    });
  }
  return client;
}

export async function closeDb(): Promise<void> {
  if (!client) return;
  const current = client;
  client = null;
  await current.end({ timeout: 5 });
}

const MIGRATIONS_DIR = join(PROJECT_ROOT, "db", "migrations");

/** Apply every pending SQL migration in filename order. Returns applied filenames. */
export async function migrate(): Promise<string[]> {
  const sql = db();
  await sql`
    create table if not exists schema_migrations (
      name text primary key,
      applied_at timestamptz not null default now()
    )`;

  const appliedRows = await sql`select name from schema_migrations`;
  const applied = new Set(appliedRows.map((row) => String(row.name)));
  const files = readdirSync(MIGRATIONS_DIR)
    .filter((file) => file.endsWith(".sql"))
    .sort();

  const ran: string[] = [];
  for (const file of files) {
    if (applied.has(file)) continue;
    const sqlText = readFileSync(join(MIGRATIONS_DIR, file), "utf8");
    await sql.begin(async (tx) => {
      await tx.unsafe(sqlText);
      await tx`insert into schema_migrations (name) values (${file})`;
    });
    ran.push(file);
  }
  return ran;
}
