// Zoolibots platform :: ui module
// feat(habitat): compute carrying capacity from vegetation index
// build 2026-11-11 #1

import { z } from 'zod';

export const uiSchema202611111 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202611111 = z.infer<typeof uiSchema202611111>;

export function createUi202611111(input: Partial<Ui202611111>): Ui202611111 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-11T10:00:00.000Z',
    ...input,
  } as Ui202611111;
}

export function isUi202611111Active(record: Ui202611111): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202611111 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
