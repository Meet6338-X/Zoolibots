// Zoolibots platform :: alerts module
// test(e2e): cover operator alert acknowledgement flow
// build 2026-10-17 #2

import { z } from 'zod';

export const alertsSchema202610172 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Alerts202610172 = z.infer<typeof alertsSchema202610172>;

export function createAlerts202610172(input: Partial<Alerts202610172>): Alerts202610172 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-17T10:00:00.000Z',
    ...input,
  } as Alerts202610172;
}

export function isAlerts202610172Active(record: Alerts202610172): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const alertsRepository202610172 = {
  table: 'alerts_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
