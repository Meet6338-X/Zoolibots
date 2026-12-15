import { db } from '../db/client';

export const searchAnimals = async (query: string) => {
  const sql = db();
  const pattern = `%${query}%`;
  return sql`SELECT * FROM animals WHERE species ILIKE ${pattern} OR name ILIKE ${pattern}`;
};
