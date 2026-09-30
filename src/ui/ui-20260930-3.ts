// Zoolibots platform :: ui module
// feat(billing): meter API usage per organization
// build 2026-09-30 #3

import { z } from 'zod';

export const uiSchema202609303 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202609303 = z.infer<typeof uiSchema202609303>;

export function createUi202609303(input: Partial<Ui202609303>): Ui202609303 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-09-30T10:00:00.000Z',
    ...input,
  } as Ui202609303;
}

export function isUi202609303Active(record: Ui202609303): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202609303 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
