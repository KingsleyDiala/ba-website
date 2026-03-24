"use client";

import { useTranslations } from "next-intl";
import { AnimatedSection } from "@/components/shared/animated-section";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { GraduationCap, Car, Clock, Trophy } from "lucide-react";

const features = [
  {
    key: "experience" as const,
    icon: GraduationCap,
    color: "bg-brand-100 text-brand-600",
  },
  {
    key: "vehicles" as const,
    icon: Car,
    color: "bg-accent-brand-100 text-accent-brand-600",
  },
  {
    key: "flexibility" as const,
    icon: Clock,
    color: "bg-brand-100 text-brand-600",
  },
  {
    key: "success" as const,
    icon: Trophy,
    color: "bg-accent-brand-100 text-accent-brand-600",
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
                <Card className="group/feature h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <CardHeader>
                    <div
                      className={`mb-3 flex size-12 items-center justify-center rounded-xl ${feature.color}`}
                    >
                      <Icon className="size-6" />
                    </div>
                    <CardTitle className="text-lg">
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
