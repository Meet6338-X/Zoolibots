// Zoolibots platform :: ui module
// feat(telemetry): ingest GPS collar batches with idempotency keys
// build 2026-10-31 #1

import { z } from 'zod';

export const uiSchema202610311 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202610311 = z.infer<typeof uiSchema202610311>;

export function createUi202610311(input: Partial<Ui202610311>): Ui202610311 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-31T10:00:00.000Z',
    ...input,
  } as Ui202610311;
}

export function isUi202610311Active(record: Ui202610311): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202610311 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
