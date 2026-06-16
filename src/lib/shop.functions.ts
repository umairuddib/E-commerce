import { createServerFn } from "@tanstack/react-start";
import productsData from "@/data/products.json";
import categoriesData from "@/data/categories.json";

export type Product = (typeof productsData)[number];
export type Category = (typeof categoriesData)[number];

export const getProducts = createServerFn({ method: "GET" }).handler(async () => {
  return productsData as Product[];
});

export const getCategories = createServerFn({ method: "GET" }).handler(async () => {
  return categoriesData as Category[];
});

export const getProduct = createServerFn({ method: "GET" })
  .validator((d: { id: string }) => d)
  .handler(async ({ data }) => {
    const product = (productsData as Product[]).find((p) => p.id === data.id || p.slug === data.id);
    return product ?? null;
  });
