import Image from "next/image";
import Pvz from "../../../app/public/pvz2.jpg.webp"

export const WhyWe = () => {
    return (

            <div className="flex justify-center items-center gap-40 w-full mt-30 mb-30">
                <div>
                    <h1 className="text-[50px]  mb-8.5">ПОЧЕМУ МЫ?</h1>
                    <div className="flex flex-col gap-10">
                        <p className="text-xl">Фабрика ПВЗ - профессиональная команда экспертов с<br/> успешным опытом работы по открытию и управлению ПВЗ</p>
                        <p className="text-xl">Все наши знания, опыт и усилия направлены на создание<br/> бизнеса, который будет «работать» на вас с минимальными<br/> рисками, приносить удовольствие и полупассивный доход</p>
                    </div>
                </div>
                <Image src={Pvz} alt={"pvz"}/>
            </div>

    )
}