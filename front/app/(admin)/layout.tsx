import { ReactNode, Suspense } from "react";
import { requirePermission } from "../lib/authorization";
import { PERMISSIONS } from "@el-arca/shared/permissions";
import CatalogBar from "./admin/components/catalog-bar";
import AdminHader from "./admin/components/admin-header";

async function AdminGuard({ children }: { children: ReactNode }) {
  const user = await requirePermission(PERMISSIONS.ADMIN.READ);

  return (<>{children}</>);
}


export default function AdminLayout({ children }: { children: ReactNode }) {

    return (
    <div className="flex min-w-0 flex-1 flex-col md:flex-row bg-gradient-to-br from-[#FFF5F7] via-[#FFF8E7] to-[#F0F4FF]">
        <Suspense fallback={<div>Verificando acceso...</div>}>
        <AdminGuard>
            <CatalogBar className="w-full md:w-48 md:shrink-0 xl:w-1/6" />
            <div className="flex min-w-0 flex-1 flex-col">
                <AdminHader></AdminHader>
                <div className="min-w-0 grow">
                    {children}
                </div>
            </div>
            
        </AdminGuard>
        </Suspense>
    </div>)

}
