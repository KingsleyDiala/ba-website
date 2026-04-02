import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Skeleton Primitives                                                 */
/* ------------------------------------------------------------------ */

export function SkeletonBox({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted", className)}
      style={style}
    />
  );
}

export function SkeletonText({
  lines = 3,
  className,
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "h-4 animate-pulse rounded bg-muted",
            i === lines - 1 && "w-3/4"
          )}
        />
      ))}
    </div>
  );
}

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border p-6 space-y-4",
        className
      )}
    >
      <div className="flex justify-between">
        <SkeletonBox className="h-6 w-32" />
        <SkeletonBox className="h-10 w-10 rounded-xl" />
      </div>
      <SkeletonText lines={2} />
      <div className="space-y-2 pt-2">
        <SkeletonBox className="h-4 w-48" />
        <SkeletonBox className="h-4 w-40" />
        <SkeletonBox className="h-4 w-36" />
      </div>
      <div className="mt-4 border-t border-border pt-4">
        <SkeletonBox className="h-5 w-20" />
        <SkeletonBox className="mt-1 h-8 w-24" />
      </div>
      <SkeletonBox className="h-11 w-full rounded-lg" />
    </div>
  );
}

export function SkeletonAvatar({
  size = "md",
}: {
  size?: "sm" | "md" | "lg";
}) {
  const sizes = { sm: "h-8 w-8", md: "h-12 w-12", lg: "h-20 w-20" };
  return (
    <div className={cn("animate-pulse rounded-full bg-muted", sizes[size])} />
  );
}
