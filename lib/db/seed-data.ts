import type { NewProduct } from "./schema";

const bases = [
  {
    name: "Фибо Карбонара",
    category: "Паста",
    description:
      "Домашняя паста, сливочный соус, бекон, пармезан и свежемолотый перец.",
    price: 420,
    weight: "350 г",
    image: "/pizza1.png",
  },
  {
    name: "Трюфельная креветка",
    category: "Паста",
    description:
      "Феттуччине, креветки, трюфельное масло, сливки и тертый пармезан.",
    price: 560,
    weight: "360 г",
    image: "/pizza2.png",
  },
  {
    name: "Острая пепперони",
    category: "Пицца",
    description:
      "Томатный соус, моцарелла, пепперони, перец халапеньо и орегано.",
    price: 610,
    weight: "540 г",
    image: "/pizza3.png",
  },
  {
    name: "Четыре сыра",
    category: "Пицца",
    description:
      "Моцарелла, дорблю, пармезан, чеддер и сливочный соус на тонком тесте.",
    price: 590,
    weight: "520 г",
    image: "/pizza4.png",
  },
  {
    name: "Крем-суп грибной",
    category: "Супы",
    description:
      "Нежный суп с шампиньонами, сливками, луком и чесночными крутонами.",
    price: 320,
    weight: "280 г",
    image: "/pizza1.png",
  },
  {
    name: "Тирамису",
    category: "Десерты",
    description:
      "Классический итальянский десерт с маскарпоне, кофе и какао.",
    price: 290,
    weight: "150 г",
    image: "/pizza2.png",
  },
];

const variants = [
  "Классика",
  "Фирменная",
  "Домашняя",
  "Премиум",
  "Special",
];

export const seedProducts: NewProduct[] = variants.flatMap((variant, variantIndex) =>
  bases.map((base, baseIndex) => ({
    ...base,
    name: `${base.name} ${variant}`,
    price: base.price + variantIndex * 40 + baseIndex * 10,
    isNew: variantIndex === 0 && baseIndex < 4,
  }))
);
