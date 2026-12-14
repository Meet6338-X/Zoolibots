export const updateAnimalStatus = async (id: string, status: string) => {
  const result = await db.query(
    'UPDATE animals SET status = \, updated_at = CURRENT_TIMESTAMP WHERE id = \ RETURNING *',
    [status, id]
  );
  return result.rows[0];
};
