import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { getProducts, getCategories } from "@/lib/shop.functions";
import { ProductCard } from "@/components/ProductCard";
import { CategoryCard } from "@/components/CategoryCard";

const productsOpts = queryOptions({ queryKey: ["products"], queryFn: () => getProducts() });
const catsOpts = queryOptions({ queryKey: ["categories"], queryFn: () => getCategories() });

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Nebula — Premium Tech, Delivered" }, { name: "description", content: "Discover audio, wearables, computing and smart home gear from the world's best brands." }] }),
  loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(productsOpts), context.queryClient.ensureQueryData(catsOpts)]),
  component: Home,
});

function Home() {
  const { data: products } = useSuspenseQuery(productsOpts);
  const { data: categories } = useSuspenseQuery(catsOpts);
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const trending = products.filter((p) => p.trending).slice(0, 4);
  const heroProduct = featured[0];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      {/* HERO */}
      <section className="relative mt-6 grid gap-10 overflow-hidden rounded-[2.5rem] glass p-6 sm:p-10 md:grid-cols-2 md:items-center">
        <div className="relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs font-medium"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" /> New season drop · up to 25% off
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl md:text-6xl font-display font-black leading-[1.05]"
          >
            Tech that <span className="text-gradient">feels like magic</span>.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="mt-4 max-w-md text-muted-foreground"
          >
            Hand-picked premium gadgets — wireless audio, flagship phones, smart home and more. Free shipping over $99.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="mt-6 flex flex-wrap gap-3"
          >
            <Link to="/shop" className="btn-glow inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold">
              Shop the drop <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/categories" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-semibold hover:scale-105 transition">
              Browse categories
            </Link>
          </motion.div>
          <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
            {[["10k+","Happy customers"],["4.9★","Avg. rating"],["48h","Fast shipping"]].map(([v,l]) => (
              <div key={l}><div className="text-2xl font-bold text-gradient">{v}</div><div className="text-xs text-muted-foreground">{l}</div></div>
            ))}
          </div>
        </div>
        {heroProduct && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.8 }}
            className="relative aspect-square"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[var(--neon)]/30 to-[var(--violet)]/30 blur-3xl" />
            <div className="floaty relative h-full w-full rounded-[2rem] overflow-hidden glass-strong">
              <img src={heroProduct.image} alt={heroProduct.name} className="h-full w-full object-cover" />
              <div className="absolute bottom-4 left-4 right-4 glass-strong rounded-2xl p-4">
                <div className="text-xs text-muted-foreground">Featured</div>
                <div className="font-semibold line-clamp-1">{heroProduct.name}</div>
                <div className="mt-1 text-xl font-bold text-gradient">${heroProduct.price}</div>
              </div>
            </div>
          </motion.div>
        )}
        <div className="pointer-events-none absolute -top-32 -left-32 h-64 w-64 rounded-full bg-[var(--neon)]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-32 h-64 w-64 rounded-full bg-[var(--violet)]/20 blur-3xl" />
      </section>

      {/* PERKS */}
      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        {[
          { I: Truck, t: "Free shipping", d: "On orders over $99" },
          { I: ShieldCheck, t: "2-year warranty", d: "On all premium gear" },
          { I: RotateCcw, t: "30-day returns", d: "Free & no questions" },
        ].map(({ I, t, d }) => (
          <div key={t} className="glass rounded-2xl p-5 flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[var(--neon)]/20 to-[var(--violet)]/20"><I className="h-5 w-5 text-primary" /></div>
            <div><div className="font-semibold">{t}</div><div className="text-sm text-muted-foreground">{d}</div></div>
          </div>
        ))}
      </section>

      {/* CATEGORIES */}
      <Section title="Shop by category" subtitle="Find what you love" link={{ to: "/categories", label: "All categories" }}>
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((c, i) => <CategoryCard key={c.id} category={c} index={i} />)}
        </div>
      </Section>

      {/* FEATURED */}
      <Section title="Featured products" subtitle="Editor's picks this week" link={{ to: "/shop", label: "View all" }}>
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </Section>

      {/* TRENDING BANNER */}
      <section className="mt-20 relative overflow-hidden rounded-[2rem] glass-strong p-8 sm:p-12 grid gap-8 md:grid-cols-2 items-center">
        <div>
          <span className="text-xs font-semibold tracking-widest text-primary">TRENDING NOW</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-display font-bold">Built for the next wave of creators.</h2>
          <p className="mt-3 text-muted-foreground">Stack your setup with gear that performs as good as it looks.</p>
          <Link to="/shop" className="btn-glow mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold">Explore trending <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {trending.slice(0, 4).map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
              <Link to="/product/$id" params={{ id: p.slug }} className="block aspect-square rounded-2xl overflow-hidden glass">
                <img src={p.image} alt={p.name} className="h-full w-full object-cover hover:scale-110 transition-transform duration-700" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="my-20 text-center">
        <h2 className="text-3xl font-display font-bold">Get 10% off your first order</h2>
        <p className="mt-2 text-muted-foreground">Join the Nebula newsletter for drops, deals, and tech we love.</p>
        <form onSubmit={(e) => e.preventDefault()} className="mx-auto mt-6 flex max-w-md gap-2 glass rounded-full p-1.5">
          <input type="email" required placeholder="you@example.com" className="flex-1 bg-transparent px-4 outline-none text-sm" />
          <button className="btn-glow rounded-full px-5 py-2.5 text-sm font-semibold">Subscribe</button>
        </form>
      </section>
    </div>
  );
}

function Section({ title, subtitle, link, children }: { title: string; subtitle?: string; link?: { to: string; label: string }; children: React.ReactNode }) {
  return (
    <section className="mt-16">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold">{title}</h2>
          {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
        </div>
        {link && <Link to={link.to} className="text-sm font-medium text-primary hover:underline shrink-0">{link.label} →</Link>}
      </div>
      {children}
    </section>
  );
}
