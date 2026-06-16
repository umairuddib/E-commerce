import { Link } from "@tanstack/react-router";
import { Instagram, Twitter, Youtube, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 grid gap-10 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[var(--neon)] to-[var(--violet)] text-background">N</div>
            Nebula
          </Link>
          <p className="mt-3 text-sm text-muted-foreground">Premium tech, delivered.</p>
          <div className="mt-4 flex gap-2">
            {[Instagram, Twitter, Youtube, Facebook].map((I, i) => (
              <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-full glass hover:scale-110 transition"><I className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
        <FooterCol title="Shop" links={[["/shop","All Products"],["/categories","Categories"],["/wishlist","Wishlist"],["/cart","Cart"]]} />
        <FooterCol title="Company" links={[["/about","About Us"],["/contact","Contact"],["/faq","FAQ"],["/orders","Orders"]]} />
        <FooterCol title="Account" links={[["/profile","Profile"],["/admin","Admin"]]} />
      </div>
      <div className="border-t border-border/50">
        <div className="mx-auto max-w-7xl px-4 py-6 text-xs text-muted-foreground flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} Nebula. All rights reserved.</span>
          <span>Built with TanStack Start · Framer Motion · Tailwind</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="font-semibold mb-3">{title}</h4>
      <ul className="space-y-2 text-sm text-muted-foreground">
        {links.map(([to, label]) => (
          <li key={to}><Link to={to} className="hover:text-foreground transition">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
