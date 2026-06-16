import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import type { Product } from "@/lib/shop.functions";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { toast } from "sonner";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { add } = useCart();
  const { toggle, has } = useWishlist();
  const wished = has(product.id);
  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.4) }}
      className="card-3d card-3d-hover group glass rounded-3xl p-3 flex flex-col"
    >
      <Link to="/product/$id" params={{ id: product.slug }} className="relative block overflow-hidden rounded-2xl bg-muted/40 aspect-square">
        <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-destructive px-2.5 py-1 text-xs font-semibold text-destructive-foreground">-{discount}%</span>
        )}
        <button
          onClick={(e) => { e.preventDefault(); toggle(product); toast.success(wished ? "Removed from wishlist" : "Added to wishlist"); }}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full glass-strong transition hover:scale-110"
          aria-label="Toggle wishlist"
        >
          <Heart className={`h-4 w-4 ${wished ? "fill-destructive text-destructive" : ""}`} />
        </button>
      </Link>
      <div className="mt-3 flex flex-1 flex-col gap-2 px-2 pb-3">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-primary text-primary" />
          <span>{product.rating}</span>
          <span>·</span><span>{product.reviewsCount} reviews</span>
        </div>
        <Link to="/product/$id" params={{ id: product.slug }} className="line-clamp-2 font-semibold leading-snug hover:text-primary">{product.name}</Link>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div>
            <div className="text-lg font-bold">${product.price}</div>
            {product.originalPrice > product.price && <div className="text-xs text-muted-foreground line-through">${product.originalPrice}</div>}
          </div>
          <button
            onClick={() => { add(product); toast.success("Added to cart"); }}
            className="btn-glow grid h-10 w-10 place-items-center rounded-xl"
            aria-label="Add to cart"
          >
            <ShoppingBag className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
