"use client";

import { useState, useMemo } from "react";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "motion/react";
import {
  PiCaretLeft,
  PiClock,
  PiMapPin,
  PiUser,
  PiCalendarCheck,
  PiBooks,
  PiArrowsClockwise,
  PiInfo,
  PiLightning,
} from "react-icons/pi";
import { AnimatedSection } from "@/components/shared/animated-section";
import { Link } from "@/i18n/navigation";
import type { TheoryCourseSchedule, TheorySession } from "@/types/api";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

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

function topicTypeKey(topicType: string): string {
  if (topicType === "zusatzstoff_b") return "zusatzstoffB";
  if (topicType === "zusatzstoff_a") return "zusatzstoffA";
  return "grundstoff";
}

const CLASS_COLORS: Record<string, { bg: string; text: string }> = {
  B: { bg: "bg-blue-500/10", text: "text-blue-600 dark:text-blue-400" },
  A: { bg: "bg-purple-500/10", text: "text-purple-600 dark:text-purple-400" },
  "C/CE": { bg: "bg-orange-500/10", text: "text-orange-600 dark:text-orange-400" },
  "D/D1": { bg: "bg-rose-500/10", text: "text-rose-600 dark:text-rose-400" },
  Mofa: { bg: "bg-teal-500/10", text: "text-teal-600 dark:text-teal-400" },
  L: { bg: "bg-green-500/10", text: "text-green-600 dark:text-green-400" },
  T: { bg: "bg-green-500/10", text: "text-green-600 dark:text-green-400" },
};

type DayGroup = {
  date: string;
  sessions: TheorySession[];
};

function groupByDate(sessions: TheorySession[]): DayGroup[] {
  const map = new Map<string, TheorySession[]>();
  for (const s of sessions) {
    const arr = map.get(s.date) ?? [];
    arr.push(s);
    map.set(s.date, arr);
  }
  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, sessions]) => ({
      date,
      sessions: sessions.sort((a, b) => a.topic_number - b.topic_number),
    }));
}

/* ------------------------------------------------------------------ */
/* Session Day Row — mobile: stacked, desktop: side-by-side            */
/* ------------------------------------------------------------------ */

function DayRow({
  group,
  locale,
  t,
  index,
}: {
  group: DayGroup;
  locale: string;
  t: ReturnType<typeof useTranslations>;
  index: number;
}) {
  const d = new Date(group.date + "T00:00:00");
  const months = getMonthNames(locale);
  const mappedDay = d.getDay() === 0 ? 6 : d.getDay() - 1;
  const first = group.sessions[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ delay: index * 0.03, duration: 0.35 }}
      className="flex flex-col gap-2.5 border-b border-border/50 px-3 py-3.5 last:border-b-0 transition-colors hover:bg-muted/50 sm:flex-row sm:items-start sm:gap-5 sm:px-5 sm:py-4"
    >
      {/* Date */}
      <div className="flex items-center gap-2 sm:w-52 sm:shrink-0 sm:gap-3">
        <div className="flex size-11 shrink-0 flex-col items-center justify-center rounded-xl bg-primary/10 sm:size-11">
          <span className="text-sm font-bold leading-none text-primary">
            {String(d.getDate()).padStart(2, "0")}
          </span>
          <span className="text-[10px] font-medium uppercase text-primary/70">
            {months[d.getMonth()]}
          </span>
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-medium text-foreground">
            {t(`daysShort.${mappedDay}`)}, {String(d.getDate()).padStart(2, "0")}. {months[d.getMonth()]}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <PiClock className="size-3" />
            {first.start_time} – {first.end_time}
          </span>
        </div>
      </div>

      {/* Topics */}
      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:gap-1.5">
        {group.sessions.map((session) => {
          const title = session.topic_title[locale] || session.topic_title["de"] || "";
          return (
            <div key={session.topic_number} className="flex items-start gap-2 sm:items-center">
              <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-bold text-foreground sm:size-7">
                {session.topic_number}
              </span>
              <span className="min-w-0 flex-1 text-[13px] leading-snug text-foreground sm:text-sm">
                {title}
              </span>
              <span
                className={`hidden shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium sm:inline-flex ${
                  session.topic_type === "grundstoff"
                    ? "bg-primary/10 text-primary"
                    : "bg-teal-500/10 text-teal-600 dark:text-teal-400"
                }`}
              >
                {t(topicTypeKey(session.topic_type))}
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Main Component                                                      */
/* ------------------------------------------------------------------ */

export function CourseDetailContent({
  schedule,
  courseId,
}: {
  schedule: TheoryCourseSchedule;
  courseId: string;
}) {
  const t = useTranslations("theorySchedule");
  const locale = useLocale();
  const months = getMonthNames(locale);
  const { course, sessions } = schedule;
  const [showNextCycle, setShowNextCycle] = useState(false);
  const [nextCycleSessions, setNextCycleSessions] = useState<TheorySession[] | null>(null);
  const [loadingNext, setLoadingNext] = useState(false);

  const isKompaktkurs = course.type === "kompaktkurs";
  const colors = CLASS_COLORS[course.class_category] ?? CLASS_COLORS["B"];

  const intervalLabel = isKompaktkurs
    ? ""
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
        .map((d) => t(`days.${d}`))
        .join(", ");

  const dateRangeLabel = isKompaktkurs && course.start_date && course.end_date
    ? (() => {
        const s = new Date(course.start_date + "T00:00:00");
        const e = new Date(course.end_date + "T00:00:00");
        return `${String(s.getDate()).padStart(2, "0")}. ${months[s.getMonth()]} – ${String(e.getDate()).padStart(2, "0")}. ${months[e.getMonth()]} ${e.getFullYear()}`;
      })()
    : null;

  const dayGroups = useMemo(() => groupByDate(sessions), [sessions]);
  const nextDayGroups = useMemo(
    () => (nextCycleSessions ? groupByDate(nextCycleSessions) : []),
    [nextCycleSessions]
  );

  const firstDate = sessions[0]?.date
    ? new Date(sessions[0].date + "T00:00:00")
    : null;
  const firstDateLabel = firstDate
    ? `${String(firstDate.getDate()).padStart(2, "0")}. ${months[firstDate.getMonth()]} ${firstDate.getFullYear()}`
    : "";

  const handleToggleNextCycle = async () => {
    if (showNextCycle) {
      setShowNextCycle(false);
      return;
    }
    if (!nextCycleSessions) {
      setLoadingNext(true);
      try {
        const res = await fetch(`/api/theory-schedule/${courseId}?next=true`);
        if (res.ok) {
          const data = await res.json();
          const allSessions: TheorySession[] = data.data?.sessions ?? [];
          const currentCount = sessions.length;
          setNextCycleSessions(allSessions.slice(currentCount));
        }
      } catch {
        // silently fail
      } finally {
        setLoadingNext(false);
      }
    }
    setShowNextCycle(true);
  };

  return (
    <section className="py-10 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back link — large touch target */}
        <Link
          href="/theorieplan"
          className="mb-5 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground active:bg-muted sm:mb-6"
        >
          <PiCaretLeft className="size-4" />
          {t("detail.backToCourses")}
        </Link>

        {/* Course header card */}
        <AnimatedSection>
          <div className="overflow-hidden rounded-xl border border-border bg-card sm:rounded-2xl">
            {/* Title area */}
            <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-6">
              <div className="flex items-center gap-2.5 sm:gap-4">
                {isKompaktkurs ? (
                  <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-sm font-bold text-amber-600 sm:px-4 sm:py-1.5 sm:text-base dark:text-amber-400">
                    <PiLightning className="size-3.5 sm:size-4" />
                    {t("kompaktkurs")}
                  </span>
                ) : (
                  <span className={`inline-flex shrink-0 items-center rounded-full px-3 py-1 text-sm font-bold sm:px-4 sm:py-1.5 sm:text-base ${colors.bg} ${colors.text}`}>
                    {course.class_category}
                  </span>
                )}
                <div className="min-w-0">
                  <h1 className="truncate text-lg font-bold text-foreground sm:text-xl lg:text-2xl">
                    {isKompaktkurs ? course.name : t("detail.courseSchedule")}
                  </h1>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground sm:mt-1 sm:gap-2 sm:text-sm">
                    <PiMapPin className="size-3.5 shrink-0 sm:size-4" />
                    <span className="truncate">{course.branch_name}</span>
                  </div>
                </div>
              </div>
              {course.instructor && (
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
                  <PiUser className="size-3.5 shrink-0 sm:size-4" />
                  <span className="truncate">{course.instructor}</span>
                </div>
              )}
            </div>

            {/* Stats bar — scrollable on mobile */}
            <div className="-mx-px flex gap-x-4 gap-y-2 overflow-x-auto border-t border-border/50 bg-muted/30 px-4 py-2.5 text-xs sm:flex-wrap sm:gap-x-6 sm:px-6 sm:py-3 sm:text-sm">
              {isKompaktkurs && dateRangeLabel ? (
                <span className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
                  <PiCalendarCheck className="size-3.5 sm:size-4" />
                  {dateRangeLabel}
                </span>
              ) : (
                <span className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
                  <PiCalendarCheck className="size-3.5 sm:size-4" />
                  {daysLabel}
                </span>
              )}
              <span className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
                <PiClock className="size-3.5 sm:size-4" />
                {course.start_time} – {course.end_time}
              </span>
              {!isKompaktkurs && intervalLabel && (
                <span className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
                  <PiArrowsClockwise className="size-3.5 sm:size-4" />
                  {intervalLabel}
                </span>
              )}
              <span className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
                <PiBooks className="size-3.5 sm:size-4" />
                {course.sessions_per_cycle} {t("detail.totalTopics").toLowerCase()}
              </span>
            </div>
          </div>
        </AnimatedSection>

        {/* Cycle start divider */}
        {firstDateLabel && (
          <div className="mt-5 flex items-center gap-3 sm:mt-6">
            <div className="h-px flex-1 bg-border" />
            <span className="shrink-0 text-[11px] font-medium uppercase tracking-wider text-muted-foreground sm:text-xs">
              {t("detail.fullCycleFrom")} {firstDateLabel}
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>
        )}

        {/* Sessions list */}
        <div className="mt-4 overflow-hidden rounded-xl border border-border bg-card sm:mt-6">
          {dayGroups.map((group, i) => (
            <DayRow
              key={group.date}
              group={group}
              locale={locale}
              t={t}
              index={i}
            />
          ))}
        </div>

        {/* Next cycle — only for regular recurring courses */}
        {!isKompaktkurs && course.repeat_interval_weeks >= 1 && (
          <div className="mt-5 text-center sm:mt-6">
            <button
              onClick={handleToggleNextCycle}
              disabled={loadingNext}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-muted/50 active:bg-muted disabled:opacity-50"
            >
              <PiArrowsClockwise className={`size-4 ${loadingNext ? "animate-spin" : ""}`} />
              {showNextCycle ? t("detail.hideNextCycle") : t("detail.showNextCycle")}
            </button>
          </div>
        )}

        {showNextCycle && nextDayGroups.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 overflow-hidden rounded-xl border border-border bg-card"
          >
            {nextDayGroups.map((group, i) => (
              <DayRow
                key={group.date}
                group={group}
                locale={locale}
                t={t}
                index={i}
              />
            ))}
          </motion.div>
        )}

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 overflow-hidden rounded-xl border border-blue-200 bg-blue-50/50 sm:mt-8 dark:border-blue-900 dark:bg-blue-950/30"
        >
          <div className="flex items-start gap-3 p-4 sm:p-5">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-500/10 sm:size-10">
              <PiInfo className="size-4 text-blue-600 sm:size-5 dark:text-blue-400" />
            </div>
            <div className="min-w-0">
              <h4 className="mb-1 text-sm font-semibold text-blue-900 dark:text-blue-100">
                {t("infoTitle")}
              </h4>
              <p className="text-xs leading-relaxed text-blue-700 sm:text-sm dark:text-blue-300">
                {t("infoText")}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
