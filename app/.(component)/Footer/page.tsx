import Image from "next/image";

export default function Main() {
    return (
        <div className="flex gap-60 items-center justify-center py-20">
            <div className="flex flex-col gap-4">
                <Image src="/logo.png" alt="logo" priority width={90} height={66}></Image>
                <div className="flex flex-col gap-8">
                    <div className="text-[16px] font-bold text-black flex gap-10">
                        <p>Калорийность и состав</p>
                        <p>Правовая информация</p>
                    </div>
                    <p className="text-[16px] font-bold text-black">Мы в соцсетях</p>
                    <div className="text-[14px] font-semibold text-[#0E0C0D] flex gap-12 whitespace-pre-line">
                        <p>ВКонтакте</p>
                        <p>Max</p>
                        <p>{`Москва ул. Проспект\n Вернадского 86В`}</p>
                    </div>
                    <p className="text-[14px] font-semibold text-[#0E0C0D]">Все права защищены © 2026</p>
                </div>
            </div>
            <div className="flex flex-col gap-8">
                <p className="text-[18px] font-bold">Остались вопросы? А мы всегда на связи:</p>
                <div className="flex flex-col gap-4">
                    <div className="flex gap-4">
                        <div className="w-[101px] h-[52px] flex items-center justify-center border-2 border-[#E3ECF5] rounded-[13px]">
                            <Image src="/wk.png" alt="wk" priority width={30} height={30}></Image>
                        </div>
                        <div className="w-[203px] h-[52px] flex items-center justify-center border-2 border-[#E3ECF5] rounded-[13px]">
                            <p className="font-bold text-[24px] text-black">@</p>
                        </div>
                        <div className="w-[101px] h-[52px] flex items-center justify-center border-2 border-[#E3ECF5] rounded-[13px]">
                            <Image src="/max.png" alt="wk" priority width={30} height={30}></Image>
                        </div>
                    </div>
                    <div className="w-[445px] h-[52px] flex items-center justify-center border-2 border-[#E3ECF5] rounded-[13px]">
                            <p className="font-bold text-[18px] text-black">Написать нам</p>
                    </div>
                </div>
                <p className="text-[30px] font-bold text-[#F7D22D]">8 499 391-84-49</p>
                <button className="w-[180px] h-[42px]  bg-[#F3F3F7] rounded-[28px]">Заказать звонок</button>
            </div>
        </div>
    )
}