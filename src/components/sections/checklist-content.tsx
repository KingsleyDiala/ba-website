"use client";

import { useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/shared/animated-section";
import {
  PiCar,
  PiMotorcycle,
  PiTruck,
  PiBus,
  PiTractor,
  PiCheck,
  PiCaretDown,
  PiPrinter,
  PiInfo,
} from "react-icons/pi";
import type { IconType } from "react-icons";

/* ------------------------------------------------------------------ */
/* Checklist Data                                                      */
/* ------------------------------------------------------------------ */

type ChecklistItem = {
  id: string;
  /** Translation key under checklist.items.* */
  labelKey: string;
  /** Which class categories require this item */
  categories: string[];
  /** Is this an "additional" item (not universal)? */
  additional?: boolean;
  /** Extra info translation key */
  noteKey?: string;
};

const CHECKLIST_ITEMS: ChecklistItem[] = [
  // Universal items (all classes)
  { id: "ausweis", labelKey: "ausweis", categories: ["pkw", "motorrad", "lkw", "bus", "traktor", "mofa"] },
  { id: "passbild", labelKey: "passbild", categories: ["pkw", "motorrad", "lkw", "bus", "traktor", "mofa"] },
  { id: "erstehilfe", labelKey: "erstehilfe", categories: ["pkw", "motorrad", "lkw", "bus", "traktor", "mofa"] },
  { id: "sehtest", labelKey: "sehtest", categories: ["pkw", "motorrad", "traktor", "mofa"], noteKey: "sehtestNote" },
  { id: "fahrschule", labelKey: "fahrschule", categories: ["pkw", "motorrad", "lkw", "bus", "traktor", "mofa"] },

  // BF17 specific
  { id: "bf17_begleitausweis", labelKey: "bf17Begleitausweis", categories: ["bf17"], additional: true },
  { id: "bf17_begleitfs", labelKey: "bf17BegleitFs", categories: ["bf17"], additional: true },
  { id: "bf17_einverstaendnis", labelKey: "bf17Einverstaendnis", categories: ["bf17"], additional: true },

  // BE/B96 specific
  { id: "vorbesitz_b", labelKey: "vorbesitzB", categories: ["anhaenger"], additional: true },

  // LKW specific
  { id: "aerztlich", labelKey: "aerztlich", categories: ["lkw", "bus"], additional: true, noteKey: "aerztlichNote" },
  { id: "augenaerztlich", labelKey: "augenaerztlich", categories: ["lkw", "bus"], additional: true, noteKey: "augenaerztlichNote" },
  { id: "vorbesitz_b_lkw", labelKey: "vorbesitzBLkw", categories: ["lkw", "bus"], additional: true },
  { id: "fqn", labelKey: "fqn", categories: ["lkw", "bus"], additional: true, noteKey: "fqnNote" },

  // Bus specific
  { id: "psycho", labelKey: "psycho", categories: ["bus"], additional: true, noteKey: "psychoNote" },
];

type ClassCategory = {
  key: string;
  /** Translation key under checklist.categories.* */
  labelKey: string;
  icon: IconType;
  classes: string[];
};

const CLASS_CATEGORIES: ClassCategory[] = [
  { key: "pkw", labelKey: "pkw", icon: PiCar, classes: ["B", "B197", "BA"] },
  { key: "bf17", labelKey: "bf17", icon: PiCar, classes: ["BF17"] },
  { key: "anhaenger", labelKey: "anhaenger", icon: PiCar, classes: ["BE", "B96"] },
  { key: "motorrad", labelKey: "motorrad", icon: PiMotorcycle, classes: ["A", "A1", "A2", "AM"] },
  { key: "mofa", labelKey: "mofa", icon: PiMotorcycle, classes: ["Mofa"] },
  { key: "lkw", labelKey: "lkw", icon: PiTruck, classes: ["C", "C1", "CE", "C1E"] },
  { key: "bus", labelKey: "bus", icon: PiBus, classes: ["D", "D1", "DE", "D1E"] },
  { key: "traktor", labelKey: "traktor", icon: PiTractor, classes: ["L", "T"] },
];

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export function ChecklistContent({ activeClasses }: { activeClasses?: string[] }) {
  const t = useTranslations("checklist");
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  // Filter categories: only show if at least one class in that category is active in the DB
  const availableCategories = activeClasses && activeClasses.length > 0
    ? CLASS_CATEGORIES.filter((cat) =>
        cat.classes.some((cls) => activeClasses.includes(cls))
      )
    : CLASS_CATEGORIES; // Show all if no API data (fallback)

  const [selectedCategory, setSelectedCategory] = useState<string>(
    availableCategories[0]?.key ?? "pkw"
  );

  const category = availableCategories.find((c) => c.key === selectedCategory)
    ?? availableCategories[0]
    ?? CLASS_CATEGORIES[0];

  const items = CHECKLIST_ITEMS.filter((item) =>
    item.categories.includes(selectedCategory)
  );

  const universalItems = items.filter((i) => !i.additional);
  const additionalItems = items.filter((i) => i.additional);

  const totalItems = items.length;
  const checkedCount = items.filter((i) => checked[i.id]).length;
  const progress = totalItems > 0 ? Math.round((checkedCount / totalItems) * 100) : 0;

  const toggleItem = useCallback((id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handlePrint = useCallback(() => {
    const categoryName = t(`categories.${category.labelKey}`);
    const classesText = category.classes.join(", ");
    const today = new Date().toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    // Get all print-specific translations before building HTML
    const printTitle = t("printTitle");
    const printCreatedAt = t("printCreatedAt");
    const printComplete = t("printComplete");
    const printRequired = t("printRequired");
    const printAdditional = t("printAdditional");
    const printNote = t("printNote");
    const printNoteText = t("printNoteText");
    const printAdditionalLabel = t("printAdditionalLabel");
    const printClasses = t("printClasses");

    const renderRow = (item: ChecklistItem, isAdditional: boolean) => `
      <tr>
        <td style="width:30px;vertical-align:top;padding:9px 6px;">
          <div style="width:16px;height:16px;border:2px solid ${checked[item.id] ? "#22c55e" : "#c0c0c0"};border-radius:3px;text-align:center;line-height:12px;background:${checked[item.id] ? "#22c55e" : "#fff"};">
            ${checked[item.id] ? '<span style="color:#fff;font-size:11px;">✓</span>' : "&nbsp;"}
          </div>
        </td>
        <td style="padding:9px 6px;font-size:12px;color:#222;border-bottom:1px solid #eee;">
          ${t(`items.${item.labelKey}`)}${isAdditional ? ` <span style="color:#32508f;font-size:10px;">${printAdditionalLabel}</span>` : ""}
        </td>
      </tr>`;

    const html = `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="UTF-8"/>
<title></title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
@page{size:A4;margin:0}
body{font-family:'Helvetica Neue',Arial,sans-serif;color:#1a1a1a;line-height:1.5;-webkit-print-color-adjust:exact;print-color-adjust:exact;padding:18mm 15mm 15mm 15mm}
table{width:100%;border-collapse:collapse}
</style>
</head>
<body>

<!-- Header -->
<table style="margin-bottom:20px;border-bottom:3px solid #32508f;padding-bottom:14px;">
<tr>
<td style="vertical-align:middle;">
  <img src="/images/logo.svg" alt="BA Fahrschule" style="height:56px;"/>
</td>
<td style="text-align:right;vertical-align:middle;font-size:11px;color:#666;">
  <div style="font-weight:700;color:#1a1a1a;font-size:13px;">${printTitle}</div>
  <div>${printCreatedAt} ${today}</div>
  <div>www.ba-fahrschule.de</div>
</td>
</tr>
</table>

<!-- Title -->
<div style="font-size:20px;font-weight:800;color:#1a1a1a;margin-bottom:3px;">${categoryName}</div>
<div style="font-size:12px;color:#666;margin-bottom:20px;">${printClasses} ${classesText} — ${t("progress", { checked: String(checkedCount), total: String(totalItems) })}</div>

<!-- Progress -->
<div style="margin-bottom:18px;">
  <div style="height:6px;background:#e5e7eb;border-radius:3px;overflow:hidden;">
    <div style="height:100%;width:${progress}%;background:${progress === 100 ? "#22c55e" : "#32508f"};border-radius:3px;"></div>
  </div>
  <div style="font-size:10px;color:#888;margin-top:3px;">${progress}% ${printComplete}</div>
</div>

<!-- Required Documents -->
${universalItems.length > 0 ? `<div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#32508f;margin:16px 0 6px;padding-bottom:4px;border-bottom:1px solid #e5e7eb;">${printRequired}</div>` : ""}
<table>${universalItems.map((i) => renderRow(i, false)).join("")}</table>

<!-- Additional Documents -->
${additionalItems.length > 0 ? `<div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#32508f;margin:16px 0 6px;padding-bottom:4px;border-bottom:1px solid #e5e7eb;">${printAdditional}</div>` : ""}
${additionalItems.length > 0 ? `<table>${additionalItems.map((i) => renderRow(i, true)).join("")}</table>` : ""}

<!-- Info Box -->
<div style="margin-top:24px;padding:12px 14px;background:#f0f3fa;border:1px solid #d5def0;border-radius:6px;font-size:11px;color:#555;">
  <strong style="color:#32508f;">${printNote}</strong> ${printNoteText}
</div>

<!-- Footer -->
<div style="margin-top:28px;padding-top:10px;border-top:1px solid #e5e7eb;font-size:9px;color:#999;display:flex;justify-content:space-between;">
  <span>BA Fahrschule — Berliner Platz 7, 99091 Erfurt</span>
  <span>Tel: +49 361 7101 4601 — info@ba-fahrschule.de</span>
</div>

</body>
</html>`;

    // Print via hidden iframe — no new window
    const id = "checklist-print-frame";
    let iframe = document.getElementById(id) as HTMLIFrameElement | null;
    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.id = id;
      iframe.style.position = "fixed";
      iframe.style.top = "-10000px";
      iframe.style.left = "-10000px";
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "none";
      document.body.appendChild(iframe);
    }

    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!doc) return;

    doc.open();
    doc.write(html);
    doc.close();

    // Wait for content to render then print
    setTimeout(() => {
      iframe!.contentWindow?.print();
    }, 300);
  }, [category, universalItems, additionalItems, checked, checkedCount, totalItems, progress, t]);

  return (
    <>
      {/* Class Selector */}
      <AnimatedSection>
        <div className="mb-8">
          <label className="mb-3 block text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            {t("selectClass")}
          </label>
          {/* Mobile: horizontal scroll */}
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 scrollbar-none sm:mx-0 sm:hidden sm:px-0">
            {availableCategories.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => {
                    setSelectedCategory(cat.key);
                    setChecked({});
                  }}
                  className={cn(
                    "flex min-h-11 shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-base font-medium transition-all duration-200",
                    isActive
                      ? "bg-primary font-bold text-primary-foreground shadow-md"
                      : "border border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground"
                  )}
                >
                  <Icon className="size-5 shrink-0" />
                  <span className="whitespace-nowrap">{t(`categories.${cat.labelKey}`)}</span>
                </button>
              );
            })}
          </div>
          {/* Desktop: grid */}
          <div className="hidden gap-2 sm:grid sm:grid-cols-3 lg:grid-cols-4">
            {availableCategories.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => {
                    setSelectedCategory(cat.key);
                    setChecked({});
                  }}
                  className={cn(
                    "flex min-h-11 items-center gap-2 rounded-xl px-4 py-3 text-base font-medium transition-all duration-200",
                    isActive
                      ? "bg-primary font-bold text-primary-foreground shadow-md"
                      : "border border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground"
                  )}
                >
                  <Icon className="size-5 shrink-0" />
                  <span>{t(`categories.${cat.labelKey}`)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      {/* Progress Bar */}
      <AnimatedSection delay={0.1}>
        <div className="mb-6 rounded-xl border border-border bg-card p-5 sm:mb-8 sm:p-5">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-foreground">
              {t("progress", { checked: checkedCount, total: totalItems })}
            </span>
            <span className={cn(
              "font-bold",
              progress === 100 ? "text-green-600" : "text-primary"
            )}>
              {progress}%
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-muted">
            <motion.div
              className={cn(
                "h-full rounded-full",
                progress === 100 ? "bg-green-500" : "bg-primary"
              )}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
          {progress === 100 && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 text-sm font-medium text-green-600"
            >
              {t("complete")}
            </motion.p>
          )}
        </div>
      </AnimatedSection>

      {/* Selected Class Header */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
              <category.icon className="size-5 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold">
                {t(`categories.${category.labelKey}`)}
              </h2>
              <p className="text-sm text-muted-foreground">
                {t("classesIncluded")}: {category.classes.join(", ")}
              </p>
            </div>
          </div>

          {/* Universal Documents */}
          <div className="mb-6">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              {t("requiredDocuments")}
            </h3>
            <div className="space-y-2">
              {universalItems.map((item, index) => (
                <ChecklistRow
                  key={item.id}
                  item={item}
                  isChecked={!!checked[item.id]}
                  onToggle={() => toggleItem(item.id)}
                  t={t}
                  delay={index * 0.03}
                />
              ))}
            </div>
          </div>

          {/* Additional Documents */}
          {additionalItems.length > 0 && (
            <div className="mb-6">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                {t("additionalDocuments")}
              </h3>
              <div className="space-y-2">
                {additionalItems.map((item, index) => (
                  <ChecklistRow
                    key={item.id}
                    item={item}
                    isChecked={!!checked[item.id]}
                    onToggle={() => toggleItem(item.id)}
                    t={t}
                    delay={(universalItems.length + index) * 0.03}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Info Box */}
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-3.5 sm:mt-8 sm:p-4">
            <PiInfo className="mt-0.5 size-5 shrink-0 text-primary" />
            <div className="text-xs text-muted-foreground sm:text-sm">
              <p className="font-medium text-foreground">{t("infoTitle")}</p>
              <p className="mt-1">{t("infoText")}</p>
            </div>
          </div>

          {/* Print Button — hidden on mobile (print doesn't work well), shown on desktop */}
          <div className="mt-6 flex justify-center sm:mt-8">
            <Button
              variant="outline"
              className="rounded-full"
              onClick={handlePrint}
            >
              <PiPrinter className="mr-2 size-4" />
              {t("print")}
            </Button>
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Checklist Row                                                       */
/* ------------------------------------------------------------------ */

function ChecklistRow({
  item,
  isChecked,
  onToggle,
  t,
  delay = 0,
}: {
  item: ChecklistItem;
  isChecked: boolean;
  onToggle: () => void;
  t: (key: string) => string;
  delay?: number;
}) {
  const [showNote, setShowNote] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2, delay }}
    >
      <div
        className={cn(
          "group flex min-h-16 items-start gap-3 rounded-xl border p-3.5 transition-all duration-200 cursor-pointer sm:p-4",
          isChecked
            ? "border-green-200 bg-green-50/50"
            : "border-border bg-card hover:border-primary/30 active:scale-[0.98]"
        )}
        onClick={onToggle}
      >
        {/* Checkbox */}
        <div
          className={cn(
            "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border-2 transition-all duration-200",
            isChecked
              ? "border-green-500 bg-green-500 text-white"
              : "border-border group-hover:border-primary/50"
          )}
        >
          {isChecked && <PiCheck className="size-4" />}
        </div>

        {/* Label */}
        <div className="flex-1 min-w-0">
          <span
            className={cn(
              "text-base font-medium transition-all duration-200",
              isChecked
                ? "text-green-700 line-through"
                : "text-foreground"
            )}
          >
            {t(`items.${item.labelKey}`)}
          </span>

          {/* Note toggle */}
          {item.noteKey && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowNote(!showNote);
                }}
                className="ml-2 inline-flex items-center gap-0.5 text-xs text-primary hover:underline"
              >
                <PiInfo className="size-3" />
                <PiCaretDown className={cn("size-3 transition-transform", showNote && "rotate-180")} />
              </button>
              <AnimatePresence>
                {showNote && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-2 text-xs text-muted-foreground"
                  >
                    {t(`notes.${item.noteKey}`)}
                  </motion.p>
                )}
              </AnimatePresence>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
