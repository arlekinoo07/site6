import Image from "next/image";

import type { Product } from "@/lib/db/schema";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col rounded-[24px] bg-white p-4 shadow-[0_16px_40px_rgba(35,31,32,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(35,31,32,0.14)]">
      <div className="relative aspect-square overflow-hidden rounded-[20px] bg-[#faf6eb]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        {product.isNew ? (
          <span className="absolute top-4 left-4 rounded-full bg-[#FF2E65] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white">
            New
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <div className="mb-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9AA3AF]">
            {product.category}
          </p>
          <h3 className="mt-2 text-[22px] leading-7 font-bold text-[#231F20]">
            {product.name}
          </h3>
        </div>

        <p className="flex-1 text-sm leading-6 text-[#686466]">
          {product.description} {product.weight}
        </p>

        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="text-[22px] font-bold text-[#231F20]">
            от {product.price} ₽
          </p>
          <button className="h-11 rounded-full bg-[#F7D22D] px-5 text-sm font-bold text-[#231F20] transition hover:bg-[#ffd338] hover:shadow-[0_10px_24px_rgba(247,210,45,0.35)]">
            В корзину
          </button>
        </div>
      </div>
    </article>
  );
}
