import { hasPermissions } from "@/app/lib/authorization";
import Link from "next/link";
import { CiShoppingTag } from "react-icons/ci";
import { TbUser } from "react-icons/tb";
import { GiWoodBeam } from "react-icons/gi";
import { MdCategory } from "react-icons/md";
import Image from "next/image";

export function CatalogItem({children, text, lref}: {children: React.ReactNode, text:string, lref:string}){
    return (<Link href={`/admin/${lref}`} className="flex items-center justify-start w-full gap-4 px-3 py-2 cursor-pointer hover:bg-gray-100">
        {/* <div className="w-8 h-4 text-gray-400"> */}
            {children}
        {/* </div> */}
        <p className=" text-gray-500 text-sm ">{text}</p>
    </Link>)
}

export default async function CatalogBar({className}: {className: string}){
    const allCatalogs = [
        'tag',
        'category',
        'product',
        'user'
    ];
    const catalogs = await hasPermissions(allCatalogs, 'read');
    console.log(catalogs)
    return <aside className={className + " bg-white p-5 px-3"}>
        <div className="relative w-full h-20 border-b-2 border-primary">
            <Image
            src="/logo/logo-text-alt.svg"
            alt=""
            fill
            />
        </div>
        <div className="mt-5">
            {catalogs.includes("tag") && <CatalogItem lref="tag" text="Etiquetas"><CiShoppingTag className=" w-6 h-6 text-gray-400 " ></CiShoppingTag></CatalogItem>}
            {catalogs.includes("category") && <CatalogItem lref="category" text="Categorias"><MdCategory className=" w-6 h-6 text-gray-400 " ></MdCategory></CatalogItem>}
            {catalogs.includes("product") && <CatalogItem lref="product" text="Productos"><GiWoodBeam className=" w-6 h-6 text-gray-400 " ></GiWoodBeam></CatalogItem>}
            {catalogs.includes("user") && <CatalogItem lref="user" text="Usuarios"><TbUser className=" w-6 h-6 text-gray-400 " ></TbUser></CatalogItem>}
        </div>
        
    </aside>
}