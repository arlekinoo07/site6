import Image from "next/image"

const deliverySteps = [
  {
    icon: "/img1.png",
    text: "Принимаем заказ онлайн и подтверждаем детали за несколько минут.",
  },
  {
    icon: "/img2.png",
    text: "Готовим блюда только после оформления, чтобы всё приехало свежим.",
  },
  {
    icon: "/img3.png",
    text: "Передаем заказ курьеру и отправляем удобным для вас способом.",
  },
  {
    icon: "/img4.png",
    text: "Привозим горячим, а самовывоз собираем точно ко времени.",
  },
];

export default function Block5(){
    return(
        <section className="mt-16 bg-[#E3ECF5] py-16">
            <div className="mx-auto flex w-full max-w-[1240px] flex-col items-center gap-10 px-4 sm:px-6 lg:px-8">
                <p className="text-center text-[30px] font-bold text-[#F7D22D] sm:text-[36px]">Оплата и доставка</p>

                <div className="grid w-full gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {deliverySteps.map((step) => (
                        <div key={step.icon} className="flex flex-col items-center gap-4 text-center">
                            <div className="flex h-[77px] w-[77px] items-center justify-center rounded-full bg-white shadow-[0_12px_30px_rgba(35,31,32,0.08)]">
                                <Image src={step.icon} alt="" priority width={44} height={44}></Image>
                            </div>
                            <div className="flex min-h-[124px] items-center justify-center rounded-[18px] bg-white px-5 py-6 shadow-[0_16px_40px_rgba(35,31,32,0.08)]">
                                <p className="text-[14px] leading-6 font-bold text-[#231F20]">{step.text}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="w-full overflow-hidden rounded-[28px] shadow-[0_18px_48px_rgba(35,31,32,0.12)]">
                    <Image
                      src="/map.png"
                      alt="Карта доставки"
                      priority
                      width={1110}
                      height={322}
                      className="h-auto w-full"
                    />
                </div>
            </div>
        </section>
    )
}
