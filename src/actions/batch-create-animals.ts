export const batchCreateAnimals = async (animals: { species: string; name?: string }[]) => {
  const results = [];
  for (const animal of animals) {
    const result = await createAnimal(animal);
    results.push(result);
  }
  return results;
};
