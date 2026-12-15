import { closeDb, db, migrate } from "./client.ts";
import { createUser, issueApiKey } from "../credits/auth.ts";
import { grant } from "../credits/ledger.ts";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is not set");
const databaseHost = new URL(connectionString).hostname;

const devSeedRequested =
  process.argv.includes("--dev-seed") ||
  process.env.NODE_ENV === undefined ||
  process.env.NODE_ENV === "development";

if (devSeedRequested && !LOCAL_HOSTS.has(databaseHost)) {
  console.error(
    `warning: dev seed refused. DATABASE_URL host "${databaseHost}" is not local. Point DATABASE_URL at localhost to seed the dev account.`,
  );
  process.exit(1);
}

async function seedDevUser(): Promise<void> {
  const email = "dev@zoolibots.local";
  const sql = db();
  const [existing] = await sql`select id from users where email = ${email}`;

  let userId: string;

  if (existing) {
    userId = existing.id as string;
    console.log(`dev user exists: ${userId}`);
  } else {
    userId = await createUser("Zoolibots Dev", email, "admin");
    const apiKey = await issueApiKey(userId, "dev-seed");
    await grant(userId, 1000, "dev seed credits");
    console.log(`created dev user: ${userId}`);
    console.log(`API key (save this - shown once): ${apiKey}`);
  }

  const [acc] = await sql`select balance from credit_accounts where user_id = ${userId}`;
  console.log(`credit balance: ${acc?.balance ?? 0}`);
}

try {
  const ran = await migrate();
  if (ran.length) console.log(`migrations applied: ${ran.join(", ")}`);
  else console.log("migrations: up to date");

  if (devSeedRequested) {
    await seedDevUser();
  } else {
    console.log("dev seed skipped (pass --dev-seed, or NODE_ENV unset or development)");
  }
} finally {
  await closeDb();
}
