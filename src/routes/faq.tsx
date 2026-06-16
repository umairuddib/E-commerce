import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const FAQS = [
  { q: "How long does shipping take?", a: "Standard shipping is 2–5 business days. Express ships in 1–2 days. Free shipping on orders over $99." },
  { q: "What is your return policy?", a: "We offer free returns within 30 days of delivery. Items must be in original condition." },
  { q: "Do you ship internationally?", a: "Yes! We ship to 60+ countries. International shipping rates and timelines vary by destination." },
  { q: "Are products covered by warranty?", a: "All premium electronics come with a 2-year manufacturer warranty, handled directly through Nebula support." },
  { q: "Can I cancel or modify my order?", a: "Orders can be modified within 1 hour of placement. After that, contact support to assist." },
  { q: "How do I track my order?", a: "Once shipped, you'll get an email with a tracking link. You can also see status in 'Orders' on your account." },
];

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [{ title: "FAQ — Nebula" }, { name: "description", content: "Frequently asked questions about shipping, returns, warranties and more." }] }),
  component: FAQ,
});

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <div className="text-center">
        <h1 className="text-4xl sm:text-5xl font-display font-black">Frequently asked questions</h1>
        <p className="text-muted-foreground mt-3">Everything you need to know.</p>
      </div>
      <div className="mt-10 space-y-3">
        {FAQS.map((f, i) => (
          <div key={i} className="glass rounded-2xl overflow-hidden">
            <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between gap-3 p-5 text-left">
              <span className="font-semibold">{f.q}</span>
              <ChevronDown className={`h-5 w-5 transition-transform ${open === i ? "rotate-180 text-primary" : ""}`} />
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <div className="px-5 pb-5 text-sm text-muted-foreground">{f.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
