import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import type { Category } from "@/lib/shop.functions";

export function CategoryCard({ category, index = 0 }: { category: Category; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
    >
      <Link
        to="/shop"
        search={{ category: category.slug }}
        className="card-3d card-3d-hover group relative block overflow-hidden rounded-3xl glass aspect-[4/5]"
      >
        <img src={category.image} alt={category.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent" />
        <div className="relative z-10 flex h-full flex-col justify-end p-5">
          <h3 className="text-xl font-bold">{category.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{category.description}</p>
          <span className="mt-3 inline-flex w-fit items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
            Shop now <span>→</span>
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
