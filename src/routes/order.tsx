import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Package } from "lucide-react";
import type { CartItem } from "@/context/CartContext";

type Order = { id: string; items: CartItem[]; total: number; date: string; status: string };

export const Route = createFileRoute("/order")({
  head: () => ({ meta: [{ title: "Orders — Nebula" }] }),
  component: Orders,
});

function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => {
    try { setOrders(JSON.parse(localStorage.getItem("orders") || "[]")); } catch {}
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
      <h1 className="text-3xl sm:text-4xl font-display font-bold">Order history</h1>
      {orders.length === 0 ? (
        <div className="glass rounded-3xl p-12 text-center mt-8">
          <Package className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-xl font-semibold">No orders yet</h3>
          <Link to="/shop" className="btn-glow mt-6 inline-flex rounded-full px-6 py-3 font-semibold">Start shopping</Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="glass rounded-2xl p-5">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 sm:flex sm:justify-between items-start">
                <div className="min-w-0">
                  <div className="font-mono text-sm text-muted-foreground">{o.id}</div>
                  <div className="font-semibold">{new Date(o.date).toLocaleString()}</div>
                  <div className="mt-1 inline-flex rounded-full bg-success/15 text-success px-2.5 py-0.5 text-xs font-semibold">{o.status}</div>
                </div>
                <div className="text-right shrink-0"><div className="text-2xl font-bold">${o.total.toFixed(2)}</div><div className="text-xs text-muted-foreground">{o.items.length} item{o.items.length === 1 ? "" : "s"}</div></div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {o.items.slice(0, 6).map((i) => (
                  <img key={i.product.id} src={i.product.image} alt={i.product.name} title={i.product.name} className="h-14 w-14 rounded-xl object-cover" />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
