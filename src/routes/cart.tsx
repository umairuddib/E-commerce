import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Cart — Nebula" }] }),
  component: CartPage,
});

function CartPage() {
  const { items, setQty, remove, subtotal, count, clear } = useCart();
  const shipping = subtotal > 99 || subtotal === 0 ? 0 : 12;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
      <h1 className="text-3xl sm:text-4xl font-display font-bold">Your cart</h1>
      <p className="text-muted-foreground mt-1">{count} item{count === 1 ? "" : "s"}</p>

      {items.length === 0 ? (
        <div className="glass rounded-3xl p-12 text-center mt-8">
          <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-xl font-semibold">Your cart is empty</h3>
          <Link to="/shop" className="btn-glow mt-6 inline-flex rounded-full px-6 py-3 font-semibold">Start shopping</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-3">
            <AnimatePresence initial={false}>
              {items.map((i) => (
                <motion.div
                  key={i.product.id}
                  layout
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="glass rounded-2xl p-3 grid grid-cols-[80px_1fr_auto] gap-4 items-center"
                >
                  <Link to="/product/$id" params={{ id: i.product.slug }} className="aspect-square w-20 overflow-hidden rounded-xl">
                    <img src={i.product.image} alt={i.product.name} className="h-full w-full object-cover" />
                  </Link>
                  <div className="min-w-0">
                    <Link to="/product/$id" params={{ id: i.product.slug }} className="font-semibold hover:text-primary line-clamp-1">{i.product.name}</Link>
                    <div className="text-sm text-muted-foreground">${i.product.price}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex items-center glass rounded-full">
                        <button onClick={() => setQty(i.product.id, i.qty - 1)} className="grid h-8 w-8 place-items-center"><Minus className="h-3.5 w-3.5" /></button>
                        <span className="w-8 text-center text-sm font-semibold">{i.qty}</span>
                        <button onClick={() => setQty(i.product.id, i.qty + 1)} className="grid h-8 w-8 place-items-center"><Plus className="h-3.5 w-3.5" /></button>
                      </div>
                      <button onClick={() => remove(i.product.id)} className="text-muted-foreground hover:text-destructive p-2" aria-label="Remove"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                  <div className="font-bold text-right">${(i.product.price * i.qty).toFixed(2)}</div>
                </motion.div>
              ))}
            </AnimatePresence>
            <button onClick={clear} className="text-sm text-muted-foreground hover:text-destructive">Clear cart</button>
          </div>

          <aside className="glass-strong rounded-3xl p-6 h-fit sticky top-24">
            <h3 className="font-semibold text-lg">Order summary</h3>
            <dl className="mt-4 space-y-2 text-sm">
              <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
              <Row label="Shipping" value={shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`} />
              <Row label="Tax (est.)" value={`$${tax.toFixed(2)}`} />
              <div className="border-t border-border/50 pt-3 mt-3">
                <Row label="Total" value={`$${total.toFixed(2)}`} bold />
              </div>
            </dl>
            <Link to="/checkout" className="btn-glow mt-6 block text-center rounded-full px-6 py-3 font-semibold">Checkout</Link>
            <Link to="/shop" className="block text-center text-sm text-muted-foreground hover:text-foreground mt-3">Continue shopping</Link>
          </aside>
        </div>
      )}
    </div>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return <div className={`flex justify-between ${bold ? "text-base font-bold" : "text-muted-foreground"}`}><dt>{label}</dt><dd className={bold ? "text-foreground" : ""}>{value}</dd></div>;
}
