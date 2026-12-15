import { db } from "../db/client.ts";

export class InsufficientCreditsError extends Error {
  balance: number;
  required: number;
  constructor(balance: number, required: number) {
    super(`Insufficient credits: balance ${balance}, required ${required}`);
    this.name = "InsufficientCreditsError";
    this.balance = balance;
    this.required = required;
  }
}

/** Current balance = SUM(ledger). Falls back to account row for speed. */
export async function balance(userId: string): Promise<number> {
  const sql = db();
  const [acc] = await sql`select balance from credit_accounts where user_id = ${userId}`;
  if (!acc) return 0;
  return Number(acc.balance);
}

async function post(userId: string, delta: number, reason: string, refType?: string, refId?: string, note?: string) {
  const sql = db();
  await sql.begin(async (tx) => {
    await tx`
      insert into credit_ledger (user_id, delta, reason, ref_type, ref_id, note)
      values (${userId}, ${delta}, ${reason}, ${refType ?? null}, ${refId ?? null}, ${note ?? null})`;
    // keep account balance in sync (still auditable via ledger)
    const [acc] = await tx`
      update credit_accounts set balance = balance + ${delta}, updated_at = now()
      where user_id = ${userId} returning balance`;
    if (!acc) throw new Error("credit account missing for user");
  });
}

export async function grant(userId: string, amount: number, note?: string) {
  if (amount <= 0) throw new Error("grant amount must be positive");
  await post(userId, amount, "grant", undefined, undefined, note);
}

export async function purchase(userId: string, amount: number, note?: string) {
  if (amount <= 0) throw new Error("purchase amount must be positive");
  await post(userId, amount, "purchase", undefined, undefined, note);
}

/** Debit credits. Throws InsufficientCreditsError if balance < amount. Returns false-safe via exception. */
export async function debit(
  userId: string,
  amount: number,
  refType?: string,
  refId?: string,
  note?: string,
  idempotencyKey?: string
) {
  const sql = db();
  await sql.begin(async (tx) => {
    const [entry] = await tx`
      insert into credit_ledger (user_id, delta, reason, ref_type, ref_id, note, idempotency_key)
      values (${userId}, ${-amount}, 'usage', ${refType ?? null}, ${refId ?? null}, ${note ?? null}, ${idempotencyKey ?? null})
      on conflict (user_id, idempotency_key) where idempotency_key is not null do nothing
      returning id`;
    if (!entry) return;
    const [acc] = await tx`
      update credit_accounts set balance = balance - ${amount}, updated_at = now()
      where user_id = ${userId} and balance >= ${amount}
      returning balance`;
    if (!acc) {
      const [cur] = await tx`select balance from credit_accounts where user_id = ${userId}`;
      throw new InsufficientCreditsError(Number(cur?.balance ?? 0), amount);
    }
  });
}

export async function refund(userId: string, amount: number, refType?: string, refId?: string, note?: string) {
  await post(userId, amount, "refund", refType, refId, note);
}

export async function logUsage(event: {
  userId: string;
  kind: "skill" | "action";
  refId: string;
  creditsCharged: number;
  inputSummary?: string;
  outputText?: string;
  status?: "success" | "error";
}) {
  const sql = db();
  await sql`
    insert into usage_events (user_id, kind, ref_id, credits_charged, input_summary, output_text, status)
    values (${event.userId}, ${event.kind}, ${event.refId}, ${event.creditsCharged},
            ${event.inputSummary?.slice(0, 500) ?? null}, ${event.outputText ?? null}, ${event.status ?? "success"})`;
}

export async function recentUsage(userId: string, limit = 20) {
  return db()`
    select kind, ref_id, credits_charged, status, created_at
    from usage_events where user_id = ${userId}
    order by created_at desc limit ${limit}`;
}

export async function ledgerHistory(userId: string, limit = 50) {
  return db()`
    select delta, reason, ref_type, ref_id, note, created_at
    from credit_ledger where user_id = ${userId}
    order by created_at desc limit ${limit}`;
}
