import type { ReactNode } from "react";
import MainNav from "../components/layout/main-nav";
import { Footer } from "../components/layout/footer";
import { OrderProvider } from "../context/order-context";
import SessionProvider from "../context/session";

export default function MainLayout({ children }: { children: ReactNode }) {
  // let initialSEssion = 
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