import Link from "next/link";
import { Suspense } from "react";
import { getCategories } from "@/app/lib/category-api";
import { getTags } from "@/app/lib/tag-api";
import { ProductForm } from "../../components/product-form";
import { get, getById } from "@/app/lib/common-api";

type Props = {
  params: Promise<{ id: string }>;
};

export async function FormLoader({ params }: Props){
    let loaded = await params;
    let [categories,tags, product, materials] = await Promise.all([getCategories(), getTags(), getById("product",parseInt(loaded.id)), get("material")]);
    // console.log(product);

    return <ProductForm data={product} categories={categories} tags={tags} materials={materials}></ProductForm>
}

export default function main({ params }: Props){
    return (<>
        <div className="flex w-full h-full min-w-0 flex-col gap-4 p-3 text-black sm:p-6 lg:p-10">
            <div className="flex  gap-2 items-center">
                <Link href="/admin/product"><h1 className="text-xl font-bold">Productos</h1></Link>
                <p>-{'>'}</p>
                <h2 className="text-lg font-bold"> Editar </h2>
            </div>
            <Suspense fallback={<p>cargando el form...</p>}>
                <FormLoader params={params}></FormLoader>
            </Suspense>
        </div>
    </>)
}