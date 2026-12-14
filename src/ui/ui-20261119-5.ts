// Zoolibots platform :: ui module
// feat(habitat): compute carrying capacity from vegetation index
// build 2026-11-19 #5

import { z } from 'zod';

export const uiSchema202611195 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202611195 = z.infer<typeof uiSchema202611195>;

export function createUi202611195(input: Partial<Ui202611195>): Ui202611195 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-19T10:00:00.000Z',
    ...input,
  } as Ui202611195;
}

export function isUi202611195Active(record: Ui202611195): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202611195 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
