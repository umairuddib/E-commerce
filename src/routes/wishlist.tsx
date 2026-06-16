import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "Wishlist — Nebula" }] }),
  component: WishlistPage,
});

function WishlistPage() {
  const { items, remove } = useWishlist();
  const { add } = useCart();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
      <h1 className="text-3xl sm:text-4xl font-display font-bold">Wishlist</h1>
      <p className="text-muted-foreground mt-1">{items.length} saved item{items.length === 1 ? "" : "s"}</p>

      {items.length === 0 ? (
        <div className="glass rounded-3xl p-12 text-center mt-8">
          <Heart className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-xl font-semibold">Your wishlist is empty</h3>
          <Link to="/shop" className="btn-glow mt-6 inline-flex rounded-full px-6 py-3 font-semibold">Discover products</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-3">
          {items.map((p) => (
            <div key={p.id} className="glass rounded-2xl p-3 grid grid-cols-[80px_1fr_auto] gap-4 items-center">
              <Link to="/product/$id" params={{ id: p.slug }} className="aspect-square w-20 overflow-hidden rounded-xl">
                <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
              </Link>
              <div className="min-w-0">
                <Link to="/product/$id" params={{ id: p.slug }} className="font-semibold hover:text-primary line-clamp-1">{p.name}</Link>
                <div className="text-sm text-muted-foreground">${p.price}</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => { add(p); toast.success("Added to cart"); }} className="btn-glow inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"><ShoppingBag className="h-4 w-4" /> Add</button>
                <button onClick={() => remove(p.id)} className="grid h-10 w-10 place-items-center rounded-full glass text-muted-foreground hover:text-destructive" aria-label="Remove"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}