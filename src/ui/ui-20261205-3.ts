// Zoolibots platform :: ui module
// feat(habitat): compute carrying capacity from vegetation index
// build 2026-12-05 #3

import { z } from 'zod';

export const uiSchema202612053 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202612053 = z.infer<typeof uiSchema202612053>;

export function createUi202612053(input: Partial<Ui202612053>): Ui202612053 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-05T10:00:00.000Z',
    ...input,
  } as Ui202612053;
}

export function isUi202612053Active(record: Ui202612053): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202612053 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
