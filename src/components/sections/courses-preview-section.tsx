"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion } from "motion/react";
import { AnimatedSection } from "@/components/shared/animated-section";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PiCar, PiMotorcycle, PiTruck, PiBus, PiArrowRight } from "react-icons/pi";

const courseCategories = [
  { key: "car" as const, icon: PiCar, classes: "B, B197, BF17, BE" },
  { key: "motorcycle" as const, icon: PiMotorcycle, classes: "A, A1, A2, AM" },
  { key: "truck" as const, icon: PiTruck, classes: "C, CE, C1, C1E" },
  { key: "bus" as const, icon: PiBus, classes: "D, DE, D1, D1E" },
];

export function CoursesPreviewSection() {
  const t = useTranslations("home.courses");
  const tc = useTranslations("courses.categories");

  return (
    <section className="bg-muted/50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
            {t("title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            {t("subtitle")}
          </p>
        </AnimatedSection>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {courseCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <AnimatedSection key={category.key} delay={0.1 * index}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Card className="group h-full rounded-xl border border-border text-center transition-shadow duration-300 hover:shadow-lg">
                    <CardHeader className="flex flex-col items-center">
                      <motion.div
                        className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      >
                        <Icon className="size-7" />
                      </motion.div>
                      <CardTitle className="mt-4 text-xl">
                        {tc(category.key)}
                      </CardTitle>
                      <p className="text-base text-muted-foreground sm:text-sm">
                        {category.classes}
                      </p>
                    </CardHeader>
                  </Card>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>

        <AnimatedSection className="mt-10 text-center" delay={0.4}>
          <Link href="/fuehrerscheine">
            <Button
              variant="outline"
              size="lg"
              className="h-11 rounded-full"
            >
              {t("viewAll")}
              <PiArrowRight className="ml-2 size-4" data-icon="inline-end" />
            </Button>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
