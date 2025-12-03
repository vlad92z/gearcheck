import { drizzle } from 'drizzle-orm/d1';
import { guitars } from '@/drizzle/schema';

export function getDB(db: D1Database | undefined) {
  if (!db) {
    throw new Error('Database binding not available. Make sure DB is configured in Cloudflare Pages.');
  }
  return drizzle(db, { schema: { guitars } });
}

export type DB = ReturnType<typeof getDB>;
