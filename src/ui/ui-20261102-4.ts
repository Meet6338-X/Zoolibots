// Zoolibots platform :: ui module
// feat(habitat): compute carrying capacity from vegetation index
// build 2026-11-02 #4

import { z } from 'zod';

export const uiSchema202611024 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202611024 = z.infer<typeof uiSchema202611024>;

export function createUi202611024(input: Partial<Ui202611024>): Ui202611024 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-02T10:00:00.000Z',
    ...input,
  } as Ui202611024;
}

export function isUi202611024Active(record: Ui202611024): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202611024 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
