import { hasPermissions } from "@/app/lib/authorization";
import { CiShoppingTag } from "react-icons/ci";
import { TbUser } from "react-icons/tb";
import { GiWoodBeam } from "react-icons/gi";
import { MdCategory } from "react-icons/md";
import Image from "next/image";
import { IconLink } from "./icon-link";
import { SiMaterialdesignicons } from "react-icons/si";



export default async function CatalogBar({className}: {className: string}){
    const allCatalogs = [
        'tag',
        'category',
        'product',
        'user',
        'material'
    ];
    const catalogs = await hasPermissions(allCatalogs, 'read');
    return <aside className={className + " bg-white p-5 px-3"}>
        <div className="relative w-full h-20 border-b-2 border-primary">
            <Image
            src="/logo/logo-text-alt.svg"
            alt=""
            fill
            />
        </div>
        <div className="mt-3 grid grid-cols-2 md:mt-5 md:grid-cols-1">
            {catalogs.includes("tag") && <IconLink lref="tag" text="Etiquetas"><CiShoppingTag className=" w-6 h-6  " ></CiShoppingTag></IconLink>}
            {catalogs.includes("category") && <IconLink lref="category" text="Categorias"><MdCategory className=" w-6 h-6  " ></MdCategory></IconLink>}
            {catalogs.includes("product") && <IconLink lref="product" text="Productos"><GiWoodBeam className=" w-6 h-6  " ></GiWoodBeam></IconLink>}
            {catalogs.includes("user") && <IconLink lref="user" text="Usuarios"><TbUser className=" w-6 h-6  " ></TbUser></IconLink>}
            {catalogs.includes("material") && <IconLink lref="material" text="Materiales"><SiMaterialdesignicons className=" w-6 h-6  " ></SiMaterialdesignicons></IconLink>}
        </div>
        
    </aside>
}
