import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const guitars = sqliteTable('guitars', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  brand: text('brand').notNull(),
  model: text('model').notNull(),
  year: integer('year'),
  price: integer('price'),
  rating: integer('rating'),
  imageUrl: text('image_url'),
  description: text('description'),
  createdAt: integer('created_at', { mode: 'timestamp' }).$defaultFn(() => new Date()),
});

export type Guitar = typeof guitars.$inferSelect;
export type NewGuitar = typeof guitars.$inferInsert;
