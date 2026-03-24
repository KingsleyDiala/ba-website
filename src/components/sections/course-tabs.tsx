"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { AnimatedSection } from "@/components/shared/animated-section";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  PiCar,
  PiMotorcycle,
  PiTruck,
  PiBus,
  PiBookOpen,
  PiRoadHorizon,
  PiMountains,
  PiMoon,
  PiArrowRight,
  PiStar,
} from "react-icons/pi";
import type { IconType } from "react-icons";

/* ------------------------------------------------------------------ */
/* Course data                                                        */
/* ------------------------------------------------------------------ */

type Course = {
  classId: string;
  name: string;
  description: string;
  category: "car" | "motorcycle" | "truck" | "bus";
  baseFee: number;
  perLesson: number;
  theory: number;
  highway: number;
  rural: number;
  night: number;
  transmission?: "manual" | "automatic" | "both";
  popular?: boolean;
};

const courses: Course[] = [
  // PKW
  { classId: "B", name: "Klasse B", description: "PKW-Führerschein", category: "car", baseFee: 299, perLesson: 65, theory: 14, highway: 4, rural: 5, night: 3, transmission: "manual", popular: true },
  { classId: "BA", name: "Klasse BA", description: "PKW mit Automatikgetriebe", category: "car", baseFee: 299, perLesson: 65, theory: 14, highway: 4, rural: 5, night: 3, transmission: "automatic" },
  { classId: "B197", name: "Klasse B197", description: "PKW mit Schalt- und Automatikgetriebe", category: "car", baseFee: 299, perLesson: 65, theory: 14, highway: 4, rural: 5, night: 3, transmission: "both" },
  { classId: "BF17", name: "Klasse BF17", description: "Begleitetes Fahren ab 17", category: "car", baseFee: 299, perLesson: 65, theory: 14, highway: 4, rural: 5, night: 3, transmission: "manual" },
  { classId: "BE", name: "Klasse BE", description: "PKW mit Anhänger bis 7.000 kg", category: "car", baseFee: 299, perLesson: 65, theory: 0, highway: 1, rural: 3, night: 1 },
  { classId: "B96", name: "Klasse B96", description: "PKW mit Anhänger bis 4.250 kg", category: "car", baseFee: 299, perLesson: 65, theory: 2, highway: 0, rural: 0, night: 0 },
  // Motorrad
  { classId: "A", name: "Klasse A", description: "Motorradführerschein für unbegrenzte Leistung", category: "motorcycle", baseFee: 299, perLesson: 65, theory: 16, highway: 4, rural: 5, night: 3 },
  { classId: "A1", name: "Klasse A1", description: "Motorradführerschein bis 125 cm³", category: "motorcycle", baseFee: 299, perLesson: 65, theory: 16, highway: 4, rural: 5, night: 3 },
  { classId: "A2", name: "Klasse A2", description: "Motorradführerschein bis 35 kW", category: "motorcycle", baseFee: 299, perLesson: 65, theory: 16, highway: 4, rural: 5, night: 3 },
  { classId: "AM", name: "Klasse AM", description: "Rollerschein bis 45 km/h", category: "motorcycle", baseFee: 299, perLesson: 65, theory: 14, highway: 0, rural: 0, night: 0 },
  { classId: "MO", name: "Mofa", description: "Mofa-Führerschein", category: "motorcycle", baseFee: 299, perLesson: 65, theory: 6, highway: 0, rural: 0, night: 0 },
  // LKW
  { classId: "C", name: "Klasse C", description: "LKW-Führerschein", category: "truck", baseFee: 399, perLesson: 115, theory: 16, highway: 2, rural: 5, night: 3 },
  { classId: "C1", name: "Klasse C1", description: "LKW bis 7,5 t", category: "truck", baseFee: 399, perLesson: 115, theory: 12, highway: 1, rural: 3, night: 1 },
  { classId: "CE", name: "Klasse CE", description: "LKW mit Anhänger", category: "truck", baseFee: 399, perLesson: 115, theory: 4, highway: 2, rural: 5, night: 3 },
  { classId: "C1E", name: "Klasse C1E", description: "LKW bis 7,5 t mit Anhänger", category: "truck", baseFee: 399, perLesson: 115, theory: 4, highway: 1, rural: 3, night: 1 },
  // Bus
  { classId: "D", name: "Klasse D", description: "Bus-Führerschein", category: "bus", baseFee: 449, perLesson: 125, theory: 24, highway: 4, rural: 8, night: 4 },
  { classId: "D1", name: "Klasse D1", description: "Kleinbus bis 16 Plätze", category: "bus", baseFee: 449, perLesson: 125, theory: 16, highway: 2, rural: 4, night: 2 },
  { classId: "DE", name: "Klasse DE", description: "Bus mit Anhänger", category: "bus", baseFee: 449, perLesson: 125, theory: 4, highway: 2, rural: 4, night: 2 },
];

type CategoryKey = "car" | "motorcycle" | "truck" | "bus";

const categoryMeta: {
  key: CategoryKey;
  icon: IconType;
}[] = [
  { key: "car", icon: PiCar },
  { key: "motorcycle", icon: PiMotorcycle },
  { key: "truck", icon: PiTruck },
  { key: "bus", icon: PiBus },
];

/* ------------------------------------------------------------------ */
/* Pill Filter                                                        */
/* ------------------------------------------------------------------ */

function CategoryPills({
  active,
  onChange,
}: {
  active: "all" | CategoryKey;
  onChange: (v: "all" | CategoryKey) => void;
}) {
  const t = useTranslations("courses.categories");

  const pills: { value: "all" | CategoryKey; icon?: IconType }[] = [
    { value: "all" },
    { value: "car", icon: PiCar },
    { value: "motorcycle", icon: PiMotorcycle },
    { value: "truck", icon: PiTruck },
    { value: "bus", icon: PiBus },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {pills.map((pill) => {
        const Icon = pill.icon;
        const isActive = active === pill.value;
        return (
          <button
            key={pill.value}
            onClick={() => onChange(pill.value)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200",
              isActive
                ? "bg-white font-bold text-primary shadow-lg ring-2 ring-white"
                : "border border-white/10 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
            )}
          >
            {Icon && <Icon className="size-4" />}
            {t(pill.value)}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Course Card                                                        */
/* ------------------------------------------------------------------ */

function TransmissionBadge({ type }: { type: "manual" | "automatic" | "both" }) {
  const t = useTranslations("courses.transmission");
  const styles = {
    manual: "bg-muted text-muted-foreground",
    automatic: "bg-blue-50 text-primary",
    both: "bg-purple-50 text-purple-700",
  };
  return (
    <span className={cn("inline-block rounded-full px-2.5 py-1 text-xs font-semibold", styles[type])}>
      {t(type)}
    </span>
  );
}

function CourseCard({ course }: { course: Course }) {
  const t = useTranslations("courses");
  const catIcon = categoryMeta.find((c) => c.key === course.category);
  const CatIcon = catIcon?.icon ?? PiCar;

  const features: { icon: IconType; label: string }[] = [];
  if (course.theory > 0) features.push({ icon: PiBookOpen, label: t("theoryHours", { count: course.theory }) });
  if (course.highway > 0) features.push({ icon: PiRoadHorizon, label: t("highwayDrives", { count: course.highway }) });
  if (course.rural > 0) features.push({ icon: PiMountains, label: t("ruralDrives", { count: course.rural }) });
  if (course.night > 0) features.push({ icon: PiMoon, label: t("nightDrives", { count: course.night }) });

  return (
    <div className="group relative flex h-full flex-col rounded-xl border border-border bg-card transition-shadow duration-300 hover:shadow-lg">
      {/* Popular badge */}
      {course.popular && (
        <div className="absolute -top-3 right-4 z-10 flex items-center gap-1 rounded-full bg-green-600 px-3 py-1 text-xs font-bold text-white shadow-md">
          <PiStar className="size-3" />
          {t("mostPopular")}
        </div>
      )}

      {/* Card top */}
      <div className="flex items-start justify-between p-5 pb-0">
        <div className="space-y-1">
          {course.transmission && (
            <TransmissionBadge type={course.transmission} />
          )}
          <h3 className="text-xl font-bold text-foreground transition-colors group-hover:text-primary">
            {course.name}
          </h3>
        </div>
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <CatIcon className="size-6" />
        </div>
      </div>

      {/* Description */}
      <p className="px-5 pt-1 text-sm text-muted-foreground">
        {course.description}
      </p>

      {/* Features */}
      <div className="flex flex-1 flex-col px-5 pt-4">
        <ul className="space-y-2">
          {features.map((f) => {
            const FIcon = f.icon;
            return (
              <li key={f.label} className="flex items-center gap-2.5 text-sm">
                <FIcon className="size-4 shrink-0 text-primary" />
                <span className="text-muted-foreground">{f.label}</span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price section */}
      <div className="mt-4 border-t border-border p-5 pt-4">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          {t("baseFee")}
        </p>
        <div className="mt-1 flex items-baseline gap-1">
          <span className="text-3xl font-black text-foreground">
            &euro;{course.baseFee}
          </span>
        </div>
        {course.perLesson > 0 && (
          <p className="mt-1 text-sm text-muted-foreground">
            {t("perLesson")} &euro;{course.perLesson}
          </p>
        )}

        {/* CTA */}
        <Link href="/anmeldung" className="mt-4 block">
          <Button className="w-full rounded-lg bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground">
            {t("register")}
            <PiArrowRight className="ml-2 size-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Category Section                                                   */
/* ------------------------------------------------------------------ */

function CategorySection({ categoryKey }: { categoryKey: CategoryKey }) {
  const tc = useTranslations("courses.categories");
  const td = useTranslations("courses.categoryDescriptions");
  const catMeta = categoryMeta.find((c) => c.key === categoryKey);
  const CatIcon = catMeta?.icon ?? PiCar;
  const categoryCourses = courses.filter((c) => c.category === categoryKey);

  return (
    <section id={categoryKey}>
      <AnimatedSection>
        <div className="flex items-center gap-3 border-b border-border pb-4 mb-8">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 p-2.5">
            <CatIcon className="size-5 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground md:text-3xl">
              {tc(categoryKey)}
            </h2>
            <p className="text-sm text-muted-foreground">
              {td(categoryKey)}
            </p>
          </div>
        </div>
      </AnimatedSection>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
        {categoryCourses.map((course, index) => (
          <AnimatedSection key={course.classId} delay={0.05 * index}>
            <CourseCard course={course} />
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Main export — CourseTabs                                           */
/* ------------------------------------------------------------------ */

export function CourseTabs() {
  const [activeCategory, setActiveCategory] = useState<"all" | CategoryKey>("all");

  const visibleCategories =
    activeCategory === "all"
      ? (["car", "motorcycle", "truck", "bus"] as CategoryKey[])
      : [activeCategory];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-foreground/90 to-primary/80 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <AnimatedSection>
            <CoursesHeroContent />
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="mt-8">
              <CategoryPills active={activeCategory} onChange={setActiveCategory} />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Courses */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {visibleCategories.map((cat) => (
            <CategorySection key={cat} categoryKey={cat} />
          ))}
        </div>
      </section>
    </>
  );
}

/** Server-compatible hero text pulled from translations */
function CoursesHeroContent() {
  const t = useTranslations("courses.hero");
  return (
    <>
      <h1 className="text-4xl font-black text-white md:text-5xl lg:text-6xl">
        {t("title")}
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-lg font-medium text-white/90 md:text-xl">
        {t("subtitle")}
      </p>
    </>
  );
}
