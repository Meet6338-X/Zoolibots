// Zoolibots platform :: ui module
// feat(billing): meter API usage per organization
// build 2026-10-11 #1

import { z } from 'zod';

export const uiSchema202610111 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202610111 = z.infer<typeof uiSchema202610111>;

export function createUi202610111(input: Partial<Ui202610111>): Ui202610111 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-11T10:00:00.000Z',
    ...input,
  } as Ui202610111;
}

export function isUi202610111Active(record: Ui202610111): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202610111 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
