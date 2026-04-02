import { SkeletonBox } from "@/components/shared/skeletons";

/* ------------------------------------------------------------------ */
/* CEO Section Skeleton — hero-style full-width card                   */
/* ------------------------------------------------------------------ */

function CeoSkeleton() {
  return (
    <section className="bg-muted/30 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <SkeletonBox className="mb-8 h-8 w-56" />

        {/* Hero card */}
        <div className="flex flex-col gap-8 overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:flex-row lg:p-0">
          {/* Photo */}
          <div className="aspect-square w-full animate-pulse rounded-2xl bg-muted lg:aspect-3/4 lg:w-95 lg:rounded-none lg:rounded-l-2xl" />

          {/* Info */}
          <div className="flex flex-1 flex-col justify-center py-4 lg:py-10 lg:pr-10">
            <SkeletonBox className="h-9 w-64" />
            <SkeletonBox className="mt-3 h-5 w-40" />
            <div className="mt-6 space-y-2">
              <SkeletonBox className="h-4 w-full" />
              <SkeletonBox className="h-4 w-full" />
              <SkeletonBox className="h-4 w-3/4" />
            </div>
            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-3">
                <SkeletonBox className="h-5 w-5 rounded" />
                <SkeletonBox className="h-4 w-48" />
              </div>
              <div className="flex items-center gap-3">
                <SkeletonBox className="h-5 w-5 rounded" />
                <SkeletonBox className="h-4 w-36" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Director Section Skeleton — reversed layout                         */
/* ------------------------------------------------------------------ */

function DirectorSkeleton() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SkeletonBox className="mb-8 h-8 w-48" />

        <div className="flex flex-col gap-8 overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:flex-row-reverse lg:p-0">
          {/* Photo — right side */}
          <div className="aspect-square w-full animate-pulse rounded-2xl bg-muted lg:aspect-3/4 lg:w-95 lg:rounded-none lg:rounded-r-2xl" />

          {/* Info — left side */}
          <div className="flex flex-1 flex-col justify-center py-4 lg:py-10 lg:pl-10">
            <SkeletonBox className="h-9 w-56" />
            <SkeletonBox className="mt-3 h-5 w-36" />
            <div className="mt-6 space-y-2">
              <SkeletonBox className="h-4 w-full" />
              <SkeletonBox className="h-4 w-full" />
              <SkeletonBox className="h-4 w-2/3" />
            </div>
            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-3">
                <SkeletonBox className="h-5 w-5 rounded" />
                <SkeletonBox className="h-4 w-44" />
              </div>
              <div className="flex items-center gap-3">
                <SkeletonBox className="h-5 w-5 rounded" />
                <SkeletonBox className="h-4 w-32" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Filter Bar Skeleton                                                 */
/* ------------------------------------------------------------------ */

function FilterBarSkeleton() {
  return (
    <div className="mt-10 rounded-xl border border-border p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <div className="flex flex-wrap items-center gap-2">
          <SkeletonBox className="h-4 w-12" />
          {Array.from({ length: 5 }).map((_, i) => (
            <SkeletonBox key={`lic-${i}`} className="h-8 w-16 rounded-full" />
          ))}
        </div>
        <div className="hidden h-8 w-px bg-border sm:block" />
        <div className="flex flex-wrap items-center gap-2">
          <SkeletonBox className="h-4 w-14" />
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonBox key={`lang-${i}`} className="h-8 w-20 rounded-full" />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Instructor Card Skeleton — matches card layout                      */
/* ------------------------------------------------------------------ */

function InstructorCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border">
      {/* Photo area */}
      <div className="relative aspect-[4/5] w-full animate-pulse bg-muted">
        <SkeletonBox className="absolute right-3 top-3 h-6 w-28 rounded-full" />
      </div>

      {/* Content area */}
      <div className="flex flex-1 flex-col p-6">
        <SkeletonBox className="h-6 w-40" />
        <SkeletonBox className="mt-2 h-4 w-32" />

        <div className="mt-4 space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <SkeletonBox className="h-4 w-4 rounded" />
              <SkeletonBox className="h-4" style={{ width: `${130 + i * 10}px` }} />
            </div>
          ))}
        </div>

        <div className="mt-auto pt-6">
          <SkeletonBox className="h-11 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Instructor Section Skeleton                                         */
/* ------------------------------------------------------------------ */

function InstructorsSkeleton() {
  return (
    <section className="bg-muted/30 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SkeletonBox className="h-10 w-72 sm:h-12" />
        <SkeletonBox className="mt-3 h-5 w-96 max-w-full" />

        <FilterBarSkeleton />

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <InstructorCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Admin Section Skeleton — compact cards                              */
/* ------------------------------------------------------------------ */

function AdminSkeleton() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SkeletonBox className="mb-8 h-8 w-40" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 2 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-4 rounded-xl border border-border p-4"
            >
              <SkeletonBox className="size-16 shrink-0 rounded-full" />
              <div className="flex-1 space-y-2">
                <SkeletonBox className="h-5 w-32" />
                <SkeletonBox className="h-4 w-44" />
                <SkeletonBox className="h-3 w-36" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Full Team Page Skeleton                                             */
/* ------------------------------------------------------------------ */

export function TeamSkeleton() {
  return (
    <>
      <InstructorsSkeleton />
      <CeoSkeleton />
      <DirectorSkeleton />
      <AdminSkeleton />
    </>
  );
}
