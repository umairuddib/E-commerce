import { createFileRoute, Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { BarChart3, Boxes, Home, LogOut, Menu, Package, Settings, ShoppingBag, Tag, Users, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — Nebula" }] }),
  component: AdminLayout,
});

const NAV = [
  { to: "/admin", label: "Dashboard", icon: Home, exact: true },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/categories", label: "Categories", icon: Tag },
  { to: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

function AdminLayout() {
  const { user, login, logout } = useAuth();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [creds, setCreds] = useState({ email: "admin@shop.com", password: "admin123" });
  const [loading, setLoading] = useState(false);

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen grid place-items-center px-4">
        <div className="glass-strong rounded-3xl p-8 w-full max-w-md">
          <div className="grid h-14 w-14 mx-auto place-items-center rounded-2xl bg-gradient-to-br from-[var(--neon)] to-[var(--violet)] text-2xl font-black text-background">A</div>
          <h1 className="mt-4 text-2xl font-display font-bold text-center">Admin sign in</h1>
          <p className="text-sm text-muted-foreground text-center mt-1">Restricted area — admin credentials required.</p>
          <form
            onSubmit={async (e) => {
              e.preventDefault(); setLoading(true);
              const r = await login(creds.email, creds.password); setLoading(false);
              if (!r.ok) toast.error("Invalid credentials");
              else if (creds.email !== "admin@shop.com") { toast.error("Not an admin account"); logout(); }
              else { toast.success("Welcome, admin"); }
            }}
            className="mt-6 space-y-3"
          >
            <input required type="email" placeholder="Email" value={creds.email} onChange={(e) => setCreds({ ...creds, email: e.target.value })} className="w-full glass rounded-xl px-4 py-3 outline-none bg-transparent focus:ring-2 ring-primary" />
            <input required type="password" placeholder="Password" value={creds.password} onChange={(e) => setCreds({ ...creds, password: e.target.value })} className="w-full glass rounded-xl px-4 py-3 outline-none bg-transparent focus:ring-2 ring-primary" />
            <button disabled={loading} className="btn-glow w-full rounded-full px-5 py-3 font-semibold disabled:opacity-60">{loading ? "Signing in..." : "Sign in"}</button>
          </form>
          <p className="mt-3 text-xs text-center text-muted-foreground">Demo: <span className="font-mono">admin@shop.com / admin123</span></p>
          <Link to="/" className="block mt-4 text-center text-sm text-muted-foreground hover:text-foreground">← Back to store</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-[260px_1fr]">
      {/* Mobile header */}
      <header className="lg:hidden glass-strong grid grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3 sticky top-0 z-40">
        <button onClick={() => setOpen((o) => !o)} className="grid h-10 w-10 place-items-center rounded-full glass">{open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}</button>
        <div className="font-display font-bold">Admin</div>
        <Link to="/" className="text-xs text-muted-foreground">View store →</Link>
      </header>

      {/* Sidebar */}
      <aside className={`${open ? "block" : "hidden"} lg:block fixed lg:static inset-0 top-14 lg:top-0 z-30 glass-strong lg:bg-transparent p-4 lg:p-6 overflow-y-auto`}>
        <Link to="/admin" className="hidden lg:flex items-center gap-2 font-display text-xl font-bold mb-6">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[var(--neon)] to-[var(--violet)] text-background">N</div> Nebula Admin
        </Link>
        <nav className="space-y-1">
          {NAV.map((n) => {
            const active = n.exact ? pathname === n.to : pathname.startsWith(n.to) && n.to !== "/admin";
            return (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${active ? "bg-primary/15 text-primary" : "hover:bg-accent text-muted-foreground"}`}>
                <n.icon className="h-4 w-4" /> {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-6 glass rounded-2xl p-4">
          <div className="text-sm font-semibold">{user.name}</div>
          <div className="text-xs text-muted-foreground truncate">{user.email}</div>
          <button onClick={() => { logout(); navigate({ to: "/" }); }} className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/10"><LogOut className="h-4 w-4" /> Sign out</button>
        </div>
      </aside>

      <main className="p-4 sm:p-8 lg:p-10 max-w-full overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
}
