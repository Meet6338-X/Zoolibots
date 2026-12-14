// Zoolibots platform :: ui module
// feat(habitat): compute carrying capacity from vegetation index
// build 2026-10-08 #2

import { z } from 'zod';

export const uiSchema202610082 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202610082 = z.infer<typeof uiSchema202610082>;

export function createUi202610082(input: Partial<Ui202610082>): Ui202610082 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-08T10:00:00.000Z',
    ...input,
  } as Ui202610082;
}

export function isUi202610082Active(record: Ui202610082): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202610082 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
