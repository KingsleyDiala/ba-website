import { cn } from "@/lib/utils";
import { SkeletonBox, SkeletonText } from "./skeletons";

/* ------------------------------------------------------------------ */
/* Page Skeleton Wrapper                                               */
/* ------------------------------------------------------------------ */

/**
 * Generic page skeleton with optional hero section and content area.
 * Use as a wrapper around page-specific skeleton content.
 */
export function PageSkeleton({
  children,
  showHero = false,
  heroClassName,
  contentClassName,
}: {
  children: React.ReactNode;
  showHero?: boolean;
  heroClassName?: string;
  contentClassName?: string;
}) {
  return (
    <>
      {showHero && (
        <section
          className={cn(
            "relative overflow-hidden bg-gradient-to-br from-foreground/90 to-primary/80 py-16 sm:py-20",
            heroClassName
          )}
        >
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            {/* Title skeleton */}
            <SkeletonBox className="mx-auto h-10 w-64 bg-white/20 sm:h-12 sm:w-80 md:h-14 md:w-96" />
            {/* Subtitle skeleton */}
            <SkeletonBox className="mx-auto mt-4 h-5 w-48 bg-white/15 sm:h-6 sm:w-72 md:w-[32rem]" />
          </div>
        </section>
      )}

      <section className={cn("py-16 sm:py-24", contentClassName)}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </section>
    </>
  );
}

/**
 * Reusable section header skeleton (title + subtitle centered).
 */
export function SectionHeaderSkeleton({
  className,
  maxWidth = "max-w-7xl",
}: {
  className?: string;
  maxWidth?: string;
}) {
  return (
    <div className={cn("text-center", className)}>
      <SkeletonBox className="mx-auto h-8 w-48 sm:h-10 sm:w-64 lg:h-12 lg:w-80" />
      <SkeletonText
        lines={2}
        className="mx-auto mt-4 max-w-2xl [&>div]:mx-auto [&>div]:h-5"
      />
    </div>
  );
}
