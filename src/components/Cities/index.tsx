import Image from 'next/image'
import  Map  from "../../app/public/map.png.webp"
import {FactCard} from "@/components/FactCard";

export const Cities = () => {
    return (
        <div className="m-auto">
            <Image
                className="m-auto"
                src={Map}
                alt={"map"}
                width={1200}
                height={500}
            />
            <section className="grid grid-cols-3 w-3/4 p-2 mt-20 mp-auto ml-auto mr-auto ">
                <FactCard value={"4"} showPlus={true}>опыт в открытии и<br/> управлении ПВЗ </FactCard>
                <FactCard value={"450"} showPlus={true}>в 100 + городах России<br/> и странах СНГ</FactCard>
                <FactCard value={"220"}>суммарный месячный<br/> оборот ПВЗ наших<br/> партнёров</FactCard>
            </section>

        </div>
    )
}