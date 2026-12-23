import Search from "@/app/(main)/gallery/components/search-bar";
import SearchBarSkeleton from "@/app/components/skelletons/search-bar";
import { ReactNode } from "react";


export  function CreateButton({children,disabled}: {children: ReactNode, disabled:boolean}){
    return (<button disabled={disabled}>{children}</button>);
}


export default function CatalogToolbar({loading=false, action, placeholder}:{loading?:boolean, action: React.ReactNode, placeholder:string}){
    return (
    <div className="flex items-center justify-between gap-4">
      {loading
        ? <SearchBarSkeleton />
        : <Search placeholder={placeholder} />
      }

      {action}
    </div>
  );    

}