"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "motion/react";
import {
  PiClock,
  PiUser,
  PiCalendarCheck,
  PiArrowRight,
  PiBooks,
  PiLightning,
} from "react-icons/pi";
import { Link } from "@/i18n/navigation";
import type { TheoryCourseInfo } from "@/types/api";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const CLASS_COLORS: Record<string, { bg: string; text: string }> = {
  B: { bg: "bg-blue-500/10", text: "text-blue-600 dark:text-blue-400" },
  A: { bg: "bg-purple-500/10", text: "text-purple-600 dark:text-purple-400" },
  "C/CE": { bg: "bg-orange-500/10", text: "text-orange-600 dark:text-orange-400" },
  "D/D1": { bg: "bg-rose-500/10", text: "text-rose-600 dark:text-rose-400" },
  Mofa: { bg: "bg-teal-500/10", text: "text-teal-600 dark:text-teal-400" },
  L: { bg: "bg-green-500/10", text: "text-green-600 dark:text-green-400" },
  T: { bg: "bg-green-500/10", text: "text-green-600 dark:text-green-400" },
};

function getMonthNames(locale: string): string[] {
  const monthNames: Record<string, string[]> = {
    de: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
    uk: ["Січ", "Лют", "Бер", "Кві", "Тра", "Чер", "Лип", "Сер", "Вер", "Жов", "Лис", "Гру"],
    fr: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"],
  };
  return monthNames[locale] ?? monthNames["de"];
}

/* ------------------------------------------------------------------ */
/* TheoryCourseCard                                                    */
/* ------------------------------------------------------------------ */

export function TheoryCourseCard({
  course,
  index = 0,
}: {
  course: TheoryCourseInfo;
  index?: number;
}) {
  const t = useTranslations("theorySchedule");
  const locale = useLocale();
  const months = getMonthNames(locale);

  const colors = CLASS_COLORS[course.class_category] ?? CLASS_COLORS["B"];
  const isKompaktkurs = course.type === "kompaktkurs";

  const intervalLabel = isKompaktkurs
    ? t("kompaktkurs")
    : !course.repeat_interval_weeks || course.repeat_interval_weeks <= 1
      ? t("card.weekly")
      : course.repeat_interval_weeks === 2
        ? t("card.biweekly")
        : `${t("card.every")} ${course.repeat_interval_weeks} ${t("card.weeks")}`;

  const daysLabel = isKompaktkurs
    ? ""
    : course.days_of_week
        .slice()
        .sort((a, b) => a - b)
        .map((d) => t(`daysShort.${d}`))
        .join(", ");

  const dateRangeLabel = isKompaktkurs && course.start_date && course.end_date
    ? (() => {
        const s = new Date(course.start_date + "T00:00:00");
        const e = new Date(course.end_date + "T00:00:00");
        return `${String(s.getDate()).padStart(2, "0")}. ${months[s.getMonth()]} – ${String(e.getDate()).padStart(2, "0")}. ${months[e.getMonth()]} ${e.getFullYear()}`;
      })()
    : null;

  let nextDateLabel: string | null = null;
  if (course.next_session_date) {
    const d = new Date(course.next_session_date + "T00:00:00");
    const dayShort = t(`daysShort.${d.getDay() === 0 ? 6 : d.getDay() - 1}`);
    nextDateLabel = `${dayShort}, ${String(d.getDate()).padStart(2, "0")}. ${months[d.getMonth()]}`;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      <Link
        href={`/theorieplan/${course.id}`}
        aria-label={`${course.class_category} ${isKompaktkurs ? course.name : course.branch_name} - ${isKompaktkurs ? dateRangeLabel : daysLabel} ${course.start_time}–${course.end_time}`}
        className="group flex h-full min-h-[44px] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:scale-[0.98]"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 border-b border-border/50 px-4 py-3.5 sm:px-5 sm:py-4">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            {isKompaktkurs ? (
              <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-1 text-sm font-bold text-amber-600 sm:px-3 sm:text-sm dark:text-amber-400">
                <PiLightning className="size-3.5" />
                {t("kompaktkurs")}
              </span>
            ) : (
              <span className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-sm font-bold sm:px-3 sm:text-sm ${colors.bg} ${colors.text}`}>
                {course.class_category}
              </span>
            )}
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-semibold text-foreground">
                {isKompaktkurs ? course.name : course.branch_name}
              </span>
              <span className="truncate text-sm text-muted-foreground">
                {isKompaktkurs ? course.branch_name : intervalLabel}
              </span>
            </div>
          </div>
          <PiArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col gap-2.5 px-4 py-3.5 sm:gap-3 sm:px-5 sm:py-4">
          {/* Days/Date + Time */}
          <div className="flex flex-col gap-1.5 sm:gap-2">
            {isKompaktkurs ? (
              <div className="flex items-center gap-2 text-sm text-foreground">
                <PiCalendarCheck className="size-4 shrink-0 text-muted-foreground" />
                <span className="font-medium">{dateRangeLabel}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm text-foreground">
                <PiCalendarCheck className="size-4 shrink-0 text-muted-foreground" />
                <span className="font-medium">{daysLabel}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <PiClock className="size-4 shrink-0" />
              <span>{course.start_time} – {course.end_time}</span>
            </div>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground sm:px-2.5 sm:py-1 sm:text-xs">
              <PiBooks className="size-3" />
              {t("card.sessionsInCycle", { count: course.sessions_per_cycle })}
            </span>
            {course.topics_per_session > 1 && (
              <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground sm:px-2.5 sm:py-1 sm:text-xs">
                {t("card.topicsPerDay", { count: course.topics_per_session })}
              </span>
            )}
          </div>

          {/* Instructor */}
          {course.instructor && (
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <PiUser className="size-3.5 shrink-0" />
              <span className="truncate">{course.instructor}</span>
            </div>
          )}
        </div>

        {/* Footer — next session */}
        {nextDateLabel && (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-border/50 bg-primary/5 px-4 py-2.5 sm:px-5 sm:py-3">
            <span className="text-xs font-medium text-primary">
              {t("card.nextSession")}:
            </span>
            <span className="text-xs font-semibold text-primary">
              {nextDateLabel}
            </span>
            {course.next_topics.length > 0 && (
              <span className="ml-auto text-xs text-primary/70 sm:text-xs">
                {t("card.topics")} {course.next_topics.join(" & ")}
              </span>
            )}
          </div>
        )}
      </Link>
    </motion.div>
  );
}
