"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { motion } from "motion/react";
import { Link } from "@/i18n/navigation";
import { AnimatedSection } from "@/components/shared/animated-section";
import { Button } from "@/components/ui/button";
import {
  PiShieldCheck,
  PiSteeringWheel,
  PiChalkboardTeacher,
  PiArrowRight,
} from "react-icons/pi";
import type { IconType } from "react-icons";

/* ------------------------------------------------------------------ */
/* Benefit config                                                      */
/* ------------------------------------------------------------------ */

type BenefitDef = {
  key: string;
  icon: IconType;
};

const BENEFITS: BenefitDef[] = [
  { key: "safety", icon: PiShieldCheck },
  { key: "practice", icon: PiSteeringWheel },
  { key: "teachers", icon: PiChalkboardTeacher },
];

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

interface BenefitsSectionProps {
  title?: string;
  subtitle?: string;
}

export function BenefitsSection({ title, subtitle }: BenefitsSectionProps) {
  const t = useTranslations("home.benefits");

  const sectionTitle = title || t("title");
  const sectionSubtitle = subtitle || t("subtitle");

  return (
    <section className="overflow-hidden bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          {/* ---- Left: Image ---- */}
          <AnimatedSection className="flex items-center">
            <motion.div
              className="relative mx-auto min-h-96 w-full sm:min-h-125 lg:min-h-full lg:max-w-none"
              animate={{
                x: [6, -6, 6],
                y: [6, -6, 6],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Image
                src="/images/benefits-driving.jpg"
                alt={t("imageAlt")}
                fill
                loading="lazy"
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
          </AnimatedSection>

          {/* ---- Right: Content ---- */}
          <div className="relative overflow-visible">
            {/* Label */}
            <AnimatedSection>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {t("label")}
              </p>
              {/* Decorative line */}
              <div className="mt-3 flex items-center gap-1.5">
                <div className="h-0.5 w-10 rounded-full bg-primary" />
                <div className="size-1.5 rounded-full bg-primary" />
                <div className="size-1.5 rounded-full bg-primary/50" />
              </div>
            </AnimatedSection>

            {/* Heading */}
            <AnimatedSection delay={0.1}>
              <h2 className="mt-5 text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
                {sectionTitle}
              </h2>
            </AnimatedSection>

            {/* Description */}
            <AnimatedSection delay={0.15}>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {sectionSubtitle}
              </p>
            </AnimatedSection>

            {/* Benefit items */}
            <div className="mt-8 space-y-6 sm:mt-10">
              {BENEFITS.map((benefit, i) => {
                const Icon = benefit.icon;
                return (
                  <AnimatedSection key={benefit.key} delay={0.2 + 0.1 * i}>
                    <div className="flex gap-4">
                      <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/5">
                        <Icon className="size-7 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-foreground sm:text-lg">
                          {t(`${benefit.key}.title`)}
                        </h3>
                        <p className="mt-1 text-base leading-relaxed text-muted-foreground sm:text-sm">
                          {t(`${benefit.key}.description`)}
                        </p>
                      </div>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>

            {/* CTA Button */}
            <AnimatedSection delay={0.5}>
              <div className="mt-8 sm:mt-10">
                <Link href="/anmeldung">
                  <Button
                    variant="outline"
                    size="lg"
                    className="group h-12 rounded-lg border-2 border-foreground px-8 text-sm font-bold text-foreground transition-all hover:bg-foreground hover:text-background"
                  >
                    {t("cta")}
                    <PiArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </AnimatedSection>

            {/* Traffic cones decoration — bottom right */}
            <div className="pointer-events-none absolute -bottom-12 -right-32 z-0 hidden lg:block xl:-right-44">
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src="/images/traffic-cones.png"
                  alt=""
                  width={340}
                  height={300}
                  loading="lazy"
                  className="h-auto w-auto"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
