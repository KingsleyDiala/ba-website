"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { PiArrowRight, PiCaretDown } from "react-icons/pi";

export function HeroSection() {
  const t = useTranslations("home.hero");

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-24 -right-24 size-96 rounded-full bg-accent-brand-300" />
        <div className="absolute -bottom-32 -left-32 size-[500px] rounded-full bg-accent-brand-400" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-4xl font-black text-white sm:text-5xl lg:text-6xl"
            >
              {t("title")}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
              className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-white/90 sm:text-lg lg:max-w-none"
            >
              {t("subtitle")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start"
            >
              <Link href="/anmeldung">
                <Button
                  size="lg"
                  className="h-12 w-full rounded-full bg-foreground px-6 text-base font-semibold text-background hover:bg-secondary hover:text-secondary-foreground sm:w-auto"
                >
                  {t("cta")}
                  <PiArrowRight className="ml-2 size-4" data-icon="inline-end" />
                </Button>
              </Link>
              <Link href="/fuehrerscheine">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 w-full rounded-full border border-white/20 bg-white/10 px-6 text-base font-semibold text-white backdrop-blur-sm hover:bg-white/20 hover:text-white sm:w-auto"
                >
                  {t("learnMore")}
                  <PiCaretDown className="ml-2 size-4" data-icon="inline-end" />
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Right placeholder (hero image) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
              <div className="text-center">
                <div className="mx-auto flex size-20 items-center justify-center rounded-2xl bg-white/20">
                  <span className="text-3xl font-bold text-white">BA</span>
                </div>
                <p className="mt-4 text-sm text-white/60">Hero Image Placeholder</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
