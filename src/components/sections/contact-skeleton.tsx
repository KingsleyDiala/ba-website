function Sk({ className }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-border/60 ${className || ""}`} />;
}

export function ContactSkeleton() {
  return (
    <>
      {/* Hero Skeleton */}
      <section className="relative overflow-hidden">
        <div className="flex min-h-70 flex-col items-center justify-center gap-6 bg-primary/10 p-6 text-center sm:min-h-87.5 sm:p-8 md:min-h-100">
          <Sk className="h-10 w-80 max-w-full rounded-lg sm:h-12 sm:w-96" />
          <Sk className="h-5 w-64 max-w-full sm:w-96" />
          <Sk className="h-12 w-40 rounded-lg" />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* 3-column layout */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12">
            {/* Left: Form Skeleton (2/3) */}
            <div className="lg:col-span-2">
              <Sk className="mb-2 h-8 w-64" />
              <Sk className="mb-8 h-5 w-full max-w-md" />

              <div className="space-y-4 sm:space-y-5">
                {/* First + Last Name */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Sk className="h-4 w-20" />
                    <Sk className="h-12 w-full" />
                  </div>
                  <div className="space-y-1.5">
                    <Sk className="h-4 w-24" />
                    <Sk className="h-12 w-full" />
                  </div>
                </div>
                {/* Email */}
                <div className="space-y-1.5">
                  <Sk className="h-4 w-14" />
                  <Sk className="h-12 w-full" />
                </div>
                {/* Phone */}
                <div className="space-y-1.5">
                  <Sk className="h-4 w-16" />
                  <Sk className="h-12 w-full" />
                </div>
                {/* Subject + Branch */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Sk className="h-4 w-16" />
                    <Sk className="h-12 w-full" />
                  </div>
                  <div className="space-y-1.5">
                    <Sk className="h-4 w-20" />
                    <Sk className="h-12 w-full" />
                  </div>
                </div>
                {/* Message */}
                <div className="space-y-1.5">
                  <Sk className="h-4 w-20" />
                  <Sk className="h-32 w-full" />
                </div>
                {/* Submit */}
                <Sk className="h-12 w-40 rounded-lg" />
              </div>
            </div>

            {/* Right: Sidebar Skeleton (1/3) */}
            <div>
              <div className="rounded-xl border border-primary/10 bg-primary/5 p-6 sm:p-8">
                <Sk className="mb-6 h-6 w-48" />

                {/* Department placeholders */}
                {[1, 2, 3].map((i) => (
                  <div key={i} className="mt-5 space-y-2">
                    <div className="flex items-center gap-2">
                      <Sk className="size-5 rounded" />
                      <Sk className="h-4 w-32" />
                    </div>
                    <div className="ml-7 space-y-1">
                      <Sk className="h-3.5 w-36" />
                      <Sk className="h-3.5 w-44" />
                    </div>
                  </div>
                ))}

                {/* Address */}
                <div className="mt-5 flex items-start gap-2">
                  <Sk className="mt-0.5 size-5 rounded" />
                  <Sk className="h-4 w-48" />
                </div>

                {/* Divider */}
                <div className="my-6 border-t border-primary/10" />

                {/* Office hours */}
                <Sk className="mb-4 h-5 w-32" />
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex justify-between">
                      <Sk className="h-4 w-16" />
                      <Sk className="h-4 w-24" />
                    </div>
                  ))}
                </div>

                {/* Social icons */}
                <div className="mt-5 flex gap-2">
                  {[1, 2, 3].map((i) => (
                    <Sk key={i} className="size-9 rounded-lg" />
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <Sk className="mt-6 h-45 w-full rounded-xl sm:h-62.5" />
            </div>
          </div>

          {/* FAQ Section Skeleton */}
          <div className="mt-20 border-t pt-12" id="faq">
            <Sk className="mx-auto mb-12 h-8 w-64" />
            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 md:gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="rounded-xl border bg-card p-6 shadow-sm">
                  <Sk className="mb-3 h-5 w-full" />
                  <Sk className="h-4 w-4/5" />
                  <Sk className="mt-1 h-4 w-3/5" />
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Sk className="mx-auto h-5 w-36" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
