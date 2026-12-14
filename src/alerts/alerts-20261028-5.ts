// Zoolibots platform :: alerts module
// feat(onboarding): seed demo habitat for new organizations
// build 2026-10-28 #5

import { z } from 'zod';

export const alertsSchema202610285 = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type Alerts202610285 = z.infer<typeof alertsSchema202610285>;

export function createAlerts202610285(input: Partial<Alerts202610285>): Alerts202610285 {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '2026-10-28T10:00:00.000Z',
    ...input,
  } as Alerts202610285;
}

export function isAlerts202610285Active(record: Alerts202610285): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const alertsRepository202610285 = {
  table: 'alerts_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
