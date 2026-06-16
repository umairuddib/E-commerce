import { useEffect, useState } from "react";
import type { Product, Category } from "@/lib/shop.functions";
import productsSeed from "@/data/products.json";
import categoriesSeed from "@/data/categories.json";

const KEYS = { products: "admin_products", categories: "admin_categories", users: "admin_users" };

export function loadProducts(): Product[] {
  if (typeof window === "undefined") return productsSeed as Product[];
  try { const raw = localStorage.getItem(KEYS.products); if (raw) return JSON.parse(raw); } catch {}
  return productsSeed as Product[];
}
export function saveProducts(p: Product[]) { localStorage.setItem(KEYS.products, JSON.stringify(p)); }

export function loadCategories(): Category[] {
  if (typeof window === "undefined") return categoriesSeed as Category[];
  try { const raw = localStorage.getItem(KEYS.categories); if (raw) return JSON.parse(raw); } catch {}
  return categoriesSeed as Category[];
}
export function saveCategories(c: Category[]) { localStorage.setItem(KEYS.categories, JSON.stringify(c)); }

export type AdminUser = { id: string; name: string; email: string; role: "user" | "admin"; orders: number; joined: string };
const seedUsers: AdminUser[] = [
  { id: "u1", name: "Alex Morgan", email: "alex@example.com", role: "user", orders: 8, joined: "2024-09-12" },
  { id: "u2", name: "Priya Kapoor", email: "priya@example.com", role: "user", orders: 3, joined: "2025-02-04" },
  { id: "u3", name: "Jordan Tate", email: "jordan@example.com", role: "user", orders: 12, joined: "2024-04-22" },
  { id: "u4", name: "Sam Chen", email: "sam@example.com", role: "user", orders: 1, joined: "2026-01-09" },
  { id: "u5", name: "Maya Reed", email: "maya@example.com", role: "admin", orders: 0, joined: "2023-11-01" },
];
export function loadUsers(): AdminUser[] {
  if (typeof window === "undefined") return seedUsers;
  try { const raw = localStorage.getItem(KEYS.users); if (raw) return JSON.parse(raw); } catch {}
  return seedUsers;
}
export function saveUsers(u: AdminUser[]) { localStorage.setItem(KEYS.users, JSON.stringify(u)); }

export type Order = { id: string; items: { product: Product; qty: number }[]; total: number; date: string; status: string; customer?: { name: string; email: string } };
export function loadOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem("orders") || "[]"); } catch { return []; }
}
export function saveOrders(o: Order[]) { localStorage.setItem("orders", JSON.stringify(o)); }

export function useLocal<T>(loader: () => T, saver: (v: T) => void) {
  const [value, setValue] = useState<T>(loader);
  useEffect(() => { setValue(loader()); /* eslint-disable-next-line */ }, []);
  const update = (v: T | ((p: T) => T)) => {
    setValue((prev) => {
      const next = typeof v === "function" ? (v as any)(prev) : v;
      saver(next); return next;
    });
  };
  return [value, update] as const;
}
