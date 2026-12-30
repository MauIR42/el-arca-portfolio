import Link from "next/link";
import { ProductForm } from "../components/product-form";
import { Suspense } from "react";
import { getGalleryFilters } from "@/app/lib/catalog-api";
import { getCategories } from "@/app/lib/category-api";
import { getTags } from "@/app/lib/tag-api";
import { get } from "@/app/lib/common-api";

export async function FormLoader(){
    let [categories,tags, materials] = await Promise.all([getCategories(), getTags(), get("material")]);
    return <ProductForm materials={materials} categories={categories} tags={tags}></ProductForm>
}


export default function main(){
    return (<>
        <div className="flex w-full h-full min-w-0 flex-col gap-4 p-3 text-black sm:p-6 lg:p-10">
            <div className="flex  gap-2 items-center">
                <Link href="/admin/product"><h1 className="text-xl font-bold">Productos</h1></Link>
                <p>-{'>'}</p>
                <h2 className="text-lg font-bold"> Nuevo</h2>
            </div>
            <Suspense fallback={<p>cargando el form...</p>}>
                <FormLoader></FormLoader>
            </Suspense>
        </div>
    </>)
}