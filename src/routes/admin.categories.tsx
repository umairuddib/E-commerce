import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Edit2, Plus, Trash2, X } from "lucide-react";
import { loadCategories, saveCategories, useLocal } from "@/lib/admin-store";
import type { Category } from "@/lib/shop.functions";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/categories")({ component: AdminCategories });

const blank = (): Category => ({ id: "c_" + Math.random().toString(36).slice(2, 8), name: "", slug: "", icon: "Tag", description: "", image: "" });

function AdminCategories() {
  const [cats, setCats] = useLocal(loadCategories, saveCategories);
  const [editing, setEditing] = useState<Category | null>(null);

  const save = (c: Category) => { setCats((prev) => prev.some((x) => x.id === c.id) ? prev.map((x) => x.id === c.id ? c : x) : [...prev, c]); setEditing(null); toast.success("Category saved"); };
  const del = (id: string) => { if (!confirm("Delete category?")) return; setCats((p) => p.filter((c) => c.id !== id)); toast.success("Deleted"); };

  return (
    <div className="space-y-6">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
        <div className="min-w-0"><h1 className="text-3xl font-display font-bold truncate">Categories</h1><p className="text-sm text-muted-foreground">{cats.length} total</p></div>
        <button onClick={() => setEditing(blank())} className="btn-glow inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold"><Plus className="h-4 w-4" /> Add category</button>
      </header>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cats.map((c) => (
          <div key={c.id} className="glass rounded-2xl overflow-hidden card-3d card-3d-hover">
            {c.image && <img src={c.image} alt={c.name} className="w-full h-32 object-cover" />}
            <div className="p-4">
              <h3 className="font-semibold">{c.name}</h3>
              <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{c.description}</p>
              <div className="mt-3 flex justify-end gap-1">
                <button onClick={() => setEditing(c)} className="p-2 rounded-lg hover:bg-accent"><Edit2 className="h-4 w-4" /></button>
                <button onClick={() => del(c.id)} className="p-2 rounded-lg hover:bg-destructive/10 text-destructive"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-sm p-4">
          <div className="glass-strong rounded-3xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Category</h2>
              <button onClick={() => setEditing(null)} className="p-2 rounded-full hover:bg-accent"><X className="h-4 w-4" /></button>
            </div>
            <div className="space-y-3">
              {(["name", "slug", "description", "image"] as const).map((k) => (
                <div key={k}>
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{k}</label>
                  <input value={(editing as any)[k]} onChange={(e) => setEditing({ ...editing, [k]: e.target.value })} className="mt-1 w-full glass rounded-xl px-3 py-2 outline-none bg-transparent text-sm focus:ring-2 ring-primary" />
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button onClick={() => setEditing(null)} className="rounded-full px-5 py-2.5 glass">Cancel</button>
              <button onClick={() => { if (!editing.name) return toast.error("Name required"); if (!editing.slug) editing.slug = editing.name.toLowerCase().replace(/\s+/g, "-"); save(editing); }} className="btn-glow rounded-full px-5 py-2.5 font-semibold">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
