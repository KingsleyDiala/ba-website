"use client";

import { useTranslations } from "next-intl";
import { AnimatedSection } from "@/components/shared/animated-section";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { PiGraduationCap, PiCar, PiClock, PiTrophy } from "react-icons/pi";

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

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <AnimatedSection key={feature.key} delay={0.1 * index}>
                <Card className="group/feature h-full rounded-xl border border-border transition-shadow duration-300 hover:shadow-lg">
                  <CardHeader>
                    <div className="mb-3 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="size-6" />
                    </div>
                    <CardTitle className="text-lg font-bold">
                      {t(`${feature.key}.title`)}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed">
                      {t(`${feature.key}.description`)}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
