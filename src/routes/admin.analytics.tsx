import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";
import { loadProducts } from "@/lib/admin-store";

export const Route = createFileRoute("/admin/analytics")({ component: Analytics });

function Analytics() {
  const products = useMemo(() => loadProducts(), []);
  const monthly = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map((m, i) => ({ m, revenue: Math.round(8000 + Math.random() * 12000 + i * 700), orders: Math.round(50 + Math.random() * 120 + i * 4) }));
  const byCat = Object.entries(products.reduce<Record<string, number>>((a, p) => { a[p.category] = (a[p.category] || 0) + 1; return a; }, {})).map(([name, value]) => ({ name, value }));
  const COLORS = ["#22d3ee","#a855f7","#10b981","#f59e0b","#ef4444","#6366f1"];

  return (
    <div className="space-y-8">
      <header><h1 className="text-3xl font-display font-bold">Analytics</h1><p className="text-sm text-muted-foreground">Sales performance & insights</p></header>

      <div className="glass rounded-3xl p-6">
        <h3 className="font-semibold mb-4">Revenue this year</h3>
        <div className="h-72">
          <ResponsiveContainer>
            <LineChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="m" stroke="var(--muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--muted-foreground)" fontSize={12} />
              <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12 }} />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="var(--neon)" strokeWidth={3} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="orders" stroke="var(--violet)" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-3xl p-6">
          <h3 className="font-semibold mb-4">Orders by month</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="m" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12 }} />
                <Bar dataKey="orders" fill="var(--neon)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass rounded-3xl p-6">
          <h3 className="font-semibold mb-4">Products by category</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={byCat} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                  {byCat.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
