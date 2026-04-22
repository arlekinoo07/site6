import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";

import { seedProducts } from "./seed-data";
import { products } from "./schema";

const databasePath = join(process.cwd(), "data", "catalog.sqlite");

if (!existsSync(dirname(databasePath))) {
  mkdirSync(dirname(databasePath), { recursive: true });
}

const sqlite = new Database(databasePath);

sqlite.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    price INTEGER NOT NULL,
    weight TEXT NOT NULL,
    image TEXT NOT NULL,
    is_new INTEGER NOT NULL DEFAULT 0
  )
`);

const totalProducts = sqlite
  .prepare("SELECT COUNT(*) as count FROM products")
  .get() as { count: number };

export const db = drizzle(sqlite);

if (totalProducts.count === 0) {
  db.insert(products).values(seedProducts).run();
}
