import { db } from '../db/client';

export const animalExists = async (id: string) => {
  const sql = db();
  const [row] = await sql`SELECT EXISTS(SELECT 1 FROM animals WHERE id = ${id})`;
  return row.exists;
};
