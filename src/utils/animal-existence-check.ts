export const animalExists = async (id: string) => {
  const result = await db.query('SELECT EXISTS(SELECT 1 FROM animals WHERE id = \)', [id]);
  return result.rows[0].exists;
};
