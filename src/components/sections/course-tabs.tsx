"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { AnimatedSection } from "@/components/shared/animated-section";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";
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
  PiAnchor,
  PiDrone,
  PiTractor,
  PiChalkboardTeacher,
  PiCertificate,
  PiDotsThree,
} from "react-icons/pi";
import type { IconType } from "react-icons";
import { FALLBACK_COURSES, type CourseDisplay } from "@/lib/course-mapper";

/* ------------------------------------------------------------------ */
/* Course data                                                        */
/* ------------------------------------------------------------------ */

export type { CourseDisplay };

type CategoryKey = "car" | "motorcycle" | "truck" | "bus" | "boat" | "drone" | "tractor" | "seminar" | "qualification" | "other";

const categoryMeta: {
  key: CategoryKey;
  icon: IconType;
}[] = [
  { key: "car", icon: PiCar },
  { key: "motorcycle", icon: PiMotorcycle },
  { key: "truck", icon: PiTruck },
  { key: "bus", icon: PiBus },
  { key: "boat", icon: PiAnchor },
  { key: "drone", icon: PiDrone },
  { key: "tractor", icon: PiTractor },
  { key: "seminar", icon: PiChalkboardTeacher },
  { key: "qualification", icon: PiCertificate },
  { key: "other", icon: PiDotsThree },
];

/* ------------------------------------------------------------------ */
/* Pill Filter                                                        */
/* ------------------------------------------------------------------ */

function CategoryPills({
  active,
  onChange,
  availableCategories,
}: {
  active: "all" | CategoryKey;
  onChange: (v: "all" | CategoryKey) => void;
  availableCategories: CategoryKey[];
}) {
  const t = useTranslations("courses.categories");

  const pills: { value: "all" | CategoryKey; icon?: IconType }[] = [
    { value: "all" },
    ...availableCategories.map((cat) => {
      const meta = categoryMeta.find((m) => m.key === cat);
      return { value: cat, icon: meta?.icon };
    }),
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
            aria-pressed={isActive}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2.5 text-base font-medium transition-all duration-200 sm:px-5 sm:text-sm",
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

function CourseCard({ course }: { course: CourseDisplay }) {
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
      <div className="flex items-start justify-between p-4 pb-0 sm:p-5 sm:pb-0">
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
      <p className="px-4 pt-1 text-base text-muted-foreground sm:px-5 sm:text-sm">
        {course.description}
      </p>

      {/* Features */}
      <div className="flex flex-1 flex-col px-4 pt-4 sm:px-5">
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

      {/* Price + CTA section */}
      <div className="mt-4 border-t border-border p-4 pt-4 sm:p-5 sm:pt-4">
        {course.baseFee > 0 && (
          <>
            <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              {t("baseFee")}
            </p>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-3xl font-black text-foreground">
                {formatPrice(course.baseFee)}
              </span>
            </div>
            {course.perLesson > 0 && (
              <p className="mt-1 text-sm text-muted-foreground">
                {t("perLesson")} {formatPrice(course.perLesson)}
              </p>
            )}
          </>
        )}

        {/* CTAs */}
        <div className={cn("flex flex-col gap-2", course.baseFee > 0 && "mt-4")}>
          <Link href={{ pathname: "/anmeldung", query: { class: course.classId } }} className="block">
            <Button className="w-full rounded-lg bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground">
              {t("register")}
              <PiArrowRight className="ml-2 size-4" />
            </Button>
          </Link>
          <Link href={`/fuehrerscheine/${course.classId}`} className="block">
            <Button variant="outline" className="w-full rounded-lg">
              {t("learnMore")}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Category Section                                                   */
/* ------------------------------------------------------------------ */

function CategorySection({
  categoryKey,
  courses,
}: {
  categoryKey: CategoryKey;
  courses: CourseDisplay[];
}) {
  const tc = useTranslations("courses.categories");
  const td = useTranslations("courses.categoryDescriptions");
  const catMeta = categoryMeta.find((c) => c.key === categoryKey);
  const CatIcon = catMeta?.icon ?? PiCar;
  const categoryCourses = courses.filter((c) => c.category === categoryKey);

  if (categoryCourses.length === 0) return null;

  return (
    <section id={categoryKey}>
      <AnimatedSection>
        <div className="flex items-center gap-3 border-b border-border pb-4 mb-8">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 p-2.5">
            <CatIcon className="size-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl md:text-3xl">
              {tc(categoryKey)}
            </h2>
            <p className="text-base text-muted-foreground sm:text-sm">
              {td(categoryKey)}
            </p>
          </div>
        </div>
      </AnimatedSection>

      <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:gap-8 xl:grid-cols-3">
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

const categoryOrder: CategoryKey[] = ["car", "motorcycle", "truck", "bus", "boat", "drone", "tractor", "seminar", "qualification", "other"];

export function CourseTabs({
  courses,
  heroImageUrl,
  initialCategory,
}: {
  courses?: CourseDisplay[];
  heroImageUrl?: string;
  initialCategory?: string;
}) {
  const validInitial = initialCategory && categoryOrder.includes(initialCategory as CategoryKey)
    ? (initialCategory as CategoryKey)
    : "all";
  const [activeCategory, setActiveCategory] = useState<"all" | CategoryKey>(validInitial);

  const allCourses = courses && courses.length > 0 ? courses : FALLBACK_COURSES;

  // Derive available categories from actual courses, preserving display order
  const availableCategories = categoryOrder.filter((cat) =>
    allCourses.some((c) => c.category === cat)
  );

  const visibleCategories =
    activeCategory === "all"
      ? availableCategories
      : [activeCategory];

  return (
    <>
      {/* Hero */}
      <section className={cn("relative overflow-hidden min-h-90 py-16 sm:min-h-85 sm:py-20", heroImageUrl ? "bg-foreground" : "bg-linear-to-br from-foreground/90 to-primary/80")}>
        {/* Background image (if available) */}
        {heroImageUrl && (
          <Image
            src={heroImageUrl}
            alt="BA Fahrschule Führerscheinklassen"
            fill
            className="object-cover"
            priority
          />
        )}
        {/* Gradient overlay (ensures text readability when image is present) */}
        {heroImageUrl && (
          <div className="absolute inset-0 bg-linear-to-br from-foreground/85 to-primary/75" />
        )}

        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <AnimatedSection>
            <CoursesHeroContent />
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="mt-8">
              <CategoryPills active={activeCategory} onChange={setActiveCategory} availableCategories={availableCategories} />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Courses */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {visibleCategories.map((cat) => (
            <CategorySection key={cat} categoryKey={cat} courses={allCourses} />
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
      <h1 className="text-3xl font-black text-white sm:text-4xl md:text-5xl lg:text-6xl">
        {t("title")}
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-base font-medium text-white/90 sm:text-lg md:text-xl">
        {t("subtitle")}
      </p>
    </>
  );
}
