-- SQL migration for Zoolibots database
-- Creates the animals table for tracking wildlife
CREATE TABLE IF NOT EXISTS animals (
  id SERIAL PRIMARY KEY,
  external_id VARCHAR(255) UNIQUE NOT NULL,
  species VARCHAR(100) NOT NULL,
  name VARCHAR(255),
  status VARCHAR(50) DEFAULT 'active',
  last_seen TIMESTAMP,
  location_latitude DECIMAL(9,6),
  location_longitude DECIMAL(9,6),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
