import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { z } from "zod";
import { getProducts, getCategories } from "@/lib/shop.functions";
import { ProductCard } from "@/components/ProductCard";

const productsOpts = queryOptions({ queryKey: ["products"], queryFn: () => getProducts() });
const catsOpts = queryOptions({ queryKey: ["categories"], queryFn: () => getCategories() });

const searchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  sort: z.enum(["featured", "price-asc", "price-desc", "rating"]).optional(),
});

export const Route = createFileRoute("/shop")({
  head: () => ({ meta: [{ title: "Shop — Nebula" }, { name: "description", content: "Browse premium tech products with filters, sort and search." }] }),
  validateSearch: searchSchema,
  loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(productsOpts), context.queryClient.ensureQueryData(catsOpts)]),
  component: Shop,
});

function Shop() {
  const { data: products } = useSuspenseQuery(productsOpts);
  const { data: categories } = useSuspenseQuery(catsOpts);
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const [filtersOpen, setFiltersOpen] = useState(false);
  const [priceMax, setPriceMax] = useState(2500);
  const [localQ, setLocalQ] = useState(search.q ?? "");

  const filtered = useMemo(() => {
    let list = [...products];
    const q = (search.q ?? "").toLowerCase().trim();
    if (q) list = list.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    if (search.category) list = list.filter((p) => p.category === search.category);
    list = list.filter((p) => p.price <= priceMax);
    switch (search.sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
      default: list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [products, search, priceMax]);

  const setSearch = (patch: Record<string, any>) => navigate({ search: (prev: any) => ({ ...prev, ...patch }), replace: true });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 sm:flex sm:justify-between mb-6">
        <div className="min-w-0">
          <h1 className="text-3xl sm:text-4xl font-display font-bold truncate">Shop</h1>
          <p className="text-sm text-muted-foreground mt-1">{filtered.length} products</p>
        </div>
        <button onClick={() => setFiltersOpen((o) => !o)} className="lg:hidden inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium shrink-0">
          <SlidersHorizontal className="h-4 w-4" /> Filters
        </button>
      </header>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        {/* Filters */}
        <aside className={`${filtersOpen ? "block" : "hidden"} lg:block`}>
          <div className="glass rounded-3xl p-5 sticky top-24 space-y-6">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Search</label>
              <form className="mt-2 flex items-center glass rounded-full px-3 py-1.5 gap-2" onSubmit={(e) => { e.preventDefault(); setSearch({ q: localQ || undefined }); }}>
                <Search className="h-4 w-4 text-muted-foreground" />
                <input value={localQ} onChange={(e) => setLocalQ(e.target.value)} placeholder="Search products..." className="bg-transparent w-full text-sm outline-none" />
              </form>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Category</label>
              <div className="mt-2 space-y-1">
                <Btn active={!search.category} onClick={() => setSearch({ category: undefined })}>All</Btn>
                {categories.map((c) => (
                  <Btn key={c.id} active={search.category === c.slug} onClick={() => setSearch({ category: c.slug })}>{c.name}</Btn>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Max price · ${priceMax}</label>
              <input type="range" min={50} max={2500} step={50} value={priceMax} onChange={(e) => setPriceMax(Number(e.target.value))} className="mt-2 w-full accent-[var(--primary)]" />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Sort by</label>
              <select value={search.sort ?? "featured"} onChange={(e) => setSearch({ sort: e.target.value })} className="mt-2 w-full rounded-xl glass px-3 py-2 text-sm bg-transparent outline-none">
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to high</option>
                <option value="price-desc">Price: High to low</option>
                <option value="rating">Top rated</option>
              </select>
            </div>
            {(search.q || search.category || search.sort) && (
              <button onClick={() => { setLocalQ(""); navigate({ search: {} as any }); }} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"><X className="h-3 w-3" /> Clear filters</button>
            )}
          </div>
        </aside>

        {/* Grid */}
        <div>
          {filtered.length === 0 ? (
            <div className="glass rounded-3xl p-12 text-center">
              <h3 className="text-xl font-semibold">No products found</h3>
              <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters.</p>
            </div>
          ) : (
            <div className="grid gap-4 grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Btn({ active, children, onClick }: { active?: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button onClick={onClick} className={`w-full text-left rounded-xl px-3 py-2 text-sm transition ${active ? "bg-primary/15 text-primary font-semibold" : "hover:bg-accent text-muted-foreground"}`}>{children}</button>
  );
}
