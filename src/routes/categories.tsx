import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { getCategories } from "@/lib/shop.functions";
import { CategoryCard } from "@/components/CategoryCard";

const opts = queryOptions({ queryKey: ["categories"], queryFn: () => getCategories() });

export const Route = createFileRoute("/categories")({
  head: () => ({ meta: [{ title: "Categories — Nebula" }, { name: "description", content: "Browse all product categories." }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(opts),
  component: Categories,
});

function Categories() {
  const { data } = useSuspenseQuery(opts);
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <h1 className="text-3xl sm:text-4xl font-display font-bold">Categories</h1>
      <p className="text-muted-foreground mt-2">Pick a category to start exploring.</p>
      <div className="mt-8 grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {data.map((c, i) => <CategoryCard key={c.id} category={c} index={i} />)}
      </div>
    </div>
  );
}
