"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { AnimatedSection } from "@/components/shared/animated-section";
import { PiStar, PiStarFill, PiCaretLeft, PiCaretRight, PiQuotes } from "react-icons/pi";
import { Button } from "@/components/ui/button";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type TestimonialItem = {
  name: string;
  course: string;
  rating: number;
  text: string;
};

/* ------------------------------------------------------------------ */
/* Fallback data                                                       */
/* ------------------------------------------------------------------ */

export const FALLBACK_TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Sarah M.",
    course: "Klasse B",
    rating: 5,
    text: "Die Fahrlehrer waren super geduldig und haben alles verständlich erklärt. Habe beim ersten Versuch bestanden!",
  },
  {
    name: "Ahmed K.",
    course: "Klasse B197",
    rating: 5,
    text: "Tolle Erfahrung! Flexible Fahrstunden, die perfekt in meinen Zeitplan gepasst haben. Sehr empfehlenswert!",
  },
  {
    name: "Lisa W.",
    course: "Klasse A2",
    rating: 5,
    text: "Endlich meinen Motorradführerschein! Die Ausbildung war top und die Fahrlehrer haben mich bestens vorbereitet.",
  },
  {
    name: "Marco T.",
    course: "Klasse B",
    rating: 4,
    text: "Sehr professionelle Fahrschule mit modernen Fahrzeugen. Der Theorieunterricht war verständlich und gut strukturiert.",
  },
  {
    name: "Julia S.",
    course: "Klasse BE",
    rating: 5,
    text: "Für den Anhängerführerschein war ich hier genau richtig. Kompetente Beratung und eine tolle Ausbildung.",
  },
];

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export function TestimonialsSection({
  testimonials,
}: {
  testimonials?: TestimonialItem[];
}) {
  const t = useTranslations("home.testimonials");
  const scrollRef = useRef<HTMLDivElement>(null);

  const items =
    testimonials && testimonials.length > 0
      ? testimonials
      : FALLBACK_TESTIMONIALS;

  function scroll(direction: "left" | "right") {
    if (!scrollRef.current) return;
    const scrollAmount = 400;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  }

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
            {t("title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            {t("subtitle")}
          </p>
        </AnimatedSection>

        {/* Scroll controls */}
        <div className="mt-8 flex justify-end gap-2 lg:mt-10">
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll("left")}
            aria-label="Previous testimonials"
          >
            <PiCaretLeft className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll("right")}
            aria-label="Next testimonials"
          >
            <PiCaretRight className="size-4" />
          </Button>
        </div>

        {/* Horizontal scroll container */}
        <div
          ref={scrollRef}
          className="-mx-4 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-4 px-4 pb-4 scrollbar-none sm:gap-6"
        >
          {items.map((testimonial, index) => (
            <motion.div
              key={index}
              className="min-w-80 max-w-95 shrink-0 snap-start sm:min-w-95"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
            >
              <div className="relative h-full rounded-xl border border-border bg-card p-8 transition-shadow duration-300 hover:shadow-lg">
                {/* Decorative quote icon */}
                <PiQuotes className="absolute right-6 top-6 size-16 text-primary/15" />

                {/* Stars */}
                <div className="mb-4 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) =>
                    i < testimonial.rating ? (
                      <PiStarFill
                        key={i}
                        className="size-4 text-yellow-400"
                      />
                    ) : (
                      <PiStar
                        key={i}
                        className="size-4 text-muted-foreground/30"
                      />
                    )
                  )}
                </div>

                {/* Quote */}
                <blockquote className="flex-1 text-lg italic leading-relaxed text-muted-foreground">
                  &ldquo;{testimonial.text}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="mt-6 border-t pt-4">
                  <p className="text-sm font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.course}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
