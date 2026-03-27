"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { AnimatedSection } from "@/components/shared/animated-section";
import { PiSteeringWheel } from "react-icons/pi";

const STEPS = ["choose", "start", "pass"] as const;

export function HowItWorksSection() {
  const t = useTranslations("home.howItWorks");

  return (
    <section className="overflow-hidden py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        <div className="relative text-center">
          <div className="pointer-events-none absolute inset-x-0 -top-2 flex justify-center opacity-[0.03] sm:top-2">
            <PiSteeringWheel className="size-60 sm:size-72 lg:size-80" />
          </div>

          <AnimatedSection>
            <p className="relative text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {t("label")}
            </p>
            <div className="mx-auto mt-3 flex items-center justify-center gap-1.5">
              <div className="h-0.5 w-10 rounded-full bg-primary" />
              <div className="size-1.5 rounded-full bg-primary" />
              <div className="size-1.5 rounded-full bg-primary/50" />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <h2 className="relative mt-5 text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl xl:text-5xl">
              {t("title")}
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <p className="relative mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
              {t("subtitle")}
            </p>
          </AnimatedSection>
        </div>

        {/* ── Steps — Mobile (stacked circles) ── */}
        <div className="relative mt-12 flex flex-col items-center gap-6 lg:hidden">
          {STEPS.map((step, i) => {
            const isCenter = i === 1;
            return (
              <AnimatedSection key={step} delay={0.1 * i}>
                <div className="flex flex-col items-center text-center">
                  {/* Badge */}
                  <motion.div
                    className={`relative z-10 -mb-5 flex size-10 items-center justify-center rounded-full text-sm font-bold shadow-md ${
                      isCenter
                        ? "border-2 border-border bg-card text-foreground"
                        : "bg-primary text-primary-foreground shadow-primary/20"
                    }`}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + 0.1 * i, type: "spring", stiffness: 300 }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </motion.div>

                  {/* Circle */}
                  <div
                    className={`flex items-center justify-center rounded-full ${
                      isCenter
                        ? "size-64 border-[6px] border-muted/40 bg-primary shadow-2xl shadow-primary/25 sm:size-72"
                        : "size-64 border-[6px] border-muted bg-card shadow-xl sm:size-72"
                    }`}
                  >
                    <div
                      className={`flex items-center justify-center rounded-full border sm:size-60 ${
                        isCenter
                          ? "size-52 border-primary-foreground/15"
                          : "size-52 border-border/50"
                      }`}
                    >
                      <div className="max-w-[80%]">
                        <h3
                          className={`text-base font-bold leading-snug sm:text-lg ${
                            isCenter ? "text-primary-foreground" : "text-foreground"
                          }`}
                        >
                          {t(`${step}.title`)}
                        </h3>
                        <p
                          className={`mt-2 text-xs leading-relaxed sm:text-sm ${
                            isCenter ? "text-primary-foreground/80" : "text-muted-foreground"
                          }`}
                        >
                          {t(`${step}.description`)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* ── Steps — Desktop ── */}
        <div className="relative mt-20 hidden lg:block xl:mt-24">
          <div className="relative grid grid-cols-3 items-start gap-4 xl:gap-6">
            {/* ── Step 1 (top) ── */}
            <AnimatedSection delay={0.15}>
              <motion.div
                className="flex flex-col items-center text-center"
                whileHover={{ y: 10 }}
                transition={{ type: "tween", duration: 0.6, ease: "easeOut" }}
              >
                <div className="relative z-10 -mb-6 flex size-13 items-center justify-center rounded-full bg-primary text-base font-bold text-primary-foreground shadow-lg shadow-primary/20">
                  01
                </div>
                <div className="flex size-72 items-center justify-center rounded-full border-[6px] border-muted bg-card shadow-xl xl:size-80">
                  <div className="flex size-60 items-center justify-center rounded-full border border-border/50 xl:size-68">
                    <div className="max-w-[80%]">
                      <h3 className="text-xl font-bold leading-snug text-foreground xl:text-2xl">
                        {t("choose.title")}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground xl:text-base">
                        {t("choose.description")}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>

            {/* ── Step 2 (center, lower) ── */}
            <AnimatedSection delay={0.25}>
              <motion.div
                className="flex flex-col items-center pt-16 text-center xl:pt-20"
                whileHover={{ y: 10 }}
                transition={{ type: "tween", duration: 0.6, ease: "easeOut" }}
              >
                <div className="flex size-72 items-center justify-center rounded-full border-[6px] border-muted/40 bg-primary shadow-2xl shadow-primary/25 xl:size-80">
                  <div className="flex size-60 items-center justify-center rounded-full border border-primary-foreground/15 xl:size-68">
                    <div className="max-w-[80%]">
                      <h3 className="text-xl font-bold leading-snug text-primary-foreground xl:text-2xl">
                        {t("start.title")}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-primary-foreground/80 xl:text-base">
                        {t("start.description")}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="relative z-10 -mt-6 flex size-13 items-center justify-center rounded-full border-2 border-border bg-card text-base font-bold text-foreground shadow-sm">
                  02
                </div>
              </motion.div>
            </AnimatedSection>

            {/* ── Step 3 (top) ── */}
            <AnimatedSection delay={0.35}>
              <motion.div
                className="flex flex-col items-center text-center"
                whileHover={{ y: 10 }}
                transition={{ type: "tween", duration: 0.6, ease: "easeOut" }}
              >
                <div className="relative z-10 -mb-6 flex size-13 items-center justify-center rounded-full bg-primary text-base font-bold text-primary-foreground shadow-lg shadow-primary/20">
                  03
                </div>
                <div className="flex size-72 items-center justify-center rounded-full border-[6px] border-muted bg-card shadow-xl xl:size-80">
                  <div className="flex size-60 items-center justify-center rounded-full border border-border/50 xl:size-68">
                    <div className="max-w-[80%]">
                      <h3 className="text-xl font-bold leading-snug text-foreground xl:text-2xl">
                        {t("pass.title")}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground xl:text-base">
                        {t("pass.description")}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
