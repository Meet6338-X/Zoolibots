import { animalSchema } from '../schemas/animal';
import { db } from '../db/client';

export const listAnimals = async () => {
  const result = await db.query('SELECT * FROM animals ORDER BY created_at DESC');
  return result.rows.map(row => ({
    id: row.id,
    externalId: row.external_id,
    species: row.species,
    name: row.name,
    status: row.status,
    lastSeen: row.last_seen,
    location: row.location_latitude && row.location_longitude 
      ? { latitude: row.location_latitude, longitude: row.location_longitude }
      : undefined,
  }));
};
