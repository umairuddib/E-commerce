import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { CreditCard, Lock, Truck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Spinner } from "@/components/Loader";
import { toast } from "sonner";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — Nebula" }] }),
  component: Checkout,
});

function Checkout() {
  const { items, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", address: "", city: "", zip: "", country: "USA", card: "", exp: "", cvc: "" });
  const shipping = subtotal > 99 ? 0 : 12;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return toast.error("Your cart is empty");
    for (const [k, v] of Object.entries(form)) if (!v) return toast.error(`Please fill: ${k}`);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    const orderId = "NB-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const order = { id: orderId, items, total, date: new Date().toISOString(), status: "Confirmed", customer: { name: form.name, email: form.email } };
    const existing = JSON.parse(localStorage.getItem("orders") || "[]");
    localStorage.setItem("orders", JSON.stringify([order, ...existing]));
    clear();
    navigate({ to: "/order-success", search: { id: orderId } as any });
  };

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
      <h1 className="text-3xl sm:text-4xl font-display font-bold">Checkout</h1>
      <p className="text-muted-foreground mt-1 flex items-center gap-1 text-sm"><Lock className="h-3.5 w-3.5" /> Secure mock checkout</p>

      <form onSubmit={submit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <Card title="Shipping" Icon={Truck}>
            <Field placeholder="Full name" value={form.name} onChange={(v) => set("name", v)} />
            <Field placeholder="Email" type="email" value={form.email} onChange={(v) => set("email", v)} />
            <Field placeholder="Address" className="sm:col-span-2" value={form.address} onChange={(v) => set("address", v)} />
            <Field placeholder="City" value={form.city} onChange={(v) => set("city", v)} />
            <Field placeholder="ZIP" value={form.zip} onChange={(v) => set("zip", v)} />
          </Card>
          <Card title="Payment" Icon={CreditCard}>
            <Field placeholder="Card number" className="sm:col-span-2" value={form.card} onChange={(v) => set("card", v)} />
            <Field placeholder="MM/YY" value={form.exp} onChange={(v) => set("exp", v)} />
            <Field placeholder="CVC" value={form.cvc} onChange={(v) => set("cvc", v)} />
          </Card>
        </div>

        <aside className="glass-strong rounded-3xl p-6 h-fit lg:sticky lg:top-24">
          <h3 className="font-semibold">Order summary</h3>
          <div className="mt-3 space-y-2 max-h-60 overflow-auto">
            {items.map((i) => (
              <div key={i.product.id} className="flex items-center gap-3 text-sm">
                <img src={i.product.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                <div className="flex-1 min-w-0"><div className="line-clamp-1">{i.product.name}</div><div className="text-muted-foreground text-xs">× {i.qty}</div></div>
                <div className="font-semibold">${(i.product.price * i.qty).toFixed(2)}</div>
              </div>
            ))}
          </div>
          <dl className="mt-4 space-y-1.5 text-sm border-t border-border/50 pt-4">
            <Row l="Subtotal" v={`$${subtotal.toFixed(2)}`} />
            <Row l="Shipping" v={shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`} />
            <Row l="Tax" v={`$${tax.toFixed(2)}`} />
            <Row l="Total" v={`$${total.toFixed(2)}`} bold />
          </dl>
          <button disabled={loading} className="btn-glow mt-6 w-full rounded-full px-6 py-3 font-semibold disabled:opacity-60">
            {loading ? <Spinner size={18} /> : `Pay $${total.toFixed(2)}`}
          </button>
        </aside>
      </form>
    </div>
  );
}

function Card({ title, Icon, children }: { title: string; Icon: any; children: React.ReactNode }) {
  return (
    <div className="glass rounded-3xl p-6">
      <div className="flex items-center gap-2 mb-4"><Icon className="h-5 w-5 text-primary" /><h2 className="font-semibold">{title}</h2></div>
      <div className="grid gap-3 sm:grid-cols-2">{children}</div>
    </div>
  );
}
function Field({ placeholder, value, onChange, type = "text", className = "" }: { placeholder: string; value: string; onChange: (v: string) => void; type?: string; className?: string }) {
  return <input type={type} required placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} className={`glass rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 ring-primary bg-transparent ${className}`} />;
}
function Row({ l, v, bold }: { l: string; v: string; bold?: boolean }) {
  return <div className={`flex justify-between ${bold ? "text-base font-bold pt-2 border-t border-border/40" : "text-muted-foreground"}`}><dt>{l}</dt><dd className={bold ? "text-foreground" : ""}>{v}</dd></div>;
}
