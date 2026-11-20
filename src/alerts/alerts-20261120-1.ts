// Zoolibots platform :: alerts module
// test(e2e): cover operator alert acknowledgement flow
// build 2026-11-20 #1

import { z } from 'zod';

export const alertsSchema202611201 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Alerts202611201 = z.infer<typeof alertsSchema202611201>;

export function createAlerts202611201(input: Partial<Alerts202611201>): Alerts202611201 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-20T10:00:00.000Z',
    ...input,
  } as Alerts202611201;
}

export function isAlerts202611201Active(record: Alerts202611201): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const alertsRepository202611201 = {
  table: 'alerts_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
