// Zoolibots platform :: ui module
// feat(billing): meter API usage per organization
// build 2026-11-05 #3

import { z } from 'zod';

export const uiSchema202611053 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202611053 = z.infer<typeof uiSchema202611053>;

export function createUi202611053(input: Partial<Ui202611053>): Ui202611053 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-05T10:00:00.000Z',
    ...input,
  } as Ui202611053;
}

export function isUi202611053Active(record: Ui202611053): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202611053 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
