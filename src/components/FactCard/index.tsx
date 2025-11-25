import React from "react";

type FactCardProps = {
    value: string;
    children?: React.ReactNode;
    showPlus?: boolean;
    circleColor?: string;

};

export const FactCard: React.FC<FactCardProps> = ({
                                                      value,
                                                      children,
                                                      showPlus = false,
                                                      circleColor = "border-2 border-[#ba955b]",

                                                  }) => {
    return (
        <div className="bg-[#353532]  p-4 shadow  flex  items-center  gap-5 m-auto  ">
            <div className={`relative w-30 h-30 rounded-full flex items-center justify-center flex-col ${circleColor}`}>
                <span className={`text-[40px] font-bold `}>{value}</span>
                {showPlus && (
                    <span className={`absolute top-0 right-[-10]  text-5xl font-bold text-[#ba955b]`}>+</span>
                )}
                {!showPlus && <span className="flex flex-col text-xl font-bold text-[#ba955b]">млрд</span>}
            </div>
            <div className=" text-xl  flex flex-col items-center justify-center">{children}</div>
        </div>
    );
};
