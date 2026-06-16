import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { DollarSign, Package, ShoppingBag, Users as UsersIcon, TrendingUp } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from "recharts";
import { loadOrders, loadProducts, loadUsers } from "@/lib/admin-store";

export const Route = createFileRoute("/admin/")({
  component: Dashboard,
});

function Dashboard() {
  const orders = useMemo(() => loadOrders(), []);
  const products = useMemo(() => loadProducts(), []);
  const users = useMemo(() => loadUsers(), []);

  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const stats = [
    { I: DollarSign, l: "Revenue", v: `$${revenue.toFixed(0)}`, sub: "+12% MoM", color: "from-emerald-500/30 to-teal-500/20" },
    { I: ShoppingBag, l: "Orders", v: String(orders.length), sub: `${orders.length} placed`, color: "from-cyan-500/30 to-blue-500/20" },
    { I: Package, l: "Products", v: String(products.length), sub: "Live in store", color: "from-violet-500/30 to-fuchsia-500/20" },
    { I: UsersIcon, l: "Customers", v: String(users.length), sub: "Active accounts", color: "from-amber-500/30 to-orange-500/20" },
  ];

  // Mock 12-week sales data
  const sales = Array.from({ length: 12 }).map((_, i) => ({ week: `W${i + 1}`, sales: Math.round(800 + Math.random() * 2200 + i * 90), orders: Math.round(8 + Math.random() * 22) }));
  const byCategory = Object.entries(products.reduce<Record<string, number>>((acc, p) => { acc[p.category] = (acc[p.category] || 0) + 1; return acc; }, {})).map(([name, value]) => ({ name, value }));

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-display font-bold">Dashboard</h1>
        <p className="text-muted-foreground text-sm">Welcome back. Here's what's happening today.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ I, l, v, sub, color }) => (
          <div key={l} className={`glass rounded-2xl p-5 card-3d card-3d-hover`}>
            <div className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${color}`}><I className="h-5 w-5" /></div>
            <div className="mt-4 text-3xl font-bold">{v}</div>
            <div className="text-sm text-muted-foreground">{l}</div>
            <div className="mt-1 text-xs text-success flex items-center gap-1"><TrendingUp className="h-3 w-3" /> {sub}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
        <div className="glass rounded-3xl p-6">
          <h3 className="font-semibold">Sales over time</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer>
              <AreaChart data={sales}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--neon)" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="var(--neon)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="week" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12 }} />
                <Area type="monotone" dataKey="sales" stroke="var(--neon)" fill="url(#g1)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass rounded-3xl p-6">
          <h3 className="font-semibold">Products by category</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer>
              <BarChart data={byCategory}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12 }} />
                <Bar dataKey="value" fill="var(--violet)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="glass rounded-3xl p-6">
        <h3 className="font-semibold mb-4">Recent orders</h3>
        {orders.length === 0 ? (
          <div className="text-sm text-muted-foreground">No orders yet. Place one from the store to see it here.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                <tr><th className="py-2">ID</th><th>Date</th><th>Items</th><th>Customer</th><th>Status</th><th className="text-right">Total</th></tr>
              </thead>
              <tbody>
                {orders.slice(0, 6).map((o) => (
                  <tr key={o.id} className="border-t border-border/40">
                    <td className="py-3 font-mono text-xs">{o.id}</td>
                    <td>{new Date(o.date).toLocaleDateString()}</td>
                    <td>{o.items.length}</td>
                    <td>{o.customer?.name ?? "Guest"}</td>
                    <td><span className="inline-flex rounded-full bg-success/15 text-success px-2.5 py-0.5 text-xs font-semibold">{o.status}</span></td>
                    <td className="text-right font-semibold">${o.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
