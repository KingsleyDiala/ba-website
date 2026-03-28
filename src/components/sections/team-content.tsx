"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import { AnimatedSection } from "@/components/shared/animated-section";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";
import {
  PiGear,
  PiGlobe,
  PiCar,
  PiMapPin,
  PiArrowRight,
} from "react-icons/pi";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export interface Instructor {
  name: string;
  languages: string[];
  specializations: string[];
  classes: string[];
  branch: string;
  experience: number;
  image?: string;
}

/* ------------------------------------------------------------------ */
/* Filter constants                                                    */
/* ------------------------------------------------------------------ */

const LICENSE_FILTERS = ["Alle", "PKW", "Motorrad", "LKW", "Bus"] as const;
const LANGUAGE_FILTERS = [
  "Alle",
  "Deutsch",
  "Englisch",
  "Arabisch",
  "Ukrainisch",
  "Französisch",
] as const;

type LicenseFilter = (typeof LICENSE_FILTERS)[number];
type LanguageFilter = (typeof LANGUAGE_FILTERS)[number];

/* ------------------------------------------------------------------ */
/* Filter label mapping keys                                           */
/* ------------------------------------------------------------------ */

const LICENSE_KEY_MAP: Record<LicenseFilter, string> = {
  Alle: "filterAll",
  PKW: "filterPKW",
  Motorrad: "filterMotorrad",
  LKW: "filterLKW",
  Bus: "filterBus",
};

const LANGUAGE_KEY_MAP: Record<LanguageFilter, string> = {
  Alle: "filterAll",
  Deutsch: "filterDeutsch",
  Englisch: "filterEnglisch",
  Arabisch: "filterArabisch",
  Ukrainisch: "filterUkrainisch",
  Französisch: "filterFranzoesisch",
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

function getRole(
  specializations: string[],
  t: ReturnType<typeof useTranslations>
): string {
  if (specializations.length === 1) {
    const spec = specializations[0];
    if (spec === "PKW") return t("role.pkw");
    if (spec === "Motorrad") return t("role.motorcycle");
    if (spec === "LKW") return t("role.truck");
    if (spec === "Bus") return t("role.bus");
  }
  const types = specializations.join(" & ");
  return t("role.multi", { types });
}

/* ------------------------------------------------------------------ */
/* Filter Pill                                                         */
/* ------------------------------------------------------------------ */

function FilterPill({
  label,
  active,
  onClick,
  layoutId,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  layoutId: string;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={cn(
        "relative flex min-h-11 items-center gap-2 rounded-lg px-4 text-base font-medium transition-colors",
        active
          ? "text-primary-foreground"
          : "border border-border bg-card text-foreground hover:border-primary/40"
      )}
      whileTap={{ scale: 0.97 }}
    >
      {active && (
        <motion.div
          layoutId={layoutId}
          className="absolute inset-0 rounded-lg bg-primary shadow-sm"
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      )}
      <span className="relative z-10">{label}</span>
    </motion.button>
  );
}

/* ------------------------------------------------------------------ */
/* Instructor Card                                                     */
/* ------------------------------------------------------------------ */

function InstructorCard({
  instructor,
  t,
}: {
  instructor: Instructor;
  t: ReturnType<typeof useTranslations>;
}) {
  const initials = getInitials(instructor.name);
  const role = getRole(instructor.specializations, t);

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-md">
      {/* Photo area / Initials placeholder */}
      <div className="relative aspect-4/5 w-full overflow-hidden bg-muted">
        {instructor.image ? (
          <Image
            src={instructor.image}
            alt={instructor.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-400 to-brand-600 transition-transform duration-500 group-hover:scale-105">
            <span className="text-6xl font-bold text-white select-none sm:text-7xl">
              {initials}
            </span>
          </div>
        )}

        {/* Experience badge */}
        <div className="absolute right-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs font-bold text-primary shadow-sm backdrop-blur-sm">
          {t("yearsExperience", { count: instructor.experience })}
        </div>
      </div>

      {/* Content area */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-foreground">{instructor.name}</h3>
        <p className="mt-1 text-sm font-medium text-primary">{role}</p>

        {/* Info rows */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <PiGear className="size-4 shrink-0" />
            <span>{t("transmissionBoth")}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <PiGlobe className="size-4 shrink-0" />
            <span>{instructor.languages.join(", ")}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <PiCar className="size-4 shrink-0" />
            <span>
              {t("classesLabel", { classes: instructor.classes.join(", ") })}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <PiMapPin className="size-4 shrink-0" />
            <span>{instructor.branch}</span>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-auto pt-6">
          <Link href="/anmeldung" className="block">
            <Button className="w-full" size="lg">
              {t("bookWith")}
              <PiArrowRight className="ml-2 size-4" data-icon="inline-end" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Team Content (exported)                                             */
/* ------------------------------------------------------------------ */

export function TeamContent({
  instructors,
}: {
  instructors: Instructor[];
}) {
  const t = useTranslations("team");

  const [licenseFilter, setLicenseFilter] = useState<LicenseFilter>("Alle");
  const [languageFilter, setLanguageFilter] =
    useState<LanguageFilter>("Alle");

  const filtered = useMemo(() => {
    return instructors.filter((inst) => {
      const matchesLicense =
        licenseFilter === "Alle" ||
        inst.specializations.includes(licenseFilter) ||
        inst.classes.some((c) =>
          licenseFilter === "PKW"
            ? c.startsWith("B") || c === "BF17"
            : licenseFilter === "Motorrad"
              ? c.startsWith("A") || c === "AM"
              : licenseFilter === "LKW"
                ? c.startsWith("C")
                : licenseFilter === "Bus"
                  ? c.startsWith("D")
                  : false
        );
      const matchesLanguage =
        languageFilter === "Alle" ||
        inst.languages.includes(languageFilter);
      return matchesLicense && matchesLanguage;
    });
  }, [instructors, licenseFilter, languageFilter]);

  return (
    <>
      {/* Filter Bar — Stitch-inspired */}
      <AnimatedSection className="mt-10" delay={0.1}>
        <LayoutGroup>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            {/* License filter */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 self-center text-xs font-bold uppercase tracking-widest text-muted-foreground">
                {t("filterLicense")}
              </span>
              {LICENSE_FILTERS.map((filter) => (
                <FilterPill
                  key={filter}
                  label={t(LICENSE_KEY_MAP[filter])}
                  active={licenseFilter === filter}
                  onClick={() => setLicenseFilter(filter)}
                  layoutId="license-filter"
                />
              ))}
            </div>

            {/* Language filter */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 self-center text-xs font-bold uppercase tracking-widest text-muted-foreground">
                {t("filterLanguage")}
              </span>
              {LANGUAGE_FILTERS.map((filter) => (
                <FilterPill
                  key={filter}
                  label={t(LANGUAGE_KEY_MAP[filter])}
                  active={languageFilter === filter}
                  onClick={() => setLanguageFilter(filter)}
                  layoutId="language-filter"
                />
              ))}
            </div>
          </div>
        </LayoutGroup>
      </AnimatedSection>

      {/* Instructor Grid */}
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
        <AnimatePresence mode="popLayout">
          {filtered.map((instructor, index) => (
            <motion.div
              key={instructor.name}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, delay: index * 0.05 }}
            >
              <InstructorCard instructor={instructor} t={t} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Empty state */}
      <AnimatePresence>
        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-16 text-center"
          >
            <p className="text-lg text-muted-foreground">
              {t("noResults")}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
