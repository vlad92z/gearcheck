import { drizzle } from 'drizzle-orm/d1';
import { guitars } from '@/drizzle/schema';

export function getDB(db: D1Database) {
  return drizzle(db, { schema: { guitars } });
}

export type DB = ReturnType<typeof getDB>;
