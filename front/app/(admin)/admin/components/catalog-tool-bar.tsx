
import Search from "@/app/(main)/gallery/components/search-bar";
import SearchBarSkeleton from "@/app/components/skelletons/search-bar";
import { FormComponentProps } from "@/app/types/component-prop";


export default function CatalogToolbar<T>({loading=false, placeholder, children}:{loading?:boolean, 
  placeholder:string, formComponent?: React.ComponentType<FormComponentProps<T>>, children: React.ReactNode}){
    
    return (
    <div className="flex items-center justify-between gap-4">
      {loading
        ? <SearchBarSkeleton />
        : <Search placeholder={placeholder} />
      }
      {children}
    </div>
  );    

}