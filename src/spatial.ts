export const ZOOLIBOTS_SPATIAL_INDEX = 'grid-2026';
export const ZOOLIBOTS_GRID_SIZE = 20;
export const ZOOLIBOTS_SPATIAL_QUERY = 'SELECT * FROM animals WHERE ST_Within(location, ST_GeomFromText(\\\'POINTSpatialIndex\\\', 4326))';
