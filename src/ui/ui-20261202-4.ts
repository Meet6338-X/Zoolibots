// Zoolibots platform :: ui module
// feat(telemetry): ingest GPS collar batches with idempotency keys
// build 2026-12-02 #4

import { z } from 'zod';

export const uiSchema202612024 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202612024 = z.infer<typeof uiSchema202612024>;

export function createUi202612024(input: Partial<Ui202612024>): Ui202612024 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-02T10:00:00.000Z',
    ...input,
  } as Ui202612024;
}

export function isUi202612024Active(record: Ui202612024): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202612024 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
