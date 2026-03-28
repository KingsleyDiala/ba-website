"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { AnimatedSection } from "@/components/shared/animated-section";
import { PiGraduationCap, PiCar, PiClock, PiTrophy, PiTranslate, PiMapPinArea } from "react-icons/pi";

const features = [
  {
    key: "experience" as const,
    icon: PiGraduationCap,
  },
  {
    key: "vehicles" as const,
    icon: PiCar,
  },
  {
    key: "flexibility" as const,
    icon: PiClock,
  },
  {
    key: "success" as const,
    icon: PiTrophy,
  },
  {
    key: "multilingual" as const,
    icon: PiTranslate,
  },
  {
    key: "locations" as const,
    icon: PiMapPinArea,
  },
];

export function WhyUsSection() {
  const t = useTranslations("home.whyUs");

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

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <AnimatedSection key={feature.key} delay={0.15 * index}>
                <motion.div
                  className="flex h-full flex-col items-center rounded-xl border border-border bg-card p-8 text-center shadow-sm transition-shadow duration-300 hover:shadow-md"
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <motion.div
                    className="mb-6 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  >
                    <Icon className="size-8" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-foreground">
                    {t(`${feature.key}.title`)}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                    {t(`${feature.key}.description`)}
                  </p>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
