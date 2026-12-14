export const deleteAnimal = async (id: string) => {
  const result = await db.query(
    'DELETE FROM animals WHERE id = \ RETURNING *',
    [id]
  );
  return result.rows[0];
};
