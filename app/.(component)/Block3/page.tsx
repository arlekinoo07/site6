import { getCatalogPage } from "@/lib/catalog";
import { ProductCard } from "@/components/catalog/product-card";
import { Pagination } from "@/components/ui/pagination";
import type { Product } from "@/lib/db/schema";

type Block3Props = {
  products: Product[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
  visiblePages: number[];
};

export default function Block3({
  products,
  currentPage,
  totalPages,
  totalItems,
  visiblePages,
}: Partial<Block3Props>) {
  const fallbackCatalog = getCatalogPage(1);
  const resolvedProducts = products ?? fallbackCatalog.items;
  const resolvedCurrentPage = currentPage ?? fallbackCatalog.currentPage;
  const resolvedTotalPages = totalPages ?? fallbackCatalog.totalPages;
  const resolvedTotalItems = totalItems ?? fallbackCatalog.totalItems;
  const resolvedVisiblePages = visiblePages ?? fallbackCatalog.visiblePages;

  return (
    <section className="mx-auto flex w-full max-w-[1240px] flex-col gap-10 px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[32px] font-bold text-[#F7D22D] sm:text-[40px]">
            Каталог
          </p>
          <p className="mt-3 max-w-[680px] text-[16px] leading-7 text-[#686466]">
            Страница теперь собирается из данных каталога: карточки товаров
            приходят из базы, список разбит по страницам, а навигация внизу
            считает доступные номера без перегруза интерфейса.
          </p>
        </div>

        <div className="rounded-full bg-[#FFF6D9] px-5 py-3 text-sm font-semibold text-[#8D6A00]">
          {resolvedTotalItems} товаров • страница {resolvedCurrentPage} из{" "}
          {resolvedTotalPages}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {resolvedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <Pagination
        currentPage={resolvedCurrentPage}
        totalPages={resolvedTotalPages}
        visiblePages={resolvedVisiblePages}
      />
    </section>
  );
}
