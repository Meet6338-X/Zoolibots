alter table credit_ledger add column if not exists idempotency_key text;

create unique index if not exists credit_ledger_idempotency_uniq
  on credit_ledger(user_id, idempotency_key)
  where idempotency_key is not null;
