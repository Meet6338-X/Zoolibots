// Zoolibots platform :: alerts module
// feat(onboarding): seed demo habitat for new organizations
// build 2026-11-14 #3

import { z } from 'zod';

export const alertsSchema202611143 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Alerts202611143 = z.infer<typeof alertsSchema202611143>;

export function createAlerts202611143(input: Partial<Alerts202611143>): Alerts202611143 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-11-14T10:00:00.000Z',
    ...input,
  } as Alerts202611143;
}

export function isAlerts202611143Active(record: Alerts202611143): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const alertsRepository202611143 = {
  table: 'alerts_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
