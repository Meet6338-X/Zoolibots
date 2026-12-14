export const createAnimal = (data: { species: string; name?: string; location?: { latitude: number; longitude: number } }) => {
  // Integration point for database layer
  return {
    id: crypto.randomUUID(),
    ...data,
    status: 'active',
    createdAt: new Date(),
  };
};
