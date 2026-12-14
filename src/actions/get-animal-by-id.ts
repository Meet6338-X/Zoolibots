export const getAnimalById = async (id: string) => {
  const result = await db.query('SELECT * FROM animals WHERE id = \', [id]);
  return result.rows[0];
};
