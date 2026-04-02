import { SkeletonBox } from "@/components/shared/skeletons";

/* ------------------------------------------------------------------ */
/* FAQ Page Skeleton — matches the redesigned two-column layout        */
/* ------------------------------------------------------------------ */

export function FaqSkeleton() {
  return (
    <>
      {/* Hero skeleton */}
      <section className="pt-8 sm:pt-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-muted px-4 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            {/* Title */}
            <SkeletonBox className="mx-auto h-10 w-72 sm:h-12 sm:w-96" />
            {/* Subtitle */}
            <SkeletonBox className="mx-auto mt-4 h-5 w-56 sm:w-80" />
            {/* Search bar */}
            <SkeletonBox className="mx-auto mt-8 h-14 w-full max-w-2xl rounded-xl" />
            {/* Popular links */}
            <div className="mx-auto mt-4 flex items-center justify-center gap-2">
              <SkeletonBox className="h-4 w-12" />
              <SkeletonBox className="h-4 w-20" />
              <SkeletonBox className="h-4 w-14" />
              <SkeletonBox className="h-4 w-24" />
            </div>
          </div>
        </div>
      </section>

      {/* Two-column layout skeleton */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
            {/* Sidebar skeleton */}
            <aside className="w-full shrink-0 lg:w-1/4">
              <SkeletonBox className="mb-4 h-3 w-24" />
              <div className="hidden space-y-1 lg:block">
                {Array.from({ length: 5 }).map((_, i) => (
                  <SkeletonBox
                    key={i}
                    className="h-12 w-full rounded-lg"
                  />
                ))}
              </div>
              {/* Mobile horizontal pills */}
              <div className="flex gap-2 lg:hidden">
                {Array.from({ length: 5 }).map((_, i) => (
                  <SkeletonBox
                    key={i}
                    className="h-10 rounded-lg"
                    style={{ width: `${80 + (i % 3) * 20}px` }}
                  />
                ))}
              </div>
            </aside>

            {/* Content skeleton */}
            <div className="min-w-0 flex-1">
              {/* Category header */}
              <SkeletonBox className="mb-2 h-8 w-40 sm:h-10 sm:w-52" />
              <SkeletonBox className="mb-8 h-5 w-72 sm:w-96" />

              {/* Accordion card skeletons */}
              <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-border p-6"
                  >
                    <SkeletonBox
                      className="h-5 w-full"
                      style={{ maxWidth: `${60 + (i % 3) * 12}%` }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA banner skeleton */}
      <section className="pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-muted px-6 py-12 sm:px-12 sm:py-16">
            <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-between">
              <div>
                <SkeletonBox className="h-8 w-48" />
                <SkeletonBox className="mt-2 h-5 w-72" />
                <div className="mt-6 flex gap-8">
                  <SkeletonBox className="h-5 w-36" />
                  <SkeletonBox className="h-5 w-44" />
                </div>
              </div>
              <SkeletonBox className="h-12 w-48 rounded-lg" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
