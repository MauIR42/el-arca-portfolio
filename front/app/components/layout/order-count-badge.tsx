'use client'
import { useOrderDraft } from "@/app/context/order-context";

export function OrderBadgeCount(){
    const {items} = useOrderDraft();

    return (<>
        {items.length > 0 && 
            <span className="ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-medium text-white">
                {items.length}
            </span>
        }
    </>)

}