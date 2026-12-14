// Zoolibots platform :: ui module
// feat(telemetry): ingest GPS collar batches with idempotency keys
// build 2026-10-05 #3

import { z } from 'zod';

export const uiSchema202610053 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202610053 = z.infer<typeof uiSchema202610053>;

export function createUi202610053(input: Partial<Ui202610053>): Ui202610053 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-05T10:00:00.000Z',
    ...input,
  } as Ui202610053;
}

export function isUi202610053Active(record: Ui202610053): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202610053 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
