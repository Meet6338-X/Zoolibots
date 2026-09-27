// Zoolibots platform :: ui module
// feat(habitat): compute carrying capacity from vegetation index
// build 2026-09-27 #4

import { z } from 'zod';

export const uiSchema202609274 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202609274 = z.infer<typeof uiSchema202609274>;

export function createUi202609274(input: Partial<Ui202609274>): Ui202609274 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-27T10:00:00.000Z',
    ...input,
  } as Ui202609274;
}

export function isUi202609274Active(record: Ui202609274): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202609274 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
