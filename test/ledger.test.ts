import { afterAll, describe, expect, test } from "bun:test";
import { closeDb, db } from "../src/db/client.ts";
import { balance, debit, grant, InsufficientCreditsError, refund } from "../src/credits/ledger.ts";

const createdUserIds: string[] = [];

async function newUser(startingCredits: number): Promise<string> {
  const [user] = await db()`insert into users (name) values ('ledger-test') returning id`;
  if (!user) {
    throw new Error("insert into users returned no row");
  }
  const userId = user.id as string;
  createdUserIds.push(userId);
  await db()`insert into credit_accounts (user_id, balance) values (${userId}, 0)`;
  if (startingCredits > 0) {
    await grant(userId, startingCredits, "ledger test setup");
  }
  return userId;
}

afterAll(async () => {
  if (createdUserIds.length > 0) {
    await db()`delete from credit_ledger where user_id = any(${createdUserIds}::uuid[])`;
    await db()`delete from users where id = any(${createdUserIds}::uuid[])`;
  }
  await closeDb();
});

describe("debit", () => {
  test("debit at exact balance succeeds and leaves zero", async () => {
    const userId = await newUser(10);

    await debit(userId, 10, "skill", "exact-balance");

    expect(await balance(userId)).toBe(0);
  });

  test("debit one over balance throws InsufficientCreditsError and leaves balance unchanged", async () => {
    const userId = await newUser(10);

    const attempt = debit(userId, 11, "skill", "one-over");

    await expect(attempt).rejects.toBeInstanceOf(InsufficientCreditsError);
    await expect(attempt).rejects.toMatchObject({ balance: 10, required: 11 });
    expect(await balance(userId)).toBe(10);
  });
});

describe("refund", () => {
  test("refund after a failed run restores the debited amount", async () => {
    const userId = await newUser(10);

    await debit(userId, 4, "skill", "failing-run");
    await refund(userId, 4, "skill", "failing-run", "execution failed");

    expect(await balance(userId)).toBe(10);
  });
});

describe("idempotency", () => {
  test("the same idempotency key does not double-debit", async () => {
    const userId = await newUser(10);

    await debit(userId, 3, "skill", "idem-key-1", undefined, "idem-key-1");
    await debit(userId, 3, "skill", "idem-key-1", undefined, "idem-key-1");

    expect(await balance(userId)).toBe(7);
  });
});
