// Zoolibots platform :: ui module
// feat(telemetry): ingest GPS collar batches with idempotency keys
// build 2026-12-11 #1

import { z } from 'zod';

export const uiSchema202612111 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202612111 = z.infer<typeof uiSchema202612111>;

export function createUi202612111(input: Partial<Ui202612111>): Ui202612111 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-11T10:00:00.000Z',
    ...input,
  } as Ui202612111;
}

export function isUi202612111Active(record: Ui202612111): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202612111 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
