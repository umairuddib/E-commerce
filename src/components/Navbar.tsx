import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Heart, Menu, Moon, Search, ShoppingBag, Sun, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/categories", label: "Categories" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const { theme, toggle } = useTheme();
  const { count } = useCart();
  const { items: wish } = useWishlist();
  const { user } = useAuth();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    fn(); window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) navigate({ to: "/shop", search: { q: query.trim() } as any });
  };

  return (
    <header className={`sticky top-0 z-50 transition-all ${scrolled ? "glass-strong" : ""}`}>
      <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold shrink-0">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[var(--neon)] to-[var(--violet)] text-background shadow-glow">N</div>
          <span className="hidden sm:inline">Nebula</span>
        </Link>

        <nav className="hidden lg:flex items-center justify-center gap-1">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition hover:bg-accent hover:text-foreground"
              activeProps={{ className: "rounded-full px-4 py-2 text-sm font-semibold bg-accent text-foreground" }}
              activeOptions={{ exact: n.to === "/" }}
            >{n.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 justify-self-end">
          <form onSubmit={onSearch} className="hidden md:flex items-center glass rounded-full px-3 py-1.5 gap-2 w-56">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="bg-transparent w-full text-sm outline-none placeholder:text-muted-foreground"
            />
          </form>
          <IconBtn onClick={toggle} label="Toggle theme">{theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</IconBtn>
          <IconBtn to="/wishlist" label="Wishlist" badge={wish.length}><Heart className="h-4 w-4" /></IconBtn>
          <IconBtn to="/cart" label="Cart" badge={count}><ShoppingBag className="h-4 w-4" /></IconBtn>
          <IconBtn to={user ? "/profile" : "/profile"} label="Account"><User className="h-4 w-4" /></IconBtn>
          <button className="lg:hidden grid h-10 w-10 place-items-center rounded-full glass" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="lg:hidden mx-4 mb-3 glass-strong rounded-3xl p-4 flex flex-col gap-1"
          >
            <form onSubmit={onSearch} className="md:hidden flex items-center glass rounded-full px-3 py-2 gap-2 mb-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." className="bg-transparent w-full text-sm outline-none" />
            </form>
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className="rounded-xl px-4 py-2.5 hover:bg-accent">{n.label}</Link>
            ))}
            <Link to="/admin" className="rounded-xl px-4 py-2.5 text-sm text-muted-foreground hover:bg-accent">Admin</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function IconBtn({ children, label, to, onClick, badge }: { children: React.ReactNode; label: string; to?: string; onClick?: () => void; badge?: number }) {
  const cls = "relative grid h-10 w-10 place-items-center rounded-full glass hover:scale-105 transition";
  const inner = (
    <>
      {children}
      {badge !== undefined && badge > 0 && (
        <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">{badge}</span>
      )}
    </>
  );
  if (to) return <Link to={to} className={cls} aria-label={label}>{inner}</Link>;
  return <button onClick={onClick} className={cls} aria-label={label}>{inner}</button>;
}
