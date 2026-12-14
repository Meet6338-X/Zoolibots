// Zoolibots platform :: ui module
// feat(habitat): compute carrying capacity from vegetation index
// build 2026-11-28 #2

import { z } from 'zod';

export const uiSchema202611282 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Ui202611282 = z.infer<typeof uiSchema202611282>;

export function createUi202611282(input: Partial<Ui202611282>): Ui202611282 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-28T10:00:00.000Z',
    ...input,
  } as Ui202611282;
}

export function isUi202611282Active(record: Ui202611282): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const uiRepository202611282 = {
  table: 'ui_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
