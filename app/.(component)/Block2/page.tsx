import Image from "next/image";
import { getFeaturedProducts } from "@/lib/catalog";
import type { Product } from "@/lib/db/schema";

export default function Block2({
  products = getFeaturedProducts(),
}: {
  products?: Product[];
}) {
  return (
    <section className="mx-auto flex w-full max-w-[1240px] flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <p className="text-[24px] font-bold text-black sm:text-[28px]">Новинки</p>
        <p className="text-sm font-semibold text-[#8b8f99]">
          {products.length} позиции
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <article
            key={product.id}
            className="flex items-center gap-5 rounded-[20px] bg-white px-5 py-4 shadow-[0_18px_50px_rgba(35,31,32,0.08)] transition hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(35,31,32,0.12)]"
          >
            <div className="relative h-[82px] w-[82px] shrink-0 overflow-hidden rounded-[18px] bg-[#fff8e3]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="82px"
                className="object-cover"
              />
            </div>

            <div className="flex min-w-0 flex-col gap-2">
              <p className="truncate text-[18px] font-bold text-black">
                {product.name}
              </p>
              <p className="text-sm font-medium text-[#8b8f99]">
                {product.category}
              </p>
              <p className="text-[16px] font-bold text-[#F7D22D]">
                от {product.price} ₽
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
