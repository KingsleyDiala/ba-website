"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import {
  PiCalendarDuotone,
  PiArrowRight,
  PiCaretLeft,
  PiCaretRight,
} from "react-icons/pi";
import { AnimatedSection } from "@/components/shared/animated-section";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { TheoryCourseCard } from "@/components/sections/theory-course-card";
import type { TheoryCourseInfo } from "@/types/api";

/* ------------------------------------------------------------------ */
/* Main Preview Component — horizontally scrollable course cards       */
/* ------------------------------------------------------------------ */

export function TheorySchedulePreview({
  courses,
}: {
  courses: TheoryCourseInfo[];
}) {
  const t = useTranslations("theorySchedule");
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!courses || courses.length === 0) return null;

  function scroll(direction: "left" | "right") {
    if (!scrollRef.current) return;
    const scrollAmount = 400;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  }

  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center">
          <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-primary/10">
            <PiCalendarDuotone className="size-6 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
            {t("title")}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:mt-4 sm:text-base lg:text-lg">
            {t("subtitle")}
          </p>
        </AnimatedSection>

        {/* Scroll controls */}
        <div className="mt-8 flex justify-end gap-2 lg:mt-10">
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll("left")}
            aria-label="Previous courses"
          >
            <PiCaretLeft className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll("right")}
            aria-label="Next courses"
          >
            <PiCaretRight className="size-4" />
          </Button>
        </div>

        {/* Scrollable course cards — mobile-first: full-width cards that snap */}
        <div className="mt-4">
          <div ref={scrollRef} className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-pl-4 px-4 pb-4 scrollbar-none sm:-mx-6 sm:gap-5 sm:scroll-pl-6 sm:px-6 lg:mx-0 lg:scroll-pl-0 lg:px-0">
            {courses.map((course, i) => (
              <div
                key={course.id}
                className="w-[calc(100vw-48px)] shrink-0 snap-start first:scroll-ml-4 sm:w-[360px] sm:first:scroll-ml-6 lg:w-[380px] lg:first:scroll-ml-0"
              >
                <TheoryCourseCard course={course} index={i} />
              </div>
            ))}
          </div>
        </div>

        {/* View all link — large touch target */}
        <div className="mt-5 text-center sm:mt-6">
          <Link
            href="/theorieplan"
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/5 active:bg-primary/10"
          >
            {t("viewFullSchedule")}
            <PiArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
