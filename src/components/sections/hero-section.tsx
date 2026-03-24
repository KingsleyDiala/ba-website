"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";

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
              className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
            >
              {t("title")}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg lg:max-w-none"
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
                  className="h-12 w-full bg-white px-6 text-base font-semibold text-brand-700 hover:bg-white/90 sm:w-auto"
                >
                  {t("cta")}
                  <ArrowRight className="ml-2 size-4" data-icon="inline-end" />
                </Button>
              </Link>
              <Link href="/fuehrerscheine">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 w-full border-white/30 bg-transparent px-6 text-base font-semibold text-white hover:bg-white/10 hover:text-white sm:w-auto"
                >
                  {t("learnMore")}
                  <ChevronDown className="ml-2 size-4" data-icon="inline-end" />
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
