'use client';
import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";


export function IconLink({children, text, lref}: {children: React.ReactNode, text:string, lref:string}){
    const pathname = usePathname();
    console.log(pathname);
    let refStr = `/admin/${lref}`;
    console.log(refStr);
    return (<Link href={refStr} className={clsx({"text-primary": pathname == refStr},"flex items-center justify-start w-full gap-4 px-3 py-2 cursor-pointer hover:bg-gray-100 text-gray-400")}>
            {children}
        <p className={clsx({"text-primary": pathname == refStr},"text-gray-500 text-sm ")}>{text}</p>
    </Link>)
}