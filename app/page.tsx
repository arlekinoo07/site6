import Main from "./.(component)/page";
import { getCatalogPage, getFeaturedProducts } from "@/lib/catalog";

type HomeProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const pageParam = Array.isArray(params.page) ? params.page[0] : params.page;
  const page = Number(pageParam ?? "1");
  const currentPage = Number.isFinite(page) && page > 0 ? page : 1;

  const featuredProducts = getFeaturedProducts();
  const catalogPage = getCatalogPage(currentPage);

  return (
    <div className="w-full">
      <Main featuredProducts={featuredProducts} catalogPage={catalogPage} />
    </div>
  );
}
