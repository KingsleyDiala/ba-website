"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { AnimatedSection } from "@/components/shared/animated-section";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CtaSection() {
  const t = useTranslations("home.cta");

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 px-6 py-16 text-center sm:px-12 sm:py-20 lg:px-20">
            {/* Decorative elements */}
            <div className="absolute -top-12 -right-12 size-48 rounded-full bg-white/5" />
            <div className="absolute -bottom-16 -left-16 size-64 rounded-full bg-white/5" />

            <div className="relative">
              <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                {t("title")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-white/80 sm:text-lg">
                {t("subtitle")}
              </p>
              <div className="mt-8">
                <Link href="/anmeldung">
                  <Button
                    size="lg"
                    className="h-12 bg-white px-8 text-base font-semibold text-brand-700 hover:bg-white/90"
                  >
                    {t("button")}
                    <ArrowRight className="ml-2 size-4" data-icon="inline-end" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
