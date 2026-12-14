export const searchAnimals = async (query: string) => {
  const result = await db.query(
    \SELECT * FROM animals WHERE species ILIKE \ OR name ILIKE \\,
    [\%\\%]
  );
  return result.rows;
};
