import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CheckCircle2, Package } from "lucide-react";
import { z } from "zod";

export const Route = createFileRoute("/order-success")({
  head: () => ({ meta: [{ title: "Order Confirmed — Nebula" }] }),
  validateSearch: z.object({ id: z.string().optional() }),
  component: Success,
});

function Success() {
  const { id } = Route.useSearch();
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-20 text-center">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }} className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-[var(--neon)]/30 to-[var(--violet)]/30">
        <CheckCircle2 className="h-12 w-12 text-primary" />
      </motion.div>
      <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6 text-4xl font-display font-bold">Thank you!</motion.h1>
      <p className="mt-2 text-muted-foreground">Your order has been confirmed.</p>
      {id && <div className="mt-4 glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm"><Package className="h-4 w-4 text-primary" /> Order ID: <span className="font-mono font-semibold">{id}</span></div>}
      <div className="mt-8 flex justify-center gap-3">
        <Link to="/order" className="btn-glow rounded-full px-6 py-3 font-semibold">View orders</Link>
        <Link to="/shop" className="glass rounded-full px-6 py-3 font-semibold">Keep shopping</Link>
      </div>
    </div>
  );
}