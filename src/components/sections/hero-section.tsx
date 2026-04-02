"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PiArrowRight, PiCaretDown } from "react-icons/pi";

interface HeroSectionProps {
  backgroundImage?: string;
}

export function HeroSection({ backgroundImage }: HeroSectionProps) {
  const t = useTranslations("home.hero");

  return (
    <section
      className={cn(
        "relative w-full overflow-hidden",
        backgroundImage
          ? "bg-foreground"
          : "bg-linear-to-r from-brand-700 via-brand-600 to-brand-500"
      )}
    >
      {/* Background image */}
      {backgroundImage && (
        <Image
          src={backgroundImage}
          alt="BA Fahrschule Hintergrundbild"
          fill
          className="object-cover"
          loading="eager"
          fetchPriority="high"
        />
      )}

      {/* Dark gradient overlay */}
      <div
        className={cn(
          "absolute inset-0",
          backgroundImage
            ? "bg-linear-to-r from-black/65 to-black/30"
            : "bg-linear-to-r from-black/20 to-transparent"
        )}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-125 max-w-7xl items-center px-4 py-20 sm:min-h-150 sm:px-8 sm:py-24 lg:min-h-175 lg:px-8 lg:py-32">
        <div className="w-full text-center md:max-w-[600px] md:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-3xl font-black leading-tight tracking-tight text-white drop-shadow-lg sm:text-4xl lg:text-5xl xl:text-6xl"
          >
            {t("title")}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
            className="mt-6 text-base font-medium leading-relaxed text-gray-100 drop-shadow-md sm:text-lg md:text-xl"
          >
            {t("subtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start"
          >
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <Link href="/anmeldung">
                <Button
                  size="lg"
                  className="h-12 w-full rounded-lg bg-primary px-8 text-base font-bold text-white shadow-lg shadow-primary/40 transition-all hover:bg-primary/90 sm:w-auto"
                >
                  {t("cta")}
                  <PiArrowRight className="ml-2 size-4" data-icon="inline-end" />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <Link href="/fuehrerscheine">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 w-full rounded-lg border border-white/30 bg-white/10 px-8 text-base font-bold text-white backdrop-blur-md transition-all hover:bg-white/20 hover:text-white sm:w-auto"
                >
                  {t("learnMore")}
                  <PiCaretDown className="ml-2 size-4" data-icon="inline-end" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
