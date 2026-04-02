"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { PiCaretLeft, PiCaretRight, PiCalendarBlank } from "react-icons/pi";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const MONTH_NAMES_DE = [
  "Januar", "Februar", "März", "April", "Mai", "Juni",
  "Juli", "August", "September", "Oktober", "November", "Dezember",
];

const DAY_NAMES_DE = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number): number {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1; // Convert Sunday=0 to Monday-based (0=Mon)
}

function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatDisplayDate(value: string): string {
  if (!value) return "";
  try {
    const [y, m, d] = value.split("-");
    return `${d}.${m}.${y}`;
  } catch {
    return value;
  }
}

function parseValue(value: string): { year: number; month: number; day: number } | null {
  if (!value) return null;
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return null;
  return { year: y, month: m - 1, day: d };
}

/* ------------------------------------------------------------------ */
/* Year Selector                                                       */
/* ------------------------------------------------------------------ */

function YearGrid({
  currentYear,
  onSelect,
}: {
  currentYear: number;
  onSelect: (year: number) => void;
}) {
  const startYear = currentYear - 6;
  const years = Array.from({ length: 12 }, (_, i) => startYear + i);

  return (
    <div className="grid grid-cols-3 gap-1.5 p-2">
      {years.map((y) => (
        <button
          key={y}
          type="button"
          onClick={() => onSelect(y)}
          className={cn(
            "rounded-lg py-2 text-sm font-medium transition-colors",
            y === currentYear
              ? "bg-primary text-primary-foreground"
              : "text-foreground hover:bg-muted"
          )}
        >
          {y}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* DatePicker Component                                                */
/* ------------------------------------------------------------------ */

interface DatePickerProps {
  value?: string; // "YYYY-MM-DD"
  onChange?: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  error?: string;
  id?: string;
  className?: string;
  disabled?: boolean;
  /** Minimum selectable date */
  minDate?: string;
  /** Maximum selectable date */
  maxDate?: string;
}

export function DatePicker({
  value = "",
  onChange,
  onBlur,
  placeholder = "TT.MM.JJJJ",
  error,
  id,
  className,
  disabled,
  minDate,
  maxDate,
}: DatePickerProps) {
  const tc = useTranslations("common.datePicker");
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<"days" | "years">("days");
  const containerRef = useRef<HTMLDivElement>(null);

  const parsed = parseValue(value);
  const today = new Date();

  const [viewYear, setViewYear] = useState(parsed?.year ?? today.getFullYear());
  const [viewMonth, setViewMonth] = useState(parsed?.month ?? today.getMonth());
  const [prevValue, setPrevValue] = useState(value);

  // Sync view when value changes externally (derived state pattern)
  if (value !== prevValue) {
    setPrevValue(value);
    const newParsed = parseValue(value);
    if (newParsed) {
      setViewYear(newParsed.year);
      setViewMonth(newParsed.month);
    }
  }

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setView("days");
        onBlur?.();
      }
    }
    if (isOpen) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen, onBlur]);

  // Close on Escape
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsOpen(false);
        setView("days");
      }
    }
    if (isOpen) document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen]);

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);
  const days = useMemo(() => {
    const arr: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) arr.push(null);
    for (let d = 1; d <= daysInMonth; d++) arr.push(d);
    return arr;
  }, [firstDay, daysInMonth]);

  const isDateDisabled = useCallback(
    (day: number) => {
      const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      if (minDate && dateStr < minDate) return true;
      if (maxDate && dateStr > maxDate) return true;
      return false;
    },
    [viewYear, viewMonth, minDate, maxDate]
  );

  const handleSelectDay = useCallback(
    (day: number) => {
      const date = new Date(viewYear, viewMonth, day);
      onChange?.(formatDate(date));
      setIsOpen(false);
      setView("days");
    },
    [viewYear, viewMonth, onChange]
  );

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectYear = (year: number) => {
    setViewYear(year);
    setView("days");
  };

  const isSelected = (day: number) => {
    if (!parsed) return false;
    return parsed.year === viewYear && parsed.month === viewMonth && parsed.day === day;
  };

  const isToday = (day: number) => {
    return (
      today.getFullYear() === viewYear &&
      today.getMonth() === viewMonth &&
      today.getDate() === day
    );
  };

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      {/* Input trigger */}
      <button
        type="button"
        id={id}
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className={cn(
          "flex h-12 w-full items-center gap-2.5 rounded-lg border bg-transparent px-3.5 text-left text-sm transition-colors",
          isOpen
            ? "border-primary ring-1 ring-primary/30"
            : "border-input hover:border-primary/50",
          error && "border-destructive ring-1 ring-destructive/20",
          disabled && "cursor-not-allowed opacity-50",
        )}
      >
        <PiCalendarBlank className="size-4.5 shrink-0 text-muted-foreground" />
        <span className={cn("flex-1", value ? "text-foreground" : "text-muted-foreground")}>
          {value ? formatDisplayDate(value) : placeholder}
        </span>
      </button>

      {/* Dropdown calendar */}
      {isOpen && (
        <div role="dialog" aria-label={tc("calendar")} className="absolute left-0 top-full z-50 mt-1.5 w-[300px] overflow-hidden rounded-xl border border-border bg-card shadow-xl animate-in fade-in-0 zoom-in-95 slide-in-from-top-2">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border/50 px-3 py-2.5">
            <button
              type="button"
              onClick={view === "years" ? () => setViewYear((y) => y - 12) : handlePrevMonth}
              aria-label={view === "years" ? tc("previousYears") : tc("previousMonth")}
              className="flex size-11 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <PiCaretLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setView(view === "days" ? "years" : "days")}
              className="rounded-lg px-3 py-1 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              {view === "years"
                ? `${viewYear - 6} – ${viewYear + 5}`
                : `${MONTH_NAMES_DE[viewMonth]} ${viewYear}`}
            </button>
            <button
              type="button"
              onClick={view === "years" ? () => setViewYear((y) => y + 12) : handleNextMonth}
              aria-label={view === "years" ? tc("nextYears") : tc("nextMonth")}
              className="flex size-11 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <PiCaretRight className="size-4" />
            </button>
          </div>

          {view === "years" ? (
            <YearGrid currentYear={viewYear} onSelect={handleSelectYear} />
          ) : (
            <div className="p-2">
              {/* Day names header */}
              <div className="mb-1 grid grid-cols-7 gap-0.5">
                {DAY_NAMES_DE.map((d) => (
                  <div
                    key={d}
                    className="flex h-8 items-center justify-center text-xs font-medium text-muted-foreground"
                  >
                    {d}
                  </div>
                ))}
              </div>

              {/* Days grid */}
              <div className="grid grid-cols-7 gap-0.5">
                {days.map((day, i) =>
                  day === null ? (
                    <div key={`empty-${i}`} className="h-9" />
                  ) : (
                    <button
                      key={day}
                      type="button"
                      disabled={isDateDisabled(day)}
                      onClick={() => handleSelectDay(day)}
                      className={cn(
                        "flex h-9 items-center justify-center rounded-lg text-sm font-medium transition-colors",
                        isSelected(day)
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : isToday(day)
                            ? "bg-primary/10 text-primary font-semibold"
                            : "text-foreground hover:bg-muted",
                        isDateDisabled(day) && "cursor-not-allowed text-muted-foreground/40 hover:bg-transparent"
                      )}
                    >
                      {day}
                    </button>
                  )
                )}
              </div>

              {/* Today shortcut */}
              <div className="mt-1.5 border-t border-border/50 pt-1.5">
                <button
                  type="button"
                  onClick={() => handleSelectDay(today.getDate())}
                  className="w-full rounded-lg py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/5"
                >
                  Heute
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Error */}
      {error && (
        <p className="mt-1 text-xs text-destructive">{error}</p>
      )}
    </div>
  );
}
