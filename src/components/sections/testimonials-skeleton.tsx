import { SkeletonBox } from "@/components/shared/skeletons";
import { SectionHeaderSkeleton } from "@/components/shared/page-skeleton";

/* ------------------------------------------------------------------ */
/* Testimonial Card Skeleton — matches TestimonialsSection cards        */
/* ------------------------------------------------------------------ */

function TestimonialCardSkeleton() {
  return (
    <div className="w-[280px] flex-shrink-0 snap-start sm:w-[320px]">
      <div className="h-full rounded-xl border border-border p-6">
        {/* Stars */}
        <div className="mb-3 flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <SkeletonBox key={i} className="h-4 w-4 rounded" />
          ))}
        </div>

        {/* Quote text */}
        <div className="space-y-2">
          <SkeletonBox className="h-4 w-full" />
          <SkeletonBox className="h-4 w-full" />
          <SkeletonBox className="h-4 w-3/4" />
        </div>

        {/* Author */}
        <div className="mt-4 border-t border-border pt-4">
          <SkeletonBox className="h-4 w-24" />
          <SkeletonBox className="mt-1 h-3 w-16" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonials Section Skeleton                                       */
/* ------------------------------------------------------------------ */

export function TestimonialsSkeleton() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header: title + subtitle */}
        <SectionHeaderSkeleton />

        {/* Scroll controls */}
        <div className="mt-8 flex justify-end gap-2 lg:mt-10">
          <SkeletonBox className="h-10 w-10 rounded-md" />
          <SkeletonBox className="h-10 w-10 rounded-md" />
        </div>

        {/* Horizontal scroll container */}
        <div className="-mx-4 mt-4 flex gap-4 overflow-hidden px-4 pb-4 sm:gap-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <TestimonialCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
