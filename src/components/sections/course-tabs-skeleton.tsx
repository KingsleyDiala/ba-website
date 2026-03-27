import { cn } from "@/lib/utils";
import { SkeletonBox } from "@/components/shared/skeletons";

/* ------------------------------------------------------------------ */
/* Course Card Skeleton — matches CourseCard layout                    */
/* ------------------------------------------------------------------ */

function CourseCardSkeleton() {
  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-card">
      {/* Card top: badge + icon */}
      <div className="flex items-start justify-between p-5 pb-0">
        <div className="space-y-2">
          <SkeletonBox className="h-5 w-20 rounded-full" />
          <SkeletonBox className="h-6 w-28" />
        </div>
        <SkeletonBox className="h-12 w-12 rounded-xl" />
      </div>

      {/* Description */}
      <div className="px-5 pt-2">
        <SkeletonBox className="h-4 w-48" />
      </div>

      {/* Features list */}
      <div className="flex flex-1 flex-col px-5 pt-4">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5">
            <SkeletonBox className="h-4 w-4 shrink-0 rounded" />
            <SkeletonBox className="h-4 w-36" />
          </div>
          <div className="flex items-center gap-2.5">
            <SkeletonBox className="h-4 w-4 shrink-0 rounded" />
            <SkeletonBox className="h-4 w-32" />
          </div>
          <div className="flex items-center gap-2.5">
            <SkeletonBox className="h-4 w-4 shrink-0 rounded" />
            <SkeletonBox className="h-4 w-28" />
          </div>
          <div className="flex items-center gap-2.5">
            <SkeletonBox className="h-4 w-4 shrink-0 rounded" />
            <SkeletonBox className="h-4 w-24" />
          </div>
        </div>
      </div>

      {/* Price section */}
      <div className="mt-4 border-t border-border p-5 pt-4">
        <SkeletonBox className="h-3 w-20" />
        <SkeletonBox className="mt-2 h-8 w-16" />
        <SkeletonBox className="mt-1.5 h-4 w-32" />
        <SkeletonBox className="mt-4 h-11 w-full rounded-lg" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Category Section Skeleton — matches CategorySection layout          */
/* ------------------------------------------------------------------ */

function CategorySectionSkeleton({ cardCount = 3 }: { cardCount?: number }) {
  return (
    <div>
      {/* Category header: icon + title + description + border-bottom */}
      <div className="mb-8 flex items-center gap-3 border-b border-border pb-4">
        <SkeletonBox className="h-10 w-10 rounded-xl" />
        <div className="space-y-1.5">
          <SkeletonBox className="h-7 w-24 sm:w-32" />
          <SkeletonBox className="h-4 w-40 sm:w-56" />
        </div>
      </div>

      {/* 3-column grid of course cards */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: cardCount }).map((_, i) => (
          <CourseCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Course Tabs Skeleton — full page                                    */
/* ------------------------------------------------------------------ */

export function CourseTabsSkeleton() {
  return (
    <>
      {/* Hero section: dark gradient with centered title + subtitle + pills */}
      <section className="relative overflow-hidden bg-gradient-to-br from-foreground/90 to-primary/80 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          {/* Title */}
          <SkeletonBox className="mx-auto h-10 w-72 bg-white/20 sm:h-12 sm:w-96 md:h-14" />
          {/* Subtitle */}
          <SkeletonBox className="mx-auto mt-4 h-5 w-56 bg-white/15 sm:h-6 sm:w-80 md:w-[32rem]" />

          {/* Category pill skeletons */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {[16, 12, 20, 12, 10].map((w, i) => (
              <SkeletonBox
                key={i}
                className={cn(
                  "h-10 rounded-full bg-white/10",
                  `w-${w}`
                )}
                style={{ width: `${w * 4 + 40}px` }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Course sections */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          <CategorySectionSkeleton cardCount={6} />
          <CategorySectionSkeleton cardCount={5} />
          <CategorySectionSkeleton cardCount={4} />
          <CategorySectionSkeleton cardCount={3} />
        </div>
      </section>
    </>
  );
}
