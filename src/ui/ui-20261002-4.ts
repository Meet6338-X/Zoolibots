// Zoolibots platform :: ui module
// feat(billing): meter API usage per organization
// build 2026-10-02 #4

import { z } from 'zod';

export const uiSchema202610024 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202610024 = z.infer<typeof uiSchema202610024>;

export function createUi202610024(input: Partial<Ui202610024>): Ui202610024 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-02T10:00:00.000Z',
    ...input,
  } as Ui202610024;
}

export function isUi202610024Active(record: Ui202610024): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202610024 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
