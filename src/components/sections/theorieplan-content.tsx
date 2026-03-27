"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "motion/react";
import {
  PiCalendarDuotone,
  PiBookOpenText,
  PiMapPin,
} from "react-icons/pi";
import { AnimatedSection } from "@/components/shared/animated-section";
import { TheoryCourseCard } from "@/components/sections/theory-course-card";
import type { TheoryCourseInfo } from "@/types/api";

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

  const tabs = [
    { label: allLabel, value: null as string | null },
    ...branches.map((b) => ({ label: b, value: b })),
  ];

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
                layoutId="branch-tab-bg-plan"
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
/* Main Content                                                        */
/* ------------------------------------------------------------------ */

export function TheoriePlanContent({
  courses,
}: {
  courses: TheoryCourseInfo[];
}) {
  const t = useTranslations("theorySchedule");
  const [activeBranch, setActiveBranch] = useState<string | null>(null);

  const branchNames = useMemo(() => {
    const names = [...new Set(courses.map((c) => c.branch_name))];
    return names.sort();
  }, [courses]);

  const filteredCourses = useMemo(() => {
    if (activeBranch === null) return courses;
    return courses.filter((c) => c.branch_name === activeBranch);
  }, [courses, activeBranch]);

  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center">
          <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-primary/10">
            <PiCalendarDuotone className="size-6 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
            {t("pageTitle")}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:mt-4 sm:text-base lg:text-lg">
            {t("pageSubtitle")}
          </p>
        </AnimatedSection>

        {/* Branch Tabs */}
        <div className="mt-6 sm:mt-8">
          <BranchTabs
            branches={branchNames}
            activeBranch={activeBranch}
            onSelect={setActiveBranch}
            allLabel={t("allBranches")}
          />
        </div>

        {/* Course Cards Grid — single column on mobile, 2 on tablet, 3 on desktop */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBranch ?? "all"}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            {filteredCourses.length === 0 ? (
              <div className="py-12 text-center">
                <PiBookOpenText className="mx-auto mb-3 size-10 text-muted-foreground/50" />
                <p className="text-sm text-muted-foreground sm:text-base">{t("noCourses")}</p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {filteredCourses.map((course, i) => (
                  <TheoryCourseCard key={course.id} course={course} index={i} />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
