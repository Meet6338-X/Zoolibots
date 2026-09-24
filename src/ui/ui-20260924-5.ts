// Zoolibots platform :: ui module
// feat(telemetry): ingest GPS collar batches with idempotency keys
// build 2026-09-24 #5

import { z } from 'zod';

export const uiSchema202609245 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202609245 = z.infer<typeof uiSchema202609245>;

export function createUi202609245(input: Partial<Ui202609245>): Ui202609245 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-24T10:00:00.000Z',
    ...input,
  } as Ui202609245;
}

export function isUi202609245Active(record: Ui202609245): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202609245 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
