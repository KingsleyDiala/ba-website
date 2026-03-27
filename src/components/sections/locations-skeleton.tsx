import { SkeletonBox } from "@/components/shared/skeletons";

/* ------------------------------------------------------------------ */
/* Location Card Skeleton — matches new card layout with photo area    */
/* ------------------------------------------------------------------ */

function LocationCardSkeleton() {
  return (
    <div className="h-full overflow-hidden rounded-2xl border border-primary/5 bg-card">
      {/* Photo placeholder */}
      <SkeletonBox className="h-48 w-full rounded-none sm:h-56" />

      {/* Card body */}
      <div className="space-y-4 p-6">
        {/* Branch name */}
        <SkeletonBox className="h-6 w-48" />

        {/* Info rows */}
        <div className="space-y-3">
          {/* Address */}
          <div className="flex items-start gap-3">
            <SkeletonBox className="mt-0.5 size-4 shrink-0 rounded" />
            <div className="space-y-1">
              <SkeletonBox className="h-4 w-40" />
              <SkeletonBox className="h-4 w-32" />
            </div>
          </div>
          {/* Phone */}
          <div className="flex items-center gap-3">
            <SkeletonBox className="size-4 shrink-0 rounded" />
            <SkeletonBox className="h-4 w-36" />
          </div>
          {/* Email */}
          <div className="flex items-center gap-3">
            <SkeletonBox className="size-4 shrink-0 rounded" />
            <SkeletonBox className="h-4 w-44" />
          </div>
          {/* Opening hours */}
          <div className="flex items-start gap-3">
            <SkeletonBox className="mt-0.5 size-4 shrink-0 rounded" />
            <div className="space-y-1">
              <SkeletonBox className="h-4 w-40" />
              <SkeletonBox className="h-4 w-32" />
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-2 pt-2">
          <SkeletonBox className="h-10 w-full rounded-full" />
          <SkeletonBox className="h-10 w-full rounded-full" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Locations Page Skeleton                                             */
/* ------------------------------------------------------------------ */

export function LocationsSkeleton() {
  return (
    <>
      {/* Header + Map */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header: left-aligned title + subtitle */}
          <div>
            <SkeletonBox className="h-10 w-64 sm:h-12 sm:w-80 md:h-14 md:w-96" />
            <SkeletonBox className="mt-4 h-5 w-64 sm:w-96" />
          </div>

          {/* Map skeleton */}
          <div className="mt-12">
            <SkeletonBox className="h-[400px] w-full rounded-2xl sm:h-[450px]" />
          </div>
        </div>
      </section>

      {/* Location cards — 3 columns */}
      <section className="bg-muted/30 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <LocationCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section skeleton */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-muted to-muted/80 px-6 py-16 text-center sm:px-12 sm:py-20">
            <SkeletonBox className="mx-auto h-8 w-56 sm:h-9 sm:w-72" />
            <SkeletonBox className="mx-auto mt-4 h-5 w-48 sm:w-80" />
            <SkeletonBox className="mx-auto mt-8 h-12 w-48 rounded-full" />
          </div>
        </div>
      </section>
    </>
  );
}
