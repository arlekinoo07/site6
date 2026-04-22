import { asc, count } from "drizzle-orm";

import { db } from "./db";
import { products, type Product } from "./db/schema";

export const PRODUCTS_PER_PAGE = 6;

export function getVisiblePages(currentPage: number, totalPages: number) {
  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, currentPage + 2);

  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

export function getFeaturedProducts(limit = 4) {
  return db
    .select()
    .from(products)
    .orderBy(asc(products.id))
    .limit(limit)
    .all();
}

export function getCatalogPage(page = 1, pageSize = PRODUCTS_PER_PAGE) {
  const safePage = Math.max(1, page);

  const totalResult = db
    .select({ count: count() })
    .from(products)
    .all();

  const totalItems = totalResult[0]?.count ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(safePage, totalPages);
  const offset = (currentPage - 1) * pageSize;

  const items = db
    .select()
    .from(products)
    .orderBy(asc(products.id))
    .limit(pageSize)
    .offset(offset)
    .all();

  return {
    items,
    currentPage,
    totalItems,
    totalPages,
    visiblePages: getVisiblePages(currentPage, totalPages),
  };
}

export function getCategories(items: Product[]) {
  return Array.from(new Set(items.map((item) => item.category)));
}
