import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/settings")({ component: Settings });

function Settings() {
  const { theme, toggle } = useTheme();
  const [store, setStore] = useState({ name: "Nebula", email: "hello@nebula.shop", currency: "USD", taxRate: 8, shippingFree: 99 });

  return (
    <div className="space-y-6 max-w-3xl">
      <header><h1 className="text-3xl font-display font-bold">Settings</h1><p className="text-sm text-muted-foreground">Configure your store</p></header>

      <section className="glass rounded-3xl p-6 space-y-4">
        <h2 className="font-semibold">Store</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {(["name", "email", "currency"] as const).map((k) => (
            <div key={k}>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{k}</label>
              <input value={(store as any)[k]} onChange={(e) => setStore({ ...store, [k]: e.target.value })} className="mt-1 w-full glass rounded-xl px-3 py-2 outline-none bg-transparent text-sm focus:ring-2 ring-primary" />
            </div>
          ))}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tax %</label>
            <input type="number" value={store.taxRate} onChange={(e) => setStore({ ...store, taxRate: Number(e.target.value) })} className="mt-1 w-full glass rounded-xl px-3 py-2 outline-none bg-transparent text-sm focus:ring-2 ring-primary" />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Free shipping over $</label>
            <input type="number" value={store.shippingFree} onChange={(e) => setStore({ ...store, shippingFree: Number(e.target.value) })} className="mt-1 w-full glass rounded-xl px-3 py-2 outline-none bg-transparent text-sm focus:ring-2 ring-primary" />
          </div>
        </div>
      </section>

      <section className="glass rounded-3xl p-6 flex items-center justify-between">
        <div>
          <h2 className="font-semibold">Appearance</h2>
          <p className="text-sm text-muted-foreground">Currently: {theme}</p>
        </div>
        <button onClick={toggle} className="glass rounded-full px-5 py-2.5 text-sm font-semibold">Toggle theme</button>
      </section>

      <button onClick={() => toast.success("Settings saved (demo)")} className="btn-glow rounded-full px-6 py-3 font-semibold">Save changes</button>
    </div>
  );
}
