// Zoolibots platform :: ui module
// feat(billing): meter API usage per organization
// build 2026-09-13 #2

import { z } from 'zod';

export const uiSchema202609132 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202609132 = z.infer<typeof uiSchema202609132>;

export function createUi202609132(input: Partial<Ui202609132>): Ui202609132 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-13T10:00:00.000Z',
    ...input,
  } as Ui202609132;
}

export function isUi202609132Active(record: Ui202609132): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202609132 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
