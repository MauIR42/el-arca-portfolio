'use client';

import { createContext, useContext, useEffect, useState } from "react";
import type { Product } from "@el-arca/shared/types/product";

export type OrderDraftItem = {
  product: Product;
  quantity: number;
};

type OrderContextValue = {
  items: OrderDraftItem[];
  isSelected: (productId: number) => boolean;
  toggleProduct: (product: Product) => void;
  removeProduct: (productId: number) => void;
  clearOrder: () => void;
};

const STORAGE_KEY = "el-arca-order-draft";
const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<OrderDraftItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // 1. Load after mount (avoids SSR hydration mismatch)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setItems(JSON.parse(saved));
    } finally {
      setHydrated(true);
    }
  }, []);

  // 2. Persist changes after hydration
  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const isSelected = (productId: number) =>
    items.some((item) => item.product.id === productId);

  const toggleProduct = (product: Product) => {
    setItems((prev) =>
      prev.some((item) => item.product.id === product.id)
        ? prev.filter((item) => item.product.id !== product.id)
        : [...prev, { product, quantity: product.minimumQuantity || 1 }]
    );
  };

  const removeProduct = (productId: number) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearOrder = () => setItems([]);

  return (
    <OrderContext
      value={{ items, isSelected, toggleProduct, removeProduct, clearOrder }}
    >
      {children}
    </OrderContext>
  );
}

export function useOrderDraft() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrderDraft must be used inside OrderProvider");
  return ctx;
}