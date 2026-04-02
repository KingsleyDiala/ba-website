"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion } from "motion/react";
import { AnimatedSection } from "@/components/shared/animated-section";
import { Button } from "@/components/ui/button";
import { PiArrowRight, PiPhone } from "react-icons/pi";

export function CtaSection() {
  const t = useTranslations("home.cta");

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-16 text-center sm:px-12 sm:py-20 lg:px-20">
            {/* Decorative elements */}
            <motion.div
              className="absolute -top-12 -right-12 size-48 rounded-full bg-white/5"
              animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.08, 0.05] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -bottom-16 -left-16 size-64 rounded-full bg-white/5"
              animate={{ scale: [1, 1.15, 1], opacity: [0.05, 0.1, 0.05] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />

            <div className="relative">
              <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                {t("title")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-white/80 sm:text-lg">
                {t("subtitle")}
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <motion.div
                  whileHover={{ y: -2, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="w-full sm:w-auto"
                >
                  <Link href="/anmeldung" className="block">
                    <Button
                      size="lg"
                      className="h-12 w-full rounded-lg border-2 border-transparent bg-white px-8 text-base font-bold text-secondary shadow-lg transition-all hover:border-white hover:bg-secondary hover:text-secondary-foreground sm:w-auto"
                    >
                      {t("button")}
                      <PiArrowRight className="ml-2 size-4" data-icon="inline-end" />
                    </Button>
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={{ y: -2, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="w-full sm:w-auto"
                >
                  <a href={`tel:${t("callPhone")}`} className="block">
                    <Button
                      size="lg"
                      variant="outline"
                      className="h-12 w-full rounded-lg border-2 border-white bg-transparent px-8 text-base font-bold text-white hover:bg-white/10 sm:w-auto"
                    >
                      <PiPhone className="mr-2 size-4" />
                      {t("call")}
                    </Button>
                  </a>
                </motion.div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
