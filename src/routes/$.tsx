import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/$")({
  head: () => ({ meta: [{ title: "Page not found — Nebula" }] }),
  component: () => (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="text-center">
        <div className="text-8xl font-display font-black text-gradient">404</div>
        <h2 className="mt-4 text-2xl font-semibold">Lost in the nebula</h2>
        <p className="mt-2 text-sm text-muted-foreground max-w-sm">This page doesn't exist or has drifted into the void.</p>
        <Link to="/" className="btn-glow mt-6 inline-flex rounded-full px-6 py-3 text-sm font-semibold">Back to Home</Link>
      </div>
    </div>
  ),
});
