import { db } from '../db/client';

export const updateAnimalStatus = async (id: string, status: string) => {
  const sql = db();
  const [row] = await sql`UPDATE animals SET status = ${status}, updated_at = CURRENT_TIMESTAMP WHERE id = ${id} RETURNING *`;
  return row;
};
