'use client';
import { useOrderDraft } from "@/app/context/order-context";
import Image from "next/image";




export default function WhislistSummary(){
    const {items, toggleProduct} = useOrderDraft();
    return (
        <div>
            <div className="flex items-center">
                <h3 className="font-bold text-2xl text-gray-900"> Tu lista de deseados </h3>
                <p className="text-gray-500 text-sm ml-auto">{items.length} productos</p>
            </div>
            {items.length ? 
                <ul className="w-full">
                {items.map( item => {
                    let product = item.product;
                    let first = product.images[0] ?? null
                    return <li key={product.id} className="mb-2 shadow-xl rounded-lg border-gray-100 border-3 py-2 px-2">
                        <div className="flex gap-2">
                            <Image src={first.url} width={first.width} height={first.height} alt={product.name} className="size-20 shrink-0 object-contain"></Image>
                            <div className="flex flex-col gap-1">
                                <h3>{product.name}</h3>
                                <span className="text-sm bg-pinkgradientstop self-start  text-primary px-1 py-1 rounded-xl">{product.category.name}</span>
                                <p className="text-primary mb-1">${product.basePrice} mxn</p>
                            </div>
                            <button className="text-lg text-white rounded-full w-7 h-7 text-center bg-gray-300
                            self-start ml-auto justify-self-end  hover:text-pinkgradientstop hover:bg-primary cursor-pointer"
                                onClick={() =>toggleProduct(product)}>x</button>

                        </div>
                    </li>
                })}
                </ul>
                :
                <div className="flex flex-col align-center justify-center p-2 gap-2">
                    <h3 className="text-lg m-auto">Sin productos</h3>
                    <p>Agrega productos para enviar por nuestro medio de contacto.</p>
                </div>
                

            }
            
        </div>)
}