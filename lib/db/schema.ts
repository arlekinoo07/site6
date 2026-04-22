import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const products = sqliteTable("products", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(),
  weight: text("weight").notNull(),
  image: text("image").notNull(),
  isNew: integer("is_new", { mode: "boolean" }).notNull().default(false),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
