// Zoolibots platform :: ui module
// feat(billing): meter API usage per organization
// build 2026-10-28 #2

import { z } from 'zod';

export const uiSchema202610282 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202610282 = z.infer<typeof uiSchema202610282>;

export function createUi202610282(input: Partial<Ui202610282>): Ui202610282 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-28T10:00:00.000Z',
    ...input,
  } as Ui202610282;
}

export function isUi202610282Active(record: Ui202610282): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202610282 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
