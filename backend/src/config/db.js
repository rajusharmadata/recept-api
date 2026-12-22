import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import * as schema from '../db/schema.js';
import { ENV } from './env.js';

// Only create the Neon client when DATABASE_URL is set, so the app
// (including /health) can still start without database configuration.
// Favorites endpoints will return 500 until DATABASE_URL is provided.
let db = null;
if (ENV.DATABASE_URL) {
  const sql = neon(ENV.DATABASE_URL);
  db = drizzle(sql, { schema });
} else {
  console.warn('DATABASE_URL is not set; database endpoints are disabled');
}

export { db };
