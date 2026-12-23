import AccountMenu from "@/app/components/layout/account-menu";
import { FloatingMenu } from "@/app/components/ui/floatingMenu";
import Link from "next/link";
import { Suspense } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import { TbUser } from "react-icons/tb";


export default function AdminHader(){
    return (<>
        <div className="flex bg-white w-full">
            <nav className="flex justify-between w-full items-center px-4 py-2">
                <Link href="/gallery" className="text-primary"><IoIosArrowRoundBack size={38} className="inline color-white"></IoIosArrowRoundBack>Regresar a la galería</Link>
                <FloatingMenu trigger={<TbUser className="bg-softpink rounded-full h-7 w-7 px-1  text-2xl text-primary transition-colors hover:text-white hover:bg-primary" />}>
                    <Suspense fallback={<div>hola</div>}>
                        <AccountMenu section="admin"></AccountMenu>
                    </Suspense>
                </FloatingMenu>
            </nav>
        </div>
        
    </>)
}