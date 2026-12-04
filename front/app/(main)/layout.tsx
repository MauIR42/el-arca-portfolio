import type { ReactNode } from "react";
import MainNav from "../components/layout/main-nav";
import { Footer } from "../components/layout/footer";
import { OrderProvider } from "../context/order-context";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <OrderProvider>
        <MainNav />
        <main className="flex-1">{children}</main>
      </OrderProvider>
      <Footer />
    </>
  );
}