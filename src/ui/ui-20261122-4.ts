// Zoolibots platform :: ui module
// feat(billing): meter API usage per organization
// build 2026-11-22 #4

import { z } from 'zod';

export const uiSchema202611224 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202611224 = z.infer<typeof uiSchema202611224>;

export function createUi202611224(input: Partial<Ui202611224>): Ui202611224 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-22T10:00:00.000Z',
    ...input,
  } as Ui202611224;
}

export function isUi202611224Active(record: Ui202611224): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202611224 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
