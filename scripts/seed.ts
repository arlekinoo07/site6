import { db } from "../lib/db";
import { seedProducts } from "../lib/db/seed-data";
import { products } from "../lib/db/schema";

db.delete(products).run();
db.insert(products).values(seedProducts).run();

console.log(`Seeded ${seedProducts.length} products`);
