import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Edit2, Plus, Search, Trash2, X } from "lucide-react";
import { loadProducts, loadCategories, saveProducts, useLocal } from "@/lib/admin-store";
import type { Product } from "@/lib/shop.functions";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/products")({ component: AdminProducts });

const blank = (): Product => ({
  id: "p_" + Math.random().toString(36).slice(2, 8),
  name: "", slug: "", category: "audio", price: 0, originalPrice: 0, rating: 4.5, reviewsCount: 0, stock: 0,
  featured: false, trending: false, description: "", image: "", images: [], tags: [], colors: [],
});

function AdminProducts() {
  const [products, setProducts] = useLocal(loadProducts, saveProducts);
  const cats = loadCategories();
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Product | null>(null);

  const list = products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));

  const save = (p: Product) => {
    setProducts((prev) => prev.some((x) => x.id === p.id) ? prev.map((x) => x.id === p.id ? p : x) : [p, ...prev]);
    setEditing(null); toast.success("Product saved");
  };
  const del = (id: string) => {
    if (!confirm("Delete this product?")) return;
    setProducts((p) => p.filter((x) => x.id !== id)); toast.success("Product deleted");
  };

  return (
    <div className="space-y-6">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
        <div className="min-w-0">
          <h1 className="text-3xl font-display font-bold truncate">Products</h1>
          <p className="text-sm text-muted-foreground">{products.length} total</p>
        </div>
        <button onClick={() => setEditing(blank())} className="btn-glow inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold"><Plus className="h-4 w-4" /> Add product</button>
      </header>

      <div className="glass rounded-2xl p-2 flex items-center gap-2">
        <Search className="h-4 w-4 text-muted-foreground ml-2" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..." className="bg-transparent flex-1 outline-none text-sm py-1" />
      </div>

      <div className="glass rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase tracking-wider text-muted-foreground bg-background/30">
              <tr><th className="py-3 px-4">Product</th><th>Category</th><th>Price</th><th>Stock</th><th className="text-right pr-4">Actions</th></tr>
            </thead>
            <tbody>
              {list.map((p) => (
                <tr key={p.id} className="border-t border-border/40">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      {p.image && <img src={p.image} alt={p.name} className="h-10 w-10 rounded-lg object-cover" />}
                      <div className="font-medium line-clamp-1">{p.name || "(unnamed)"}</div>
                    </div>
                  </td>
                  <td>{p.category}</td>
                  <td>${p.price}</td>
                  <td>{p.stock}</td>
                  <td className="text-right pr-4">
                    <button onClick={() => setEditing(p)} className="p-2 rounded-lg hover:bg-accent" aria-label="Edit"><Edit2 className="h-4 w-4" /></button>
                    <button onClick={() => del(p.id)} className="p-2 rounded-lg hover:bg-destructive/10 text-destructive" aria-label="Delete"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editing && <ProductModal product={editing} cats={cats} onSave={save} onClose={() => setEditing(null)} />}
    </div>
  );
}

function ProductModal({ product, cats, onSave, onClose }: { product: Product; cats: any[]; onSave: (p: Product) => void; onClose: () => void }) {
  const [p, setP] = useState<Product>(product);
  const set = (k: keyof Product, v: any) => setP((prev) => ({ ...prev, [k]: v }));

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="glass-strong rounded-3xl w-full max-w-2xl p-6 my-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">{products_have(p) ? "Edit" : "Add"} product</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-accent"><X className="h-4 w-4" /></button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Input label="Name" value={p.name} onChange={(v) => set("name", v)} className="sm:col-span-2" />
          <Input label="Slug" value={p.slug} onChange={(v) => set("slug", v)} />
          <Select label="Category" value={p.category} options={cats.map((c) => ({ value: c.slug, label: c.name }))} onChange={(v) => set("category", v)} />
          <Input label="Price" type="number" value={p.price} onChange={(v) => set("price", Number(v))} />
          <Input label="Original price" type="number" value={p.originalPrice} onChange={(v) => set("originalPrice", Number(v))} />
          <Input label="Stock" type="number" value={p.stock} onChange={(v) => set("stock", Number(v))} />
          <Input label="Rating" type="number" value={p.rating} onChange={(v) => set("rating", Number(v))} />
          <Input label="Image URL" value={p.image} onChange={(v) => set("image", v)} className="sm:col-span-2" />
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Description</label>
            <textarea value={p.description} onChange={(e) => set("description", e.target.value)} rows={3} className="mt-1 w-full glass rounded-xl px-3 py-2 outline-none bg-transparent text-sm focus:ring-2 ring-primary" />
          </div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={p.featured} onChange={(e) => set("featured", e.target.checked)} /> Featured</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={p.trending} onChange={(e) => set("trending", e.target.checked)} /> Trending</label>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button onClick={onClose} className="rounded-full px-5 py-2.5 glass">Cancel</button>
          <button onClick={() => { if (!p.name) return toast.error("Name required"); if (!p.slug) p.slug = p.name.toLowerCase().replace(/\s+/g, "-"); if (!p.image) p.image = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"; if (p.images.length === 0) p.images = [p.image]; onSave(p); }} className="btn-glow rounded-full px-5 py-2.5 font-semibold">Save product</button>
        </div>
      </div>
    </div>
  );
}

function products_have(_: Product) { return true; } // just shows "Edit"

function Input({ label, value, onChange, type = "text", className = "" }: { label: string; value: any; onChange: (v: string) => void; type?: string; className?: string }) {
  return (
    <div className={className}>
      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full glass rounded-xl px-3 py-2 outline-none bg-transparent text-sm focus:ring-2 ring-primary" />
    </div>
  );
}
function Select({ label, value, options, onChange }: { label: string; value: string; options: { value: string; label: string }[]; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full glass rounded-xl px-3 py-2 outline-none bg-transparent text-sm">
        {options.map((o) => <option key={o.value} value={o.value} className="bg-background">{o.label}</option>)}
      </select>
    </div>
  );
}
