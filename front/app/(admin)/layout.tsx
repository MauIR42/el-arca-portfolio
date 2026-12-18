import { ReactNode, Suspense } from "react";
import { requirePermission } from "../lib/authorization";
import { PERMISSIONS } from "@el-arca/shared/permissions";
import CatalogBar from "./admin/components/catalog-bar";

async function AdminGuard({ children }: { children: ReactNode }) {
  const user = await requirePermission(PERMISSIONS.ADMIN.READ);

  return (<>{children}</>);
}


export default function AdminLayout({ children }: { children: ReactNode }) {

    return (
    <div className="flex flex-1 bg-gradient-to-br from-[#FFF5F7] via-[#FFF8E7] to-[#F0F4FF]">
        <Suspense fallback={<div>Verificando acceso...</div>}>
        <AdminGuard>
            <CatalogBar className={"w-1/5"}></CatalogBar>
            <div className="w-4/5">
                {children}
            </div>
            
        </AdminGuard>
        </Suspense>
    </div>)

}