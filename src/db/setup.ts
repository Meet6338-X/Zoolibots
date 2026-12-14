import { closeDb, db, migrate } from "./client.ts";
import { createUser, issueApiKey } from "../credits/auth.ts";
import { grant } from "../credits/ledger.ts";

const ran = await migrate();
if (ran.length) console.log(`migrations applied: ${ran.join(", ")}`);
else console.log("migrations: up to date");

try {
  // Idempotent dev seed: internal user + API key + starter credits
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
} finally {
  await closeDb();
}
