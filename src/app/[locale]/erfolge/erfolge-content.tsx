"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { motion } from "motion/react";
import { AnimatedSection } from "@/components/shared/animated-section";
import { PiStarFill, PiStar } from "react-icons/pi";
import type { SuccessStory } from "@/types/api";

/* ------------------------------------------------------------------ */
/* Full-size Story Card for the grid                                   */
/* ------------------------------------------------------------------ */

function FullStoryCard({
  story,
  index,
  classLabel,
}: {
  story: SuccessStory;
  index: number;
  classLabel: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: 0.08 * (index % 3), duration: 0.5 }}
    >
      <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card transition-shadow duration-300 hover:shadow-xl">
        {/* Photo */}
        <div className="relative aspect-[5/4] w-full overflow-hidden">
          <Image
            src={story.image.url}
            alt={story.class_name ? `${classLabel} ${story.class_name}` : "Erfolgsgeschichte"}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {/* Quote */}
          <blockquote className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            <span className="italic">&ldquo;{story.quote}&rdquo;</span>
          </blockquote>

          {/* Bottom row: class badge + star rating */}
          <div className="mt-5 flex items-center justify-between gap-3">
            {story.class_name && (
              <span className="inline-flex items-center rounded-full bg-primary/10 px-3.5 py-1.5 text-sm font-semibold text-primary">
                {classLabel} {story.class_name}
              </span>
            )}

            {story.rating !== null && story.rating > 0 && (
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) =>
                  i < story.rating! ? (
                    <PiStarFill
                      key={i}
                      className="size-5 text-yellow-400"
                    />
                  ) : (
                    <PiStar
                      key={i}
                      className="size-5 text-muted-foreground/30"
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
/* Page Content                                                        */
/* ------------------------------------------------------------------ */

export function ErfolgeContent({ stories }: { stories: SuccessStory[] }) {
  const t = useTranslations("successStories");

  return (
    <>
      {/* Hero Section — contained, rounded, gradient */}
      <section className="pt-6 sm:pt-8 lg:pt-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-linear-to-br from-foreground/90 to-primary/80 px-4 py-12 sm:py-16 lg:py-20">
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <AnimatedSection>
              <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-5xl">
                {t("heroTitle")}
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-base font-medium text-white/90 sm:mt-4 sm:text-lg">
                {t("heroSubtitle")}
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {stories.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-lg text-muted-foreground">{t("noStories")}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 sm:gap-8">
              {stories.map((story, index) => (
                <FullStoryCard
                  key={story.id}
                  story={story}
                  index={index}
                  classLabel={t("classLabel")}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
