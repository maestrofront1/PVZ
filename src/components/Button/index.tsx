import React from "react";

type ButtonProps = {
    children: React.ReactNode
    variant?: "primary" | "outBg" | "radius" | "radiusWhite"
}

export const Button :React.FC<ButtonProps> = ({children, variant= "primary"}) => {
    const base = "flex items-center justify-center text-sm"
    const styles = {
        primary: "rounded-xl  p-4 text-black\n" +
            "bg-[#ba955b] mt-3\n" +
            "hover:bg-black hover:text-[#ba955b]\n" +
            "hover:border-1 border-amber-300",
        outBg: "rounded-xl  p-4 text-[#ba955b] text-white ",
        radius: "rounded-full p-4 text-black bg-[#ba955b] hover:bg-black hover:text-[#ba955b] hover:border-1 border-amber-300",
        radiusWhite: "rounded-full text-white bg-[#ba955b]",
    }


    return (
        <button className={`${base} ${styles[variant]}`}>
            {children}
        </button>
    )
}
