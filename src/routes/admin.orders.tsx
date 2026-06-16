import { createFileRoute } from "@tanstack/react-router";
import { loadOrders, saveOrders, useLocal } from "@/lib/admin-store";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/orders")({ component: AdminOrders });

const STATUSES = ["Confirmed", "Processing", "Shipped", "Delivered", "Cancelled"];

function AdminOrders() {
  const [orders, setOrders] = useLocal(loadOrders, saveOrders);

  return (
    <div className="space-y-6">
      <header><h1 className="text-3xl font-display font-bold">Orders</h1><p className="text-sm text-muted-foreground">{orders.length} total orders</p></header>

      {orders.length === 0 ? (
        <div className="glass rounded-3xl p-12 text-center"><p className="text-muted-foreground">No orders yet.</p></div>
      ) : (
        <div className="glass rounded-3xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-muted-foreground bg-background/30">
                <tr><th className="py-3 px-4">ID</th><th>Date</th><th>Customer</th><th>Items</th><th>Status</th><th className="text-right pr-4">Total</th></tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-t border-border/40">
                    <td className="py-3 px-4 font-mono text-xs">{o.id}</td>
                    <td>{new Date(o.date).toLocaleDateString()}</td>
                    <td>{o.customer?.name ?? "Guest"}</td>
                    <td>{o.items.length}</td>
                    <td>
                      <select value={o.status} onChange={(e) => { setOrders((p) => p.map((x) => x.id === o.id ? { ...x, status: e.target.value } : x)); toast.success("Status updated"); }} className="glass rounded-lg px-2 py-1 text-xs bg-transparent outline-none">
                        {STATUSES.map((s) => <option key={s} value={s} className="bg-background">{s}</option>)}
                      </select>
                    </td>
                    <td className="text-right pr-4 font-semibold">${o.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
