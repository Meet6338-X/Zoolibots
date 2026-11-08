// Zoolibots platform :: ui module
// feat(telemetry): ingest GPS collar batches with idempotency keys
// build 2026-11-08 #2

import { z } from 'zod';

export const uiSchema202611082 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202611082 = z.infer<typeof uiSchema202611082>;

export function createUi202611082(input: Partial<Ui202611082>): Ui202611082 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-08T10:00:00.000Z',
    ...input,
  } as Ui202611082;
}

export function isUi202611082Active(record: Ui202611082): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202611082 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
