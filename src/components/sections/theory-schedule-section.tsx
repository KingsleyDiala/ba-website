"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { motion, AnimatePresence } from "motion/react";
import {
  PiCalendarDuotone,
  PiClock,
  PiUser,
  PiBookOpenText,
  PiInfo,
  PiLightning,
  PiMapPin,
} from "react-icons/pi";
import { AnimatedSection } from "@/components/shared/animated-section";
import type { TheorySession } from "@/types/api";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/** Group sessions by ISO week string "YYYY-Www" for display grouping. */
function getWeekKey(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  const dayOfWeek = date.getDay();
  // Adjust to Monday-based week (ISO)
  const diff = (dayOfWeek === 0 ? -6 : 1) - dayOfWeek;
  const monday = new Date(date);
  monday.setDate(date.getDate() + diff);
  // ISO week number
  const startOfYear = new Date(monday.getFullYear(), 0, 1);
  const weekNum = Math.ceil(
    ((monday.getTime() - startOfYear.getTime()) / 86400000 + startOfYear.getDay() + 1) / 7
  );
  return `${monday.getFullYear()}-W${String(weekNum).padStart(2, "0")}`;
}

/** Get localized month names for a given locale. */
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

/** Get the topic type translation key. */
function topicTypeKey(topicType: string): string {
  if (topicType === "zusatzstoff_b") return "zusatzstoffB";
  if (topicType === "zusatzstoff_a") return "zusatzstoffA";
  return "grundstoff";
}

/** A day's worth of sessions grouped by date + time + branch. */
type DayGroup = {
  date: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  branch_id: string;
  branch_name: string;
  instructor: string | null;
  source: "regular" | "kompaktkurs";
  kompaktkurs_name?: string;
  topics: Array<{
    topic_number: number;
    topic_type: string;
    topic_title: Record<string, string>;
  }>;
};

/** Group sessions that share the same date + start_time + branch into one entry. */
function groupSessionsByDay(sessions: TheorySession[]): DayGroup[] {
  const map = new Map<string, DayGroup>();
  for (const s of sessions) {
    const key = `${s.date}|${s.start_time}|${s.branch_id}`;
    let group = map.get(key);
    if (!group) {
      group = {
        date: s.date,
        day_of_week: s.day_of_week,
        start_time: s.start_time,
        end_time: s.end_time,
        branch_id: s.branch_id,
        branch_name: s.branch_name,
        instructor: s.instructor,
        source: s.source,
        kompaktkurs_name: s.kompaktkurs_name,
        topics: [],
      };
      map.set(key, group);
    }
    group.topics.push({
      topic_number: s.topic_number,
      topic_type: s.topic_type,
      topic_title: s.topic_title,
    });
  }
  // Sort topics within each group by topic_number
  for (const group of map.values()) {
    group.topics.sort((a, b) => a.topic_number - b.topic_number);
  }
  return Array.from(map.values());
}

/* ------------------------------------------------------------------ */
/* Topic Type Badge                                                    */
/* ------------------------------------------------------------------ */

function TopicTypeBadge({
  topicType,
  label,
}: {
  topicType: string;
  label: string;
}) {
  const isGrundstoff = topicType === "grundstoff";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
        isGrundstoff
          ? "bg-primary/10 text-primary"
          : "bg-teal-500/10 text-teal-600 dark:text-teal-400"
      }`}
    >
      {label}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Kompaktkurs Badge                                                   */
/* ------------------------------------------------------------------ */

function KompaktkursBadge({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-400">
      <PiLightning className="size-3" />
      {name}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Kompaktkurs Highlight Card                                          */
/* ------------------------------------------------------------------ */

function KompaktkursHighlightCard({
  kompaktkursName,
  sessions,
  locale,
  dayShortLabel,
  t,
}: {
  kompaktkursName: string;
  sessions: TheorySession[];
  locale: string;
  dayShortLabel: (day: number) => string;
  t: ReturnType<typeof useTranslations>;
}) {
  const months = getMonthNames(locale);
  const firstDate = sessions[0]?.date ?? "";
  const lastDate = sessions[sessions.length - 1]?.date ?? "";

  const formatShort = (dateStr: string) => {
    const d = new Date(dateStr + "T00:00:00");
    return `${String(d.getDate()).padStart(2, "0")}. ${months[d.getMonth()]}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="overflow-hidden rounded-xl border border-amber-200 bg-amber-50/50 dark:border-amber-900 dark:bg-amber-950/30"
    >
      <div className="flex flex-col gap-1 border-b border-amber-200 bg-amber-500/10 px-3 py-2.5 sm:flex-row sm:items-center sm:gap-2.5 sm:px-5 sm:py-3 dark:border-amber-900">
        <div className="flex items-center gap-2">
          <PiLightning className="size-4 shrink-0 text-amber-600 sm:size-5 dark:text-amber-400" />
          <h3 className="text-sm font-semibold text-amber-800 sm:text-base dark:text-amber-200">
            {t("kompaktkurs")}: {kompaktkursName}
          </h3>
        </div>
        <span className="text-xs text-amber-600 sm:ml-auto sm:text-sm dark:text-amber-400">
          {formatShort(firstDate)} – {formatShort(lastDate)}
        </span>
      </div>
      <div className="divide-y divide-amber-200/50 dark:divide-amber-900/50">
        {sessions.map((session) => {
          const d = new Date(session.date + "T00:00:00");
          const mappedDay = d.getDay() === 0 ? 6 : d.getDay() - 1;
          return (
            <div
              key={`${session.date}-${session.topic_number}`}
              className="flex flex-col gap-1 px-3 py-2.5 sm:flex-row sm:items-center sm:gap-4 sm:px-5 sm:py-3"
            >
              <span className="text-xs font-medium text-amber-800 sm:w-32 sm:shrink-0 sm:text-sm dark:text-amber-200">
                {dayShortLabel(mappedDay)}, {String(d.getDate()).padStart(2, "0")}. {months[d.getMonth()]}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-amber-700 sm:text-sm dark:text-amber-300">
                <PiClock className="size-3.5 shrink-0 sm:size-4" />
                {session.start_time} – {session.end_time}
              </span>
              <span className="text-[13px] font-medium leading-snug text-amber-900 sm:text-sm dark:text-amber-100">
                {t("topicLabel")} {session.topic_number}: {session.topic_title[locale] || session.topic_title["de"] || ""}
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Branch Filter Tabs                                                  */
/* ------------------------------------------------------------------ */

function BranchTabs({
  branches,
  activeBranch,
  onSelect,
  allLabel,
}: {
  branches: string[];
  activeBranch: string | null;
  onSelect: (branch: string | null) => void;
  allLabel: string;
}) {
  if (branches.length <= 1) return null;

  const tabs = [{ label: allLabel, value: null as string | null }, ...branches.map((b) => ({ label: b, value: b }))];

  return (
    <div className="-mx-4 mb-6 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mb-8 sm:flex-wrap sm:justify-center sm:gap-2 sm:overflow-visible sm:px-0 sm:pb-0">
      {tabs.map((tab) => {
        const isActive = activeBranch === tab.value;
        return (
          <button
            key={tab.label}
            onClick={() => onSelect(tab.value)}
            className={`relative shrink-0 rounded-full px-4 py-2.5 text-sm font-medium transition-colors sm:py-2 ${
              isActive
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground active:text-foreground"
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="branch-tab-bg"
                className="absolute inset-0 rounded-full bg-primary/10"
                transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
              />
            )}
            <span className="relative flex items-center gap-1.5 whitespace-nowrap">
              <PiMapPin className="size-3.5" />
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Session Row (Desktop)                                               */
/* ------------------------------------------------------------------ */

function SessionRow({
  group,
  locale,
  dayShortLabel,
  t,
  index,
}: {
  group: DayGroup;
  locale: string;
  dayShortLabel: (day: number) => string;
  t: ReturnType<typeof useTranslations>;
  index: number;
}) {
  const d = new Date(group.date + "T00:00:00");
  const months = getMonthNames(locale);
  const mappedDay = d.getDay() === 0 ? 6 : d.getDay() - 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ delay: index * 0.03, duration: 0.35 }}
      className="flex flex-col gap-2.5 border-b border-border/50 px-3 py-3 transition-colors last:border-b-0 hover:bg-muted/50 sm:flex-row sm:items-start sm:gap-4 sm:px-5 sm:py-3.5"
    >
      {/* Date + Time */}
      <div className="flex items-center gap-2 sm:w-56 sm:shrink-0 sm:gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary sm:size-10">
          {String(d.getDate()).padStart(2, "0")}
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-medium text-foreground">
            {dayShortLabel(mappedDay)}, {String(d.getDate()).padStart(2, "0")}. {months[d.getMonth()]}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <PiClock className="size-3" />
            {group.start_time} – {group.end_time}
          </span>
        </div>
      </div>

      {/* Topics */}
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:gap-2">
        {group.topics.map((topic) => {
          const topicTitle = topic.topic_title[locale] || topic.topic_title["de"] || "";
          return (
            <div key={topic.topic_number} className="flex items-start gap-2 sm:items-center">
              <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-bold text-foreground">
                {topic.topic_number}
              </span>
              <span className="min-w-0 flex-1 text-[13px] leading-snug text-foreground sm:truncate sm:text-sm">
                {topicTitle}
              </span>
              <span className="hidden sm:inline-flex">
                <TopicTypeBadge
                  topicType={topic.topic_type}
                  label={t(topicTypeKey(topic.topic_type))}
                />
              </span>
            </div>
          );
        })}
        {group.source === "kompaktkurs" && group.kompaktkurs_name && (
          <div className="mt-0.5">
            <KompaktkursBadge name={group.kompaktkurs_name} />
          </div>
        )}
      </div>

      {/* Instructor */}
      {group.instructor && (
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground sm:w-36 sm:shrink-0 sm:justify-end">
          <PiUser className="size-3.5 shrink-0" />
          <span className="truncate">{group.instructor}</span>
        </div>
      )}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Session Card (Mobile)                                               */
/* ------------------------------------------------------------------ */

function SessionCard({
  group,
  locale,
  dayShortLabel,
  t,
  index,
}: {
  group: DayGroup;
  locale: string;
  dayShortLabel: (day: number) => string;
  t: ReturnType<typeof useTranslations>;
  index: number;
}) {
  const d = new Date(group.date + "T00:00:00");
  const months = getMonthNames(locale);
  const mappedDay = d.getDay() === 0 ? 6 : d.getDay() - 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="rounded-xl border border-border bg-card p-3.5 shadow-sm transition-shadow active:shadow-md sm:p-4"
    >
      {/* Header: date + time */}
      <div className="mb-2.5 flex items-start justify-between gap-2 sm:mb-3">
        <div className="flex items-center gap-2">
          <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
            {String(d.getDate()).padStart(2, "0")}
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">
              {dayShortLabel(mappedDay)}, {String(d.getDate()).padStart(2, "0")}. {months[d.getMonth()]}
            </p>
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <PiClock className="size-3" />
              {group.start_time} – {group.end_time}
            </p>
          </div>
        </div>

        {group.source === "kompaktkurs" && group.kompaktkurs_name && (
          <KompaktkursBadge name={group.kompaktkurs_name} />
        )}
      </div>

      {/* Topics */}
      <div className="mb-2 flex flex-col gap-1.5">
        {group.topics.map((topic) => {
          const topicTitle = topic.topic_title[locale] || topic.topic_title["de"] || "";
          return (
            <div key={topic.topic_number} className="flex items-start gap-2">
              <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-bold text-foreground">
                {topic.topic_number}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <p className="text-[13px] font-medium leading-snug text-foreground">{topicTitle}</p>
                <TopicTypeBadge
                  topicType={topic.topic_type}
                  label={t(topicTypeKey(topic.topic_type))}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer: instructor */}
      {group.instructor && (
        <div className="flex items-center gap-1.5 border-t border-border/50 pt-2">
          <PiUser className="size-3.5 shrink-0 text-muted-foreground" />
          <span className="truncate text-xs text-muted-foreground">
            {group.instructor}
          </span>
        </div>
      )}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Week Group Header                                                   */
/* ------------------------------------------------------------------ */

function WeekHeader({
  sessions,
  locale,
}: {
  weekKey?: string;
  sessions: Array<{ date: string }>;
  locale: string;
}) {
  const months = getMonthNames(locale);
  const firstDate = new Date(sessions[0].date + "T00:00:00");
  const lastDate = new Date(sessions[sessions.length - 1].date + "T00:00:00");

  const formatRange = () => {
    const d1 = `${String(firstDate.getDate()).padStart(2, "0")}. ${months[firstDate.getMonth()]}`;
    const d2 = `${String(lastDate.getDate()).padStart(2, "0")}. ${months[lastDate.getMonth()]}`;
    if (d1 === d2) return d1;
    return `${d1} – ${d2}`;
  };

  return (
    <div className="mb-3 mt-6 flex items-center gap-3 first:mt-0">
      <div className="h-px flex-1 bg-border" />
      <span className="shrink-0 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {formatRange()}
      </span>
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Info Card                                                           */
/* ------------------------------------------------------------------ */

function InfoCard({ t }: { t: ReturnType<typeof useTranslations> }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="mt-8 overflow-hidden rounded-xl border border-blue-200 bg-blue-50/50 dark:border-blue-900 dark:bg-blue-950/30"
    >
      <div className="flex items-start gap-3 p-5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-500/10">
          <PiInfo className="size-5 text-blue-600 dark:text-blue-400" />
        </div>
        <div>
          <h4 className="mb-1 text-sm font-semibold text-blue-900 dark:text-blue-100">
            {t("infoTitle")}
          </h4>
          <p className="text-sm leading-relaxed text-blue-700 dark:text-blue-300">
            {t("infoText")}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Main Section Component                                              */
/* ------------------------------------------------------------------ */

export function TheoryScheduleSection({
  sessions,
}: {
  sessions: TheorySession[];
}) {
  const t = useTranslations("theorySchedule");
  const locale = useLocale();
  const [activeBranch, setActiveBranch] = useState<string | null>(null);

  // Unique branch names sorted alphabetically
  const branchNames = useMemo(() => {
    const names = [...new Set(sessions.map((s) => s.branch_name))];
    return names.sort();
  }, [sessions]);

  // Filter sessions by active branch
  const filteredSessions = useMemo(() => {
    if (activeBranch === null) return sessions;
    return sessions.filter((s) => s.branch_name === activeBranch);
  }, [sessions, activeBranch]);

  // Group sessions by day, then organize by week
  const weekGroups = useMemo(() => {
    const dayGroups = groupSessionsByDay(filteredSessions);
    // Sort by date then start_time
    dayGroups.sort((a, b) => {
      const dateCmp = a.date.localeCompare(b.date);
      if (dateCmp !== 0) return dateCmp;
      return a.start_time.localeCompare(b.start_time);
    });
    // Organize into week buckets
    const groups: Record<string, DayGroup[]> = {};
    for (const group of dayGroups) {
      const key = getWeekKey(group.date);
      if (!groups[key]) groups[key] = [];
      groups[key].push(group);
    }
    return groups;
  }, [filteredSessions]);

  const sortedWeekKeys = useMemo(
    () => Object.keys(weekGroups).sort(),
    [weekGroups]
  );

  // Kompaktkurs sessions grouped by name
  const kompaktkursGroups = useMemo(() => {
    const groups: Record<string, TheorySession[]> = {};
    for (const session of filteredSessions) {
      if (session.source === "kompaktkurs" && session.kompaktkurs_name) {
        const key = session.kompaktkurs_name;
        if (!groups[key]) groups[key] = [];
        groups[key].push(session);
      }
    }
    // Sort sessions within each group
    for (const key of Object.keys(groups)) {
      groups[key].sort((a, b) => a.date.localeCompare(b.date));
    }
    return groups;
  }, [filteredSessions]);

  const hasKompaktkurs = Object.keys(kompaktkursGroups).length > 0;

  const dayShortLabel = (day: number) => t(`daysShort.${day}`);

  if (!sessions || sessions.length === 0) return null;

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center">
          <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-primary/10">
            <PiCalendarDuotone className="size-6 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
            {t("title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            {t("subtitle")}
          </p>
        </AnimatedSection>

        {/* Branch Tabs */}
        <div className="mt-8">
          <BranchTabs
            branches={branchNames}
            activeBranch={activeBranch}
            onSelect={setActiveBranch}
            allLabel={t("allBranches")}
          />
        </div>

        {/* Kompaktkurs Highlight Cards */}
        {hasKompaktkurs && (
          <div className="mb-8 space-y-4">
            {Object.entries(kompaktkursGroups).map(([name, kSessions]) => (
              <KompaktkursHighlightCard
                key={name}
                kompaktkursName={name}
                sessions={kSessions}
                locale={locale}
                dayShortLabel={dayShortLabel}
                t={t}
              />
            ))}
          </div>
        )}

        {/* Sessions — Desktop Table */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBranch ?? "all"}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            {filteredSessions.length === 0 ? (
              <div className="py-12 text-center">
                <PiBookOpenText className="mx-auto mb-3 size-10 text-muted-foreground/50" />
                <p className="text-muted-foreground">{t("noSessions")}</p>
              </div>
            ) : (
              <>
                {/* Desktop list */}
                <div className="hidden overflow-hidden rounded-xl border border-border bg-card sm:block">
                  {sortedWeekKeys.map((weekKey) => {
                    const weekDayGroups = weekGroups[weekKey];
                    let runningIndex = 0;
                    return (
                      <div key={weekKey}>
                        <WeekHeader
                          weekKey={weekKey}
                          sessions={weekDayGroups}
                          locale={locale}
                        />
                        {weekDayGroups.map((group) => {
                          const idx = runningIndex++;
                          return (
                            <SessionRow
                              key={`${group.date}-${group.start_time}-${group.branch_id}`}
                              group={group}
                              locale={locale}
                              dayShortLabel={dayShortLabel}
                              t={t}
                              index={idx}
                            />
                          );
                        })}
                      </div>
                    );
                  })}
                </div>

                {/* Mobile card list */}
                <div className="space-y-3 sm:hidden">
                  {sortedWeekKeys.map((weekKey) => {
                    const weekDayGroups = weekGroups[weekKey];
                    let runningIndex = 0;
                    return (
                      <div key={weekKey}>
                        <WeekHeader
                          weekKey={weekKey}
                          sessions={weekDayGroups}
                          locale={locale}
                        />
                        <div className="space-y-3">
                          {weekDayGroups.map((group) => {
                            const idx = runningIndex++;
                            return (
                              <SessionCard
                                key={`${group.date}-${group.start_time}-${group.branch_id}`}
                                group={group}
                                locale={locale}
                                dayShortLabel={dayShortLabel}
                                t={t}
                                index={idx}
                              />
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Info Card */}
        <InfoCard t={t} />
      </div>
    </section>
  );
}
