import Image from "next/image";
import Photo from "../../../app/public/photo.png.webp"
import Lamp from "../../../app/public/lamp.png.webp"
import Rocket from "../../../app/public/fasstart.png.webp"
import Shield from "../../../app/public/rost.png.webp"
import Brelock from "../../../app/public/reklama.png.webp"
import Grow from "../../../app/public/grow.png.webp"
import {Button} from "@/components/Button";

export const WhyPvz = () => {
    return (
        <div className="text-white m-auto  flex flex-col items-center justify-between ">
            <div className=" ">
               <div className="">
                   <h1 className="text-5xl w-100 m-auto">ПОЧЕМУ ПВЗ ?</h1>
               </div>
                <div className="grid grid-cols-3 gap-20 text-xl pt-15">
                    <div className="flex gap-6">
                        <Image src={Photo} alt={"photo"}  />
                        <p>
                            Высокодоходная ниша<br/>
                            бизнеса для<br/>
                            инвестирования
                        </p>
                    </div>
                    <div className="flex gap-6">
                        <Image src={Lamp} alt={"photo"}/>
                        <p>
                            Бизнес, не требующий<br/>
                            специальных навыков и<br/>
                            опыта
                        </p>
                    </div>
                    <div className="flex gap-6">
                        <Image src={Rocket} alt={"photo"}/>
                        <p>
                            Высокодоходная ниша<br/>
                            бизнеса для<br/>
                            инвестирования
                        </p>
                    </div>
                    <div className="flex gap-6">
                        <Image src={Shield} alt={"photo"}/>
                        <p>
                            Высокодоходная ниша<br/>
                            бизнеса для<br/>
                            инвестирования
                        </p>
                    </div>
                    <div className="flex gap-6">
                        <Image src={Brelock} alt={"photo"}/>
                        <p>
                            Высокодоходная ниша<br/>
                            бизнеса для<br/>
                            инвестирования
                        </p>
                    </div>
                    <div className="flex gap-6">
                        <Image src={Grow} alt={"photo"}/>
                        <p>
                            Высокодоходная ниша<br/>
                            бизнеса для<br/>
                            инвестирования
                        </p>
                    </div>

                </div>
                <p className="border-b-amber-300 border-b-2 pt-15 "></p>

                <div className="flex items-center justify-between ">
                    <div className=" ">
                        <h2 className="text-[30px] text-[#ba955b]">ОТКРЫТИЕ ПВЗ</h2>
                        <p className="text-xl">от 7 дней до 8 недель</p>
                    </div>
                    <div>
                        <h2 className="text-[30px] text-[#ba955b]">ОКУПАЕМОСТЬ</h2>
                        <p className='text-xl'>от 8 до 14 месяцев</p>
                    </div>
                    <div>
                        <h2 className="text-[30px] text-[#ba955b]">ЧИСТАЯ ПРИБЫЛЬ</h2>
                        <p className="text-xl">средняя чистая прибыль<br/>
                            1 ПВЗ 80 000 руб.\мес.
                        </p>
                    </div>
                </div>
                <div className="flex justify-center pt-10">
                    <Button children={"ХОЧУ ОТКРЫТЬ СВОЙ ПВЗ"} variant={"radius"}/>
                </div>
            </div>
        </div>
    )
}