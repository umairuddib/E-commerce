import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Award, Leaf, Rocket, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About Us — Nebula" }, { name: "description", content: "The story behind Nebula and our mission." }] }),
  component: About,
});

function About() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <div className="text-center">
        <span className="text-xs font-semibold tracking-widest text-primary">OUR STORY</span>
        <h1 className="mt-3 text-4xl sm:text-5xl font-display font-black">We make tech <span className="text-gradient">feel human</span>.</h1>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">Founded in 2021, Nebula curates the best of consumer tech — only the products we'd buy ourselves. We believe great gear should be a joy to use, beautifully built, and built to last.</p>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { I: Rocket, t: "Curated drops", d: "We hand-pick every product." },
          { I: Award, t: "Premium only", d: "Quality before quantity." },
          { I: Leaf, t: "Sustainable", d: "Packaging made from recycled materials." },
          { I: Users, t: "Community first", d: "Real reviews from real customers." },
        ].map(({ I, t, d }, idx) => (
          <motion.div key={t} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="glass rounded-3xl p-6 card-3d card-3d-hover">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[var(--neon)]/20 to-[var(--violet)]/20"><I className="h-5 w-5 text-primary" /></div>
            <h3 className="mt-4 font-semibold">{t}</h3>
            <p className="text-sm text-muted-foreground mt-1">{d}</p>
          </motion.div>
        ))}
      </div>

      <section className="mt-20 glass-strong rounded-[2.5rem] p-8 sm:p-12 text-center">
        <h2 className="text-3xl font-display font-bold">A small team. Big standards.</h2>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Forty people across San Francisco, Berlin and Tokyo — designers, engineers, support — all obsessed with making your tech life better.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3 max-w-2xl mx-auto">
          {[["40+","Team members"],["50k+","Orders shipped"],["98%","Customer satisfaction"]].map(([v, l]) => (
            <div key={l}><div className="text-3xl font-bold text-gradient">{v}</div><div className="text-sm text-muted-foreground">{l}</div></div>
          ))}
        </div>
      </section>
    </div>
  );
}
