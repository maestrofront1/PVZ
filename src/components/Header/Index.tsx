import Image from "next/image";
import Logo from "../../app/public/pvz.svg"
import Link from "next/link";
import {Button} from "@/components/Button";


export const Header = () => {

    const navItems = [
        { label: 'О НАС', href: '#about' },
        { label: 'УСЛУГИ', href: '#services' },
        { label: 'КЕЙСЫ', href: '#cases' },
        { label: 'ОТЗЫВЫ', href: '#reviews' },
        { label: 'F.A.Q.', href: '#faq' },
        { label: 'НОВОСТИ', href: '#news' },
        { label: 'КОНТАКТЫ', href: '#contacts' },
    ];


    return (

               <div className="flex justify-center  gap-15 text-white ">
                   <Link href="/">
                       <Image src={Logo} alt={"Logo"} width={100} height={50}/>
                   </Link>
                   <div className="flex  gap-15  h-[35px] ">
                       <div className="flex gap-10  list-none  text-l">
                           <nav className="flex items-center  gap-6 mt-2">
                               {navItems.map((item) => (

                                      <a
                                          key={item.label}
                                          href={item.href}
                                          className="text-foreground
                                          font-medium hover:bg-[#ba955b]
                                          hover:text-black transition-colors
                                          hover:border-2 rounded-xl border-amber-300 p-1"
                                      >
                                          {item.label}
                                      </a>


                               ))}
                           </nav>
                       </div>
                       <Button children={"ПВЗ В ЛЬГОТНЫХ РЕГИОНАХ"} variant={"primary"}/>
                   </div>
               </div>

    )
}