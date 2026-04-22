import Header from "./Header/page";
import Block1 from "./Block1/page";
import Block2 from "./Block2/page";
import Block3 from "./Block3/page";
import Block4 from "./Block4/page";
import Block5 from "./Block5/index";
import Footer from "./Footer/page";
import { getCatalogPage, getFeaturedProducts } from "@/lib/catalog";
import type { Product } from "@/lib/db/schema";

type MainProps = {
  featuredProducts: Product[];
  catalogPage: {
    items: Product[];
    currentPage: number;
    totalItems: number;
    totalPages: number;
    visiblePages: number[];
  };
};

export default function Main({
  featuredProducts = getFeaturedProducts(),
  catalogPage = getCatalogPage(1),
}: Partial<MainProps>) {
  return (
    <div>
      <Header />
      <Block1 />
      <Block2 products={featuredProducts} />
      <Block3
        products={catalogPage.items}
        currentPage={catalogPage.currentPage}
        totalPages={catalogPage.totalPages}
        visiblePages={catalogPage.visiblePages}
        totalItems={catalogPage.totalItems}
      />
      <Block4 />
      <Block5 />
      <Footer />
    </div>
  );
}
