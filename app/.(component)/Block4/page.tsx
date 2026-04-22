import Image from "next/image";

const promoCards = [
  { title: "2 пасты по цене 1", wide: true },
  { title: "Скидка 20% на самовывоз" },
  { title: "Напиток в подарок" },
  { title: "Комбо для двоих" },
  { title: "Десерт за отзыв" },
];

export default function Block4() {
  return (
    <section className="mx-auto flex w-full max-w-[1240px] flex-col items-center gap-10 px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-center text-[36px] font-bold text-black sm:text-[44px]">
        Наши <span className="text-[#F7D22D]">акции</span>
      </p>

      <div className="grid w-full gap-6 lg:grid-cols-[1.1fr_1fr]">
        {promoCards.map((promo, index) => (
          <div
            key={promo.title}
            className={`group relative overflow-hidden rounded-[30px] ${
              promo.wide ? "min-h-[420px]" : "min-h-[198px]"
            } ${index === 0 ? "lg:row-span-2" : ""}`}
          >
            <Image
              src="/reklama.png"
              alt={promo.title}
              fill
              sizes={promo.wide ? "(max-width: 1024px) 100vw, 52vw" : "(max-width: 1024px) 100vw, 24vw"}
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(35,31,32,0.12),rgba(35,31,32,0.72))]" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="max-w-[280px] text-[22px] leading-7 font-bold text-white">
                {promo.title}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button className="h-12 rounded-full bg-[#F7D22D] px-7 text-[14px] font-bold text-[#231F20] transition hover:bg-[#ffd338] hover:shadow-[0_12px_24px_rgba(247,210,45,0.35)]">
        Все акции
      </button>
    </section>
  );
}
