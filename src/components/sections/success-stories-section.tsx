"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { AnimatedSection } from "@/components/shared/animated-section";
import {
  PiStarFill,
  PiStar,
  PiCaretLeft,
  PiCaretRight,
  PiArrowRight,
} from "react-icons/pi";
import { Button } from "@/components/ui/button";
import type { SuccessStory } from "@/types/api";

/* ------------------------------------------------------------------ */
/* Story Card                                                          */
/* ------------------------------------------------------------------ */

function StoryCard({
  story,
  index,
  classLabel,
  imageAlt,
}: {
  story: SuccessStory;
  index: number;
  classLabel: string;
  imageAlt: string;
}) {
  return (
    <motion.div
      className="min-w-75 max-w-[340px] shrink-0 snap-start sm:min-w-[320px] sm:max-w-[380px]"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: 0.1 * index, duration: 0.5 }}
    >
      <div className="group relative h-full overflow-hidden rounded-xl border border-border bg-card transition-shadow duration-300 hover:shadow-lg">
        {/* Photo */}
        <div className="relative aspect-[5/4] w-full overflow-hidden">
          <Image
            src={story.image.url}
            alt={story.class_name ? `${classLabel} ${story.class_name}` : imageAlt}
            fill
            loading="lazy"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 280px, 380px"
          />
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6">
          {/* Quote */}
          <blockquote className="text-base italic leading-relaxed text-muted-foreground">
            &ldquo;{story.quote}&rdquo;
          </blockquote>

          {/* Bottom row: class badge + star rating */}
          <div className="mt-4 flex items-center justify-between gap-3">
            {story.class_name && (
              <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {classLabel} {story.class_name}
              </span>
            )}

            {story.rating !== null && story.rating > 0 && (
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) =>
                  i < story.rating! ? (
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
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Section Component                                                   */
/* ------------------------------------------------------------------ */

export function SuccessStoriesSection({
  stories,
}: {
  stories: SuccessStory[];
}) {
  const t = useTranslations("successStories");
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!stories || stories.length === 0) return null;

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

        {/* Scroll controls + "View all" link */}
        <div className="mt-8 flex items-center justify-between gap-2 lg:mt-10">
          <Link
            href="/erfolge"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          >
            {t("viewAll")}
            <PiArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("left")}
              aria-label="Previous stories"
            >
              <PiCaretLeft className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("right")}
              aria-label="Next stories"
            >
              <PiCaretRight className="size-4" />
            </Button>
          </div>
        </div>

        {/* Horizontal scroll container */}
        <div
          ref={scrollRef}
          className="-mx-4 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-4 px-4 pb-4 scrollbar-none sm:gap-6"
        >
          {stories.map((story, index) => (
            <StoryCard
              key={story.id}
              story={story}
              index={index}
              classLabel={t("classLabel")}
              imageAlt={t("imageAlt")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
