export const db = require('pg').Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,
  idleTimeout: 30000
});
