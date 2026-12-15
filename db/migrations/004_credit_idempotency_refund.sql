drop index if exists credit_ledger_idempotency_uniq;

create index if not exists credit_ledger_idempotency_idx
  on credit_ledger(user_id, idempotency_key)
  where idempotency_key is not null;
