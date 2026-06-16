import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Product } from "@/lib/shop.functions";

type Ctx = {
  items: Product[];
  toggle: (p: Product) => void;
  has: (id: string) => boolean;
  remove: (id: string) => void;
};
const C = createContext<Ctx | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);
  useEffect(() => {
    if (typeof window === "undefined") return;
    try { const raw = localStorage.getItem("wishlist"); if (raw) setItems(JSON.parse(raw)); } catch {}
  }, []);
  useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem("wishlist", JSON.stringify(items));
  }, [items]);

  const value = useMemo<Ctx>(() => ({
    items,
    has: (id) => items.some((p) => p.id === id),
    toggle: (p) => setItems((prev) => prev.some((x) => x.id === p.id) ? prev.filter((x) => x.id !== p.id) : [...prev, p]),
    remove: (id) => setItems((prev) => prev.filter((p) => p.id !== id)),
  }), [items]);

  return <C.Provider value={value}>{children}</C.Provider>;
}
export const useWishlist = () => {
  const c = useContext(C); if (!c) throw new Error("useWishlist outside provider"); return c;
};
