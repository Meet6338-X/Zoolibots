// Zoolibots platform :: ui module
// feat(telemetry): ingest GPS collar batches with idempotency keys
// build 2026-10-22 #4

import { z } from 'zod';

export const uiSchema202610224 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202610224 = z.infer<typeof uiSchema202610224>;

export function createUi202610224(input: Partial<Ui202610224>): Ui202610224 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-22T10:00:00.000Z',
    ...input,
  } as Ui202610224;
}

export function isUi202610224Active(record: Ui202610224): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202610224 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
