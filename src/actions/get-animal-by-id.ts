import { db } from '../db/client';

export const getAnimalById = async (id: string) => {
  const sql = db();
  const [row] = await sql`SELECT * FROM animals WHERE id = ${id}`;
  return row;
};
