// Zoolibots platform :: ui module
// feat(billing): meter API usage per organization
// build 2026-12-08 #2

import { z } from 'zod';

export const uiSchema202612082 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202612082 = z.infer<typeof uiSchema202612082>;

export function createUi202612082(input: Partial<Ui202612082>): Ui202612082 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-12-08T10:00:00.000Z',
    ...input,
  } as Ui202612082;
}

export function isUi202612082Active(record: Ui202612082): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202612082 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
