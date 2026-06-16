import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { User, LogOut, Mail, MapPin } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile — Nebula" }] }),
  component: Profile,
});

function Profile() {
  const { user, login, signup, logout } = useAuth();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="glass-strong rounded-3xl p-8">
          <div className="grid h-14 w-14 mx-auto place-items-center rounded-2xl bg-gradient-to-br from-[var(--neon)]/30 to-[var(--violet)]/30"><User className="h-6 w-6 text-primary" /></div>
          <h1 className="mt-4 text-2xl font-display font-bold text-center">{mode === "login" ? "Welcome back" : "Create account"}</h1>
          <p className="text-sm text-muted-foreground text-center mt-1">{mode === "login" ? "Sign in to your account" : "Join Nebula today"}</p>
          <form
            onSubmit={async (e) => {
              e.preventDefault(); setLoading(true);
              const r = mode === "login" ? await login(form.email, form.password) : await signup(form.name, form.email, form.password);
              setLoading(false);
              if (!r.ok) toast.error(r.error || "Something went wrong"); else toast.success("Welcome!");
            }}
            className="mt-6 space-y-3"
          >
            {mode === "signup" && (
              <input required placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full glass rounded-xl px-4 py-3 outline-none focus:ring-2 ring-primary bg-transparent" />
            )}
            <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full glass rounded-xl px-4 py-3 outline-none focus:ring-2 ring-primary bg-transparent" />
            <input required type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full glass rounded-xl px-4 py-3 outline-none focus:ring-2 ring-primary bg-transparent" />
            <button disabled={loading} className="btn-glow w-full rounded-full px-5 py-3 font-semibold disabled:opacity-60">{loading ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}</button>
          </form>
          <p className="mt-4 text-sm text-center text-muted-foreground">
            {mode === "login" ? "New here?" : "Have an account?"}{" "}
            <button onClick={() => setMode((m) => m === "login" ? "signup" : "login")} className="text-primary font-semibold hover:underline">{mode === "login" ? "Sign up" : "Sign in"}</button>
          </p>
          <p className="mt-2 text-xs text-center text-muted-foreground">Admin demo: <span className="font-mono">admin@shop.com / admin123</span></p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
      <h1 className="text-3xl sm:text-4xl font-display font-bold">My Profile</h1>
      <div className="mt-6 grid gap-6 md:grid-cols-[280px_1fr]">
        <aside className="glass rounded-3xl p-6 text-center h-fit">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-[var(--neon)] to-[var(--violet)] text-2xl font-bold text-background">{user.name.slice(0,1).toUpperCase()}</div>
          <h2 className="mt-3 font-semibold">{user.name}</h2>
          <p className="text-sm text-muted-foreground">{user.email}</p>
          <div className="mt-2 inline-flex rounded-full glass px-3 py-1 text-xs font-medium uppercase tracking-wider">{user.role}</div>
          <div className="mt-6 space-y-2">
            <Link to="/orders" className="block w-full rounded-xl glass px-4 py-2.5 text-sm font-medium hover:scale-[1.02] transition">My Orders</Link>
            <Link to="/wishlist" className="block w-full rounded-xl glass px-4 py-2.5 text-sm font-medium hover:scale-[1.02] transition">Wishlist</Link>
            {user.role === "admin" && <Link to="/admin" className="block w-full rounded-xl btn-glow px-4 py-2.5 text-sm font-medium text-center">Admin Dashboard</Link>}
            <button onClick={() => { logout(); toast.success("Signed out"); }} className="w-full rounded-xl px-4 py-2.5 text-sm font-medium text-destructive hover:bg-destructive/10 inline-flex items-center justify-center gap-2"><LogOut className="h-4 w-4" /> Sign out</button>
          </div>
        </aside>

        <div className="glass rounded-3xl p-6">
          <h3 className="font-semibold mb-4">Account information</h3>
          <div className="space-y-3 text-sm">
            <Field icon={User} label="Name" value={user.name} />
            <Field icon={Mail} label="Email" value={user.email} />
            <Field icon={MapPin} label="Address" value="Not set" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="glass rounded-2xl p-3 flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10"><Icon className="h-4 w-4 text-primary" /></div>
      <div><div className="text-xs text-muted-foreground">{label}</div><div className="font-medium">{value}</div></div>
    </div>
  );
}
