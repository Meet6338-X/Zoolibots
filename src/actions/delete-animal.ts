import { db } from '../db/client';

export const deleteAnimal = async (id: string) => {
  const sql = db();
  const [row] = await sql`DELETE FROM animals WHERE id = ${id} RETURNING *`;
  return row;
};
