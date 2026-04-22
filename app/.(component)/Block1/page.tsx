"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

const slides = [
  { src: "/photo1B1.png", alt: "Промо с пиццей" },
  { src: "/photo2B1.png", alt: "Промо fibo на желтом фоне" },
  { src: "/photo3B1.png", alt: "Промо fibo на темном фоне" },
  { src: "/photo4B1.png", alt: "Промо акции" },
];

export default function Block1() {
  const [activeIndex, setActiveIndex] = useState(1);

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % slides.length);
  };

  const orderedSlides = useMemo(
    () => [
      slides[(activeIndex - 1 + slides.length) % slides.length],
      slides[activeIndex],
      slides[(activeIndex + 1) % slides.length],
      slides[(activeIndex + 2) % slides.length],
    ],
    [activeIndex]
  );

  return (
    <section className="flex w-full justify-center overflow-hidden py-6 md:py-8">
      <div className="md:hidden">
        <div className="relative overflow-hidden rounded-[13px] ">
          <div className="relative aspect-[588/360] w-full rounded-[13px]">
            <Image
              src={slides[activeIndex].src}
              alt={slides[activeIndex].alt}
              fill
              priority
              sizes="100vw"
              className="rounded-[13px] object-cover"
            />
          </div>
          <button
            type="button"
            aria-label="Предыдущий слайд"
            onClick={showPrevious}
            className="absolute top-1/2 left-3 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#ffcb05] text-black shadow-[0_10px_24px_rgba(0,0,0,0.28)]"
          >
            <ChevronLeft className="size-5" strokeWidth={2.5} />
          </button>
          <button
            type="button"
            aria-label="Следующий слайд"
            onClick={showNext}
            className="absolute top-1/2 right-3 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#ffcb05] text-black shadow-[0_10px_24px_rgba(0,0,0,0.28)]"
          >
            <ChevronRight className="size-5" strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <div className="hidden h-[330px] w-screen items-center justify-center gap-[24px] overflow-hidden px-3 md:flex">
        {orderedSlides.map((slide, index) => {
          const isActive = index === 1 || index === 2;
          const showLeftArrow = index === 0;
          const showRightArrow = index === 3;
          const cardWidth =
            index === 1
              ? "36vw"
              : index === 2
                ? "34vw"
                : "19vw";

          return (
            <article
              key={`${slide.src}-${index}`}
              className="relative h-[300px] shrink-0 overflow-visible transition-all duration-500"
              style={{ width: cardWidth }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[13px]">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={index < 2}
                  sizes={index >= 1 ? "40vw" : "20vw"}
                  className={`object-cover ${
                    index === 0
                      ? "object-[24%_center]"
                      : index === 3
                        ? "object-[72%_center]"
                        : "object-center"
                  }`}
                />

                {!isActive ? (
                  <div className="pointer-events-none absolute inset-0 rounded-[13px] bg-white/68" />
                ) : null}
              </div>

              {showLeftArrow ? (
                <button
                  type="button"
                  aria-label="Предыдущий слайд"
                  onClick={showPrevious}
                  className="absolute top-1/2 right-[-18px] z-10 flex h-[54px] w-[54px] -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-[#ffcb05] text-black shadow-[0_12px_28px_rgba(0,0,0,0.35)]"
                >
                  <ChevronLeft className="size-[28px]" strokeWidth={3.2} />
                </button>
              ) : null}

              {showRightArrow ? (
                <button
                  type="button"
                  aria-label="Следующий слайд"
                  onClick={showNext}
                  className="absolute top-1/2 left-[-18px] z-10 flex h-[54px] w-[54px] -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-[#ffcb05] text-black shadow-[0_12px_28px_rgba(0,0,0,0.35)]"
                >
                  <ChevronRight className="size-[28px]" strokeWidth={3.2} />
                </button>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
 
