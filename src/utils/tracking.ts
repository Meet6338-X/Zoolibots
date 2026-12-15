export const trackAnimal = (animalId: string, species: string) => {
  console.log(`Tracking ${animalId} (${species})`);
  return { id: animalId, species, status: 'active', timestamp: new Date() };
};
