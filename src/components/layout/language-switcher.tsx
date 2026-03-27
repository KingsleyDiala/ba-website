"use client";

import { useState, useRef, useEffect } from "react";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { motion, AnimatePresence } from "motion/react";
import { TfiWorld } from "react-icons/tfi";
import { PiCheck } from "react-icons/pi";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

const languages: { code: Locale; flag: string; name: string; shortName: string }[] = [
  { code: "de", flag: "🇩🇪", name: "Deutsch", shortName: "DE" },
  { code: "en", flag: "🇬🇧", name: "English", shortName: "EN" },
  { code: "ar", flag: "🇸🇦", name: "العربية", shortName: "AR" },
  { code: "uk", flag: "🇺🇦", name: "Українська", shortName: "UK" },
  { code: "fr", flag: "🇫🇷", name: "Français", shortName: "FR" },
];

interface LanguageSwitcherProps {
  variant?: "icon" | "full";
  className?: string;
}

export function LanguageSwitcher({
  variant = "icon",
  className,
}: LanguageSwitcherProps) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentLanguage = languages.find((l) => l.code === locale) ?? languages[0];

  function handleLocaleChange(newLocale: Locale) {
    setOpen(false);
    if (newLocale !== locale) {
      router.replace(pathname, { locale: newLocale });
    }
  }

  // Close on click outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [open]);

  // Close on escape
  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [open]);

  // Full variant (for mobile menu drawer)
  if (variant === "full") {
    return (
      <div className={cn("flex flex-col gap-1", className)}>
        <span className="mb-1 px-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">
          Language
        </span>
        {languages.map((lang) => {
          const isActive = locale === lang.code;
          return (
            <motion.button
              key={lang.code}
              onClick={() => handleLocaleChange(lang.code)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                isActive
                  ? "bg-primary/10 font-semibold text-primary"
                  : "font-medium text-foreground hover:bg-accent"
              )}
              whileTap={{ scale: 0.97 }}
            >
              <span className="text-base leading-none">{lang.flag}</span>
              <span className="flex-1 text-left">{lang.name}</span>
              {isActive && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 25 }}
                >
                  <PiCheck className="size-4 text-primary" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    );
  }

  // Icon variant (header) — modern popover
  return (
    <div ref={containerRef} className="relative">
      <motion.button
        onClick={() => setOpen(!open)}
        className={cn(
          "inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-border/60 bg-card px-3 text-sm font-medium transition-colors hover:bg-accent",
          open && "bg-accent",
          className
        )}
        whileTap={{ scale: 0.97 }}
        aria-expanded={open}
        aria-haspopup="true"
      >
        <TfiWorld className="size-4 text-muted-foreground" />
        <span className="font-semibold">{currentLanguage.shortName}</span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute right-0 top-full z-50 mt-2 min-w-50 overflow-hidden rounded-xl border border-border/60 bg-card p-1.5 shadow-lg"
          >
            {languages.map((lang, index) => {
              const isActive = locale === lang.code;
              return (
                <motion.button
                  key={lang.code}
                  onClick={() => handleLocaleChange(lang.code)}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03, duration: 0.15 }}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                    isActive
                      ? "bg-primary/10 font-semibold text-primary"
                      : "font-medium text-foreground hover:bg-accent"
                  )}
                >
                  <span className="text-lg leading-none">{lang.flag}</span>
                  <span className="flex-1 text-left">{lang.name}</span>
                  {isActive && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 25 }}
                    >
                      <PiCheck className="size-4 text-primary" />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
