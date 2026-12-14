import { z } from 'zod';

export const animalSchema = z.object({
  id: z.string(),
  species: z.string(),
  name: z.string().optional(),
  status: z.enum(['active', 'inactive', 'relocated']).default('active'),
  location: z.object({
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
  }).optional(),
});

export type Animal = z.infer<typeof animalSchema>;
