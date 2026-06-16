import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useState } from "react";
import { Heart, Minus, Plus, Star, Truck, ShieldCheck, RotateCcw, ArrowLeft } from "lucide-react";
import { getProduct, getProducts } from "@/lib/shop.functions";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { ProductCard } from "@/components/ProductCard";
import { toast } from "sonner";

const productOpts = (id: string) => queryOptions({ queryKey: ["product", id], queryFn: () => getProduct({ data: { id } }) });
const productsOpts = queryOptions({ queryKey: ["products"], queryFn: () => getProducts() });

export const Route = createFileRoute("/product/$id")({
  head: ({ loaderData }) => ({
    meta: [
      { title: `${(loaderData as any)?.name ?? "Product"} — Nebula` },
      { name: "description", content: (loaderData as any)?.description ?? "Product details" },
      { property: "og:image", content: (loaderData as any)?.image },
    ],
  }),
  loader: async ({ context, params }) => {
    const p = await context.queryClient.ensureQueryData(productOpts(params.id));
    if (!p) throw notFound();
    await context.queryClient.ensureQueryData(productsOpts);
    return p;
  },
  component: ProductPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">Product not found</h1>
      <Link to="/shop" className="btn-glow mt-6 inline-flex rounded-full px-5 py-2.5">Back to shop</Link>
    </div>
  ),
});

function ProductPage() {
  const { id } = Route.useParams();
  const { data: product } = useSuspenseQuery(productOpts(id));
  const { data: all } = useSuspenseQuery(productsOpts);
  if (!product) return null;

  const { add } = useCart();
  const { toggle, has } = useWishlist();
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(product.image);
  const [color, setColor] = useState(product.colors?.[0]);
  const related = all.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6">
      <Link to="/shop" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4"><ArrowLeft className="h-4 w-4" /> Back to shop</Link>
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="aspect-square overflow-hidden rounded-3xl glass">
            <img src={img} alt={product.name} className="h-full w-full object-cover" />
          </motion.div>
          {product.images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-2">
              {product.images.map((src) => (
                <button key={src} onClick={() => setImg(src)} className={`aspect-square overflow-hidden rounded-xl glass border-2 ${img === src ? "border-primary" : "border-transparent"}`}>
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">{product.category}</div>
          <h1 className="mt-2 text-3xl sm:text-4xl font-display font-bold">{product.name}</h1>
          <div className="mt-3 flex items-center gap-2 text-sm">
            <div className="flex items-center gap-1"><Star className="h-4 w-4 fill-primary text-primary" /> <span className="font-semibold">{product.rating}</span></div>
            <span className="text-muted-foreground">· {product.reviewsCount} reviews</span>
            <span className="text-muted-foreground">· {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</span>
          </div>
          <div className="mt-5 flex items-end gap-3">
            <span className="text-4xl font-bold text-gradient">${product.price}</span>
            {product.originalPrice > product.price && <span className="text-lg text-muted-foreground line-through">${product.originalPrice}</span>}
          </div>
          <p className="mt-5 text-muted-foreground">{product.description}</p>

          {product.colors && product.colors.length > 0 && (
            <div className="mt-6">
              <div className="text-sm font-semibold mb-2">Color: <span className="text-muted-foreground font-normal">{color}</span></div>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button key={c} onClick={() => setColor(c)} className={`rounded-full px-4 py-2 text-sm glass transition ${color === c ? "ring-2 ring-primary" : "hover:scale-105"}`}>{c}</button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center glass rounded-full">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-10 w-10 place-items-center"><Minus className="h-4 w-4" /></button>
              <span className="w-10 text-center font-semibold">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="grid h-10 w-10 place-items-center"><Plus className="h-4 w-4" /></button>
            </div>
            <button onClick={() => { add(product, qty); toast.success(`Added ${qty} × ${product.name}`); }} className="btn-glow flex-1 rounded-full px-6 py-3 font-semibold">Add to cart</button>
            <button onClick={() => { toggle(product); toast.success(has(product.id) ? "Removed from wishlist" : "Added to wishlist"); }} className="grid h-12 w-12 place-items-center rounded-full glass hover:scale-105 transition" aria-label="Wishlist">
              <Heart className={`h-5 w-5 ${has(product.id) ? "fill-destructive text-destructive" : ""}`} />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {[[Truck, "Free shipping"], [ShieldCheck, "2-yr warranty"], [RotateCcw, "30-day returns"]].map(([I, t]: any) => (
              <div key={t} className="glass rounded-2xl p-3 text-center"><I className="mx-auto h-5 w-5 text-primary" /><div className="mt-1 text-xs">{t}</div></div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-16">
        <h2 className="text-2xl font-display font-bold">Customer reviews</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[
            { name: "Alex M.", rating: 5, text: "Build quality is insane. Sound is even better than I expected." },
            { name: "Priya K.", rating: 5, text: "Bought as a gift — they loved it. Shipping was super fast." },
            { name: "Jordan T.", rating: 4, text: "Great value for the price point. Battery could be better." },
          ].map((r) => (
            <div key={r.name} className="glass rounded-2xl p-5">
              <div className="flex items-center gap-1">{Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-primary text-primary" />)}</div>
              <p className="mt-2 text-sm text-muted-foreground">{r.text}</p>
              <div className="mt-3 text-sm font-semibold">{r.name}</div>
            </div>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-display font-bold mb-4">You may also like</h2>
          <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </section>
      )}
    </div>
  );
}
