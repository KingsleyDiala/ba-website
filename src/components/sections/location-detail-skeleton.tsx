import { SkeletonBox, SkeletonAvatar } from "@/components/shared/skeletons";

/* ------------------------------------------------------------------ */
/* Contact Info Card Skeleton — matches location detail info cards      */
/* ------------------------------------------------------------------ */

function InfoCardSkeleton() {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-border p-4">
      <SkeletonBox className="h-10 w-10 shrink-0 rounded-xl" />
      <div className="space-y-1.5">
        <SkeletonBox className="h-4 w-16" />
        <SkeletonBox className="h-4 w-36" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Instructor Card Skeleton (compact) — matches location detail cards   */
/* ------------------------------------------------------------------ */

function InstructorCardSkeleton() {
  return (
    <div className="h-full rounded-xl border border-border">
      {/* CardHeader: avatar + name */}
      <div className="flex flex-col items-center p-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full">
          <SkeletonAvatar size="lg" />
        </div>
        <SkeletonBox className="mt-2 h-5 w-28" />
      </div>

      {/* CardContent: languages + classes */}
      <div className="space-y-3 px-6 pb-6">
        {/* Languages */}
        <div>
          <SkeletonBox className="h-3 w-14" />
          <div className="mt-1.5 flex flex-wrap gap-1">
            <SkeletonBox className="h-5 w-16 rounded-full" />
            <SkeletonBox className="h-5 w-14 rounded-full" />
          </div>
        </div>
        {/* Classes */}
        <div>
          <SkeletonBox className="h-3 w-20" />
          <div className="mt-1.5 flex flex-wrap gap-1">
            <SkeletonBox className="h-5 w-8 rounded-full" />
            <SkeletonBox className="h-5 w-10 rounded-full" />
            <SkeletonBox className="h-5 w-8 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Location Detail Page Skeleton                                       */
/* ------------------------------------------------------------------ */

export function LocationDetailSkeleton() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <SkeletonBox className="h-4 w-36" />

        {/* Title */}
        <SkeletonBox className="mt-6 h-8 w-64 sm:h-10 sm:w-80" />

        {/* Contact info cards row (3 cards) */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <InfoCardSkeleton />
          <InfoCardSkeleton />
          <InfoCardSkeleton />
        </div>

        {/* Map placeholder */}
        <div className="mt-10">
          <SkeletonBox className="h-64 w-full rounded-2xl bg-muted/50" />
        </div>

        {/* Instructors heading */}
        <SkeletonBox className="mt-16 h-7 w-52" />

        {/* Instructor cards grid */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <InstructorCardSkeleton key={i} />
          ))}
        </div>

        {/* CTA section skeleton */}
        <div className="mt-16">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-muted to-muted/80 px-6 py-12 text-center sm:px-12">
            <SkeletonBox className="mx-auto h-8 w-56 sm:h-9 sm:w-72" />
            <SkeletonBox className="mx-auto mt-3 h-5 w-48 sm:w-80" />
            <SkeletonBox className="mx-auto mt-6 h-12 w-48 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
