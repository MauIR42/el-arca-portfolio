  "use client";

import {
  useRouter,
  usePathname,
  useSearchParams,
} from "next/navigation";

export function useTableSorting() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  let sort = searchParams.get("sort");
  let direction = searchParams.get("direction") ?? "asc";

  function toggleSort(column: string) {

    const params = new URLSearchParams(searchParams);

    const nextDirection =
      sort === column && direction === "asc" ? "desc" : "asc";
    if(sort === column && direction == 'desc'){
        sort = null;
        direction = "asc";
        console.log("restart");
        console.log(params);
        params.delete("sort");
        params.delete("direction");
    }
    else{
      params.set("sort", column);
      params.set("direction", nextDirection);

    }
    

    params.set("page", "1");

    router.replace(`${pathname}?${params.toString()}`, {
      scroll: false,
    });
  }

  return { sort, direction, toggleSort };
}