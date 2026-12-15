import { afterAll, describe, expect, test } from "bun:test";
import { closeDb, db } from "../src/db/client.ts";
import { IdempotencyKeyReuseError, balance, debit, grant, refund } from "../src/credits/ledger.ts";

const createdUserIds: string[] = [];

async function newUser(startingCredits: number): Promise<string> {
  const [user] = await db()`insert into users (name) values ('idempotency-test') returning id`;
  if (!user) throw new Error("insert into users returned no row");
  const userId: string = user.id;
  createdUserIds.push(userId);
  await db()`insert into credit_accounts (user_id, balance) values (${userId}, 0)`;
  await grant(userId, startingCredits, "idempotency test setup");
  return userId;
}

afterAll(async () => {
  if (createdUserIds.length > 0) {
    await db()`delete from credit_ledger where user_id = any(${createdUserIds}::uuid[])`;
    await db()`delete from credit_accounts where user_id = any(${createdUserIds}::uuid[])`;
    await db()`delete from users where id = any(${createdUserIds}::uuid[])`;
  }
  await closeDb();
});

describe("debit idempotency key", () => {
  test("a repeated key for one user debits once and posts one ledger row", async () => {
    const userId = await newUser(10);

    await debit(userId, 3, "skill", "marketing/seo-content", undefined, "req-repeat-1");
    await debit(userId, 3, "skill", "marketing/seo-content", undefined, "req-repeat-1");

    expect(await balance(userId)).toBe(7);
    const [rows] = await db()`select count(*)::int as n from credit_ledger where user_id = ${userId} and idempotency_key = 'req-repeat-1'`;
    expect(rows?.n).toBe(1);
  });

  test("different keys each debit", async () => {
    const userId = await newUser(10);

    await debit(userId, 3, "skill", "marketing/seo-content", undefined, "req-a");
    await debit(userId, 3, "skill", "marketing/seo-content", undefined, "req-b");

    expect(await balance(userId)).toBe(4);
  });

  test("the same key for two users debits each user once", async () => {
    const first = await newUser(10);
    const second = await newUser(10);

    await debit(first, 2, "skill", "marketing/seo-content", undefined, "req-shared");
    await debit(second, 2, "skill", "marketing/seo-content", undefined, "req-shared");

    expect(await balance(first)).toBe(8);
    expect(await balance(second)).toBe(8);
  });

  test("runs without a key are not deduplicated, so repeat runs still charge", async () => {
    const userId = await newUser(10);

    await debit(userId, 3, "skill", "marketing/seo-content");
    await debit(userId, 3, "skill", "marketing/seo-content");

    expect(await balance(userId)).toBe(4);
  });

  test("a refunded key is charged again on retry", async () => {
    const userId = await newUser(10);

    await debit(userId, 3, "skill", "marketing/seo-content", undefined, "req-refund-1");
    await refund(userId, 3, "skill", "marketing/seo-content", "execution failed", "req-refund-1");
    expect(await balance(userId)).toBe(10);

    await debit(userId, 3, "skill", "marketing/seo-content", undefined, "req-refund-1");
    expect(await balance(userId)).toBe(7);
  });

  test("a key whose retry charge stands is not charged again", async () => {
    const userId = await newUser(10);

    await debit(userId, 3, "skill", "marketing/seo-content", undefined, "req-refund-2");
    await refund(userId, 3, "skill", "marketing/seo-content", "execution failed", "req-refund-2");
    await debit(userId, 3, "skill", "marketing/seo-content", undefined, "req-refund-2");
    await debit(userId, 3, "skill", "marketing/seo-content", undefined, "req-refund-2");

    expect(await balance(userId)).toBe(7);
  });

  test("a same-key retry reports it did not charge, so its failure path posts no refund", async () => {
    const userId = await newUser(10);

    expect(await debit(userId, 3, "skill", "marketing/seo-content", undefined, "req-retry-fail")).toBe(true);
    const charged = await debit(userId, 3, "skill", "marketing/seo-content", undefined, "req-retry-fail");
    expect(charged).toBe(false);
    if (charged) await refund(userId, 3, "skill", "marketing/seo-content", "execution failed", "req-retry-fail");

    expect(await balance(userId)).toBe(7);
    const [rows] = await db()`select count(*)::int as n from credit_ledger where user_id = ${userId} and reason = 'refund'`;
    expect(rows?.n).toBe(0);
  });

  test("a held key reused for a different skill or amount is rejected and posts nothing", async () => {
    const userId = await newUser(10);

    await debit(userId, 3, "skill", "marketing/seo-content", undefined, "req-bound");
    await expect(debit(userId, 3, "skill", "other/skill", undefined, "req-bound")).rejects.toBeInstanceOf(IdempotencyKeyReuseError);
    await expect(debit(userId, 5, "skill", "marketing/seo-content", undefined, "req-bound")).rejects.toBeInstanceOf(IdempotencyKeyReuseError);
    await expect(debit(userId, 3, "action", "marketing/seo-content", undefined, "req-bound")).rejects.toBeInstanceOf(IdempotencyKeyReuseError);

    expect(await balance(userId)).toBe(7);
    const [rows] = await db()`select count(*)::int as n from credit_ledger where user_id = ${userId} and idempotency_key = 'req-bound'`;
    expect(rows?.n).toBe(1);
  });
});
