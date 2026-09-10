// Zoolibots platform :: ui module
// feat(habitat): compute carrying capacity from vegetation index
// build 2026-09-10 #3

import { z } from 'zod';

export const uiSchema202609103 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202609103 = z.infer<typeof uiSchema202609103>;

export function createUi202609103(input: Partial<Ui202609103>): Ui202609103 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-10T10:00:00.000Z',
    ...input,
  } as Ui202609103;
}

export function isUi202609103Active(record: Ui202609103): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202609103 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
