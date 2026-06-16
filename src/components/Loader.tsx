export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`skeleton ${className}`} />;
}

export function ProductCardSkeleton() {
  return (
    <div className="glass rounded-3xl p-3">
      <Skeleton className="aspect-square w-full rounded-2xl" />
      <div className="mt-3 space-y-2 p-2">
        <Skeleton className="h-3 w-1/3" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-6 w-1/2" />
      </div>
    </div>
  );
}

export function Spinner({ size = 24 }: { size?: number }) {
  return (
    <div
      className="inline-block animate-spin rounded-full border-2 border-current border-t-transparent text-primary"
      style={{ width: size, height: size }}
      role="status"
      aria-label="Loading"
    />
  );
}
