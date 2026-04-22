import Image from "next/image";
import { Star } from 'lucide-react';

export default function Main() {
    return (
        <div className="flex flex-col items-center w-full">
            <div className="flex justify-between items-center py-5 px-35 w-full">
                <div className="flex gap-[52px]">
                    <Image src="/logo.png" alt="Logo" width={80} height={59}/>
                    <div>
                        <div className="flex flex-col gap-3">
                            <p className="text-[17px] text-black font-semibold">Доставка пасты <span className="text-[#F7D22D]">Москва</span></p>
                            <div className="flex gap-6">
                                <div className="flex gap-3 items-center justify-center">
                                    <Image src="/ya.png" alt="Yandex" width={20} height={20} priority/>
                                    <p className="text-[13px] text-black font-bold">Яндекс еда</p>
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#FF2E65]"></div>
                                    <p className="text-[13px] text-black font-bold">4.8</p>
                                    <Star className="fill-[#FFC816] text-[#FFC816] size-4"></Star>
                                </div>
                                <div className="flex gap-3 items-center justify-center">
                                    <p className="text-[13px] black font-bold">Время доставки</p>
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#FF2E65]"></div>
                                    <p className="text-[13px] text-black font-bold">от 31 мин</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex gap-8 items-center">
                    <button className="w-[180px] h-[42px] cursor-pointer text-black text-[#696F7A] text-[14px] font-bold rounded-[28px] bg-[#F3F3F7]">Заказать звонок</button>
                    <p className="font-bold text-[26px] text-[#F7D22D]">8 499 391-84-49</p>
                </div>

            </div>
            <div className="flex gap-7">
                <div className="text-[15px] font-semibold flex gap-4 text-[#0E0C0D]">
                    <p className="cursor-pointer">Пицца</p>
                    <p className="cursor-pointer">Паста</p>
                    <p className="cursor-pointer">Супы</p>
                    <p className="cursor-pointer">Салаты</p>
                    <p className="cursor-pointer">Напитки</p>
                    <p className="cursor-pointer">Десерты</p>
                    <p className="cursor-pointer">Бакалея</p>
                    <p className="cursor-pointer">Антипасти</p>
                    <p className="cursor-pointer">Акции</p>
                    <p className="cursor-pointer">Комбо</p>
                    <p className="cursor-pointer">Контакты</p>
                </div>
                <p className="text-[16px] font-bold text-[#696F7A] cursor-pointer">Войти</p>
            </div>
        </div>
    )
}