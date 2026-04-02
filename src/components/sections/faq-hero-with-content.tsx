"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "motion/react";
import { AnimatedSection } from "@/components/shared/animated-section";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import {
  PiMagnifyingGlass,
  PiCaretRight,
  PiPhone,
  PiEnvelope,
  PiFileText,
  PiCalendarBlank,
  PiArrowRight,
  PiChatCircle,
} from "react-icons/pi";
import {
  FaqAccordionCards,
  FAQ_CATEGORIES,
  FAQ_CATEGORY_ICONS,
  FALLBACK_FAQ_ITEMS,
  type FaqItem,
  type FaqCategory,
} from "@/components/sections/faq-content";

/* ------------------------------------------------------------------ */
/* Main FAQ page component                                             */
/* ------------------------------------------------------------------ */

export function FaqHeroWithContent({
  faqs,
  heroImageUrl,
  heroTitle,
  heroSubtitle,
  contactPhone,
  contactEmail,
  whatsappNumber,
  whatsappMessage,
  officeHours,
}: {
  faqs?: FaqItem[];
  heroImageUrl?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  contactPhone?: string;
  contactEmail?: string;
  whatsappNumber?: string;
  whatsappMessage?: string;
  officeHours?: string;
}) {
  const t = useTranslations("faq");
  const [searchQuery, setSearchQuery] = useState("");

  const items = faqs && faqs.length > 0 ? faqs : FALLBACK_FAQ_ITEMS;

  // Normalize categories: lowercase + trim to handle DB inconsistencies
  const normalizedItems = useMemo(
    () => items.map((item) => ({ ...item, category: item.category.toLowerCase().trim() })),
    [items]
  );

  // Derive available categories from the FAQ data
  const availableCategories = useMemo(
    () => FAQ_CATEGORIES.filter((cat) => normalizedItems.some((item) => item.category === cat)),
    [normalizedItems]
  );

  // Default to first available category (fall back from "general" if it has no items)
  const defaultCategory = availableCategories.includes("general")
    ? "general"
    : availableCategories[0] || "general";
  const [activeCategory, setActiveCategory] = useState<FaqCategory>(defaultCategory);

  // Filter FAQ items based on search or category
  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (query.length > 0) {
      return normalizedItems.filter(
        (item) =>
          item.question.toLowerCase().includes(query) ||
          item.answer.toLowerCase().includes(query)
      );
    }
    return normalizedItems.filter((item) => item.category === activeCategory);
  }, [normalizedItems, searchQuery, activeCategory]);

  const isSearchActive = searchQuery.trim().length > 0;

  // Handle popular link click: set as search query
  function handlePopularClick(term: string) {
    setSearchQuery(term);
  }

  // Handle category change: clear search
  function handleCategoryChange(cat: FaqCategory) {
    setSearchQuery("");
    setActiveCategory(cat);
  }

  return (
    <>
      {/* ============================================================ */}
      {/* Hero Section                                                  */}
      {/* ============================================================ */}
      <section
        className={cn(
          "relative overflow-hidden px-4 py-12 sm:py-16 lg:py-20",
          heroImageUrl
            ? "bg-foreground"
            : "bg-linear-to-br from-foreground/90 to-primary/80"
        )}
      >
          {heroImageUrl && (
            <Image
              src={heroImageUrl}
              alt="BA Fahrschule FAQ Hintergrundbild"
              fill
              className="object-cover"
              priority
            />
          )}
          {heroImageUrl && (
            <div className="absolute inset-0 bg-linear-to-br from-foreground/85 to-primary/75" />
          )}

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <AnimatedSection>
              <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                {heroTitle || t("title")}
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-base font-medium text-white/90 sm:mt-4 sm:text-lg">
                {heroSubtitle || t("subtitle")}
              </p>
            </AnimatedSection>

            {/* Search bar */}
            <AnimatedSection delay={0.15}>
              <div className="mt-6 sm:mt-8">
                <div className="relative mx-auto max-w-2xl">
                  <PiMagnifyingGlass className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t("search.placeholder")}
                    className="h-12 w-full rounded-xl bg-card py-3.5 pl-12 pr-4 text-base text-foreground shadow-xl ring-2 ring-transparent placeholder:text-muted-foreground transition-shadow duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:shadow-2xl sm:py-4"
                  />
                </div>

                {/* Popular links */}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-base">
                  <span className="font-medium text-white/70">
                    {t("search.popular")}
                  </span>
                  {[0, 1, 2].map((idx) => (
                    <button
                      key={idx}
                      onClick={() =>
                        handlePopularClick(t(`search.popularLinks.${idx}`))
                      }
                      className="min-h-11 rounded-lg px-2 py-2 text-white underline underline-offset-2 transition-colors hover:text-white/80"
                    >
                      {t(`search.popularLinks.${idx}`)}
                    </button>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
      </section>

      {/* ============================================================ */}
      {/* Two-column layout: sidebar + content                          */}
      {/* ============================================================ */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
            {/* ------ Sidebar ------ */}
            <aside className="w-full shrink-0 lg:w-1/4">
              {/* Mobile: horizontal scroll */}
              <div className="lg:hidden">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {t("sidebar.title")}
                </p>
                <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 scrollbar-none">
                  {availableCategories.map((cat, idx) => {
                    const Icon = FAQ_CATEGORY_ICONS[cat];
                    const isActive = !isSearchActive && activeCategory === cat;
                    return (
                      <motion.button
                        key={cat}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.05 }}
                        onClick={() => handleCategoryChange(cat)}
                        className={cn(
                          "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg px-4 py-3 text-base font-medium transition-all duration-200",
                          isActive
                            ? "bg-primary font-bold text-primary-foreground shadow-md"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                      >
                        <Icon className="size-4" />
                        {t(`categories.${cat}`)}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Desktop: vertical sticky sidebar */}
              <div className="hidden lg:block">
                <nav className="sticky top-28">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {t("sidebar.title")}
                  </p>
                  <div className="flex flex-col gap-1">
                    {availableCategories.map((cat, idx) => {
                      const Icon = FAQ_CATEGORY_ICONS[cat];
                      const isActive = !isSearchActive && activeCategory === cat;
                      return (
                        <motion.button
                          key={cat}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.05 }}
                          onClick={() => handleCategoryChange(cat)}
                          className={cn(
                            "flex min-h-11 w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-base transition-all duration-200",
                            isActive
                              ? "bg-primary font-bold text-primary-foreground shadow-md"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          )}
                        >
                          <Icon className="size-5 shrink-0" />
                          <span className="flex-1">
                            {t(`categories.${cat}`)}
                          </span>
                          <PiCaretRight
                            className={cn(
                              "size-4 shrink-0 transition-transform duration-200",
                              isActive && "translate-x-0.5"
                            )}
                          />
                        </motion.button>
                      );
                    })}
                  </div>
                </nav>
              </div>
            </aside>

            {/* ------ Main content ------ */}
            <div className="min-w-0 flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={isSearchActive ? `search-${searchQuery.trim()}` : `cat-${activeCategory}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Category header */}
                  {!isSearchActive && (
                    <div className="mb-6 sm:mb-8">
                      <h2 className="text-xl font-bold sm:text-2xl lg:text-3xl">
                        {t(`categories.${activeCategory}`)}
                      </h2>
                      <p className="mt-1.5 text-sm text-muted-foreground sm:mt-2 sm:text-base">
                        {t(`categoryDescriptions.${activeCategory}`)}
                      </p>
                    </div>
                  )}

                  {/* Search results header */}
                  {isSearchActive && (
                    <div className="mb-6 sm:mb-8">
                      <h2 className="text-xl font-bold sm:text-2xl lg:text-3xl">
                        {filteredItems.length > 0
                          ? `${filteredItems.length} ${filteredItems.length === 1 ? "Ergebnis" : "Ergebnisse"}`
                          : ""}
                      </h2>
                    </div>
                  )}

                  {/* FAQ accordion cards */}
                  {filteredItems.length > 0 ? (
                    <div className="space-y-3 sm:space-y-4">
                      {filteredItems.map((item, index) => (
                        <motion.div
                          key={`${item.category}-${index}`}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.25,
                            delay: index * 0.05,
                            ease: "easeOut",
                          }}
                        >
                          <FaqAccordionCards
                            items={[item]}
                          />
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    isSearchActive && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.25 }}
                        className="flex flex-col items-center justify-center rounded-xl border border-border bg-muted/50 px-6 py-16 text-center"
                      >
                        <div className="flex size-16 items-center justify-center rounded-full bg-muted">
                          <PiMagnifyingGlass className="size-7 text-muted-foreground" />
                        </div>
                        <p className="mt-4 text-base font-medium text-muted-foreground">
                          {t("noResults", { query: searchQuery.trim() })}
                        </p>
                      </motion.div>
                    )
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Resource Cards */}
              <AnimatedSection delay={0.2}>
                <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2">
                  {/* Document Checklist */}
                  <div className="group flex flex-col items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/10 sm:gap-4 sm:p-8">
                    <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10">
                      <PiFileText className="size-5 text-primary sm:size-6" />
                    </div>
                    <h4 className="text-lg font-bold sm:text-xl">{t("resources.checklist.title")}</h4>
                    <p className="text-sm text-muted-foreground">
                      {t("resources.checklist.description")}
                    </p>
                    <Link
                      href="/checkliste"
                      className="mt-1 inline-flex min-h-11 items-center gap-1 font-bold text-primary transition-all duration-200 hover:gap-2 sm:mt-2"
                    >
                      {t("resources.checklist.action")}
                      <PiArrowRight className="size-4" />
                    </Link>
                  </div>

                  {/* Theory Class Schedule */}
                  <div className="group flex flex-col items-start gap-3 rounded-xl border border-secondary/20 bg-secondary/5 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-secondary/10 sm:gap-4 sm:p-8">
                    <div className="flex size-12 items-center justify-center rounded-lg bg-secondary/10">
                      <PiCalendarBlank className="size-5 text-secondary sm:size-6" />
                    </div>
                    <h4 className="text-lg font-bold sm:text-xl">{t("resources.schedule.title")}</h4>
                    <p className="text-sm text-muted-foreground">
                      {t("resources.schedule.description")}
                    </p>
                    <Link
                      href="/theorieplan"
                      className="mt-1 inline-flex min-h-11 items-center gap-1 font-bold text-secondary-foreground transition-all duration-200 hover:gap-2 sm:mt-2"
                    >
                      {t("resources.schedule.action")}
                      <PiArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* CTA Banner                                                      */}
      {/* ============================================================ */}
      <section className="pb-12 sm:pb-16 lg:pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className={cn(
            "overflow-hidden rounded-3xl border border-border shadow-2xl shadow-primary/10",
            whatsappNumber ? "flex flex-col md:flex-row" : ""
          )}>
            {/* Contact info */}
            <div className={cn(
              "flex flex-col justify-center bg-primary p-6 text-primary-foreground sm:p-8 md:p-12 lg:p-16",
              whatsappNumber ? "md:w-1/2" : "text-center items-center"
            )}>
              <h2 className="text-2xl font-bold sm:text-3xl">
                {t("cta.title")}
              </h2>
              <p className={cn(
                "mt-3 text-sm leading-relaxed text-primary-foreground/80 sm:mt-4 sm:text-base",
                !whatsappNumber && "mx-auto max-w-lg"
              )}>
                {t("cta.subtitle")}
              </p>
              <div className={cn(
                "mt-6 space-y-3 sm:mt-8 sm:space-y-4",
                !whatsappNumber && "flex flex-col items-center sm:flex-row sm:justify-center sm:gap-8 sm:space-y-0"
              )}>
                <a
                  href={`tel:${(contactPhone || t("cta.phone")).replace(/\s/g, "")}`}
                  className="flex min-h-11 items-center gap-3 text-primary-foreground transition-opacity hover:opacity-80 sm:gap-4"
                >
                  <div className="flex size-10 items-center justify-center rounded-full bg-white/10">
                    <PiPhone className="size-5" />
                  </div>
                  <span className="font-bold">{contactPhone || t("cta.phone")}</span>
                </a>
                <a
                  href={`mailto:${contactEmail || t("cta.email")}`}
                  className="flex min-h-11 items-center gap-3 text-primary-foreground transition-opacity hover:opacity-80 sm:gap-4"
                >
                  <div className="flex size-10 items-center justify-center rounded-full bg-white/10">
                    <PiEnvelope className="size-5" />
                  </div>
                  <span className="font-bold">{contactEmail || t("cta.email")}</span>
                </a>
              </div>
              {!whatsappNumber && (
                <Link
                  href="/kontakt"
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-foreground px-8 py-3.5 font-bold text-background shadow-lg transition-colors duration-200 hover:bg-foreground/90"
                >
                  {t("cta.button")}
                  <PiCaretRight className="size-4" />
                </Link>
              )}
            </div>

            {/* WhatsApp chat panel — only shown if WhatsApp is configured */}
            {whatsappNumber && (
              <div className="flex flex-col items-center justify-center bg-muted p-6 text-center sm:p-8 md:w-1/2 md:p-12 lg:p-16">
                <div className="flex size-20 items-center justify-center rounded-full bg-primary/10 shadow-lg sm:size-24">
                  <PiChatCircle className="size-8 text-primary sm:size-10" />
                </div>
                <h3 className="mt-5 text-lg font-bold sm:mt-6 sm:text-xl">{t("cta.chatTitle")}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {t("cta.chatDescriptionBase")}{officeHours ? ` ${officeHours}` : ""}
                </p>
                <a
                  href={`https://wa.me/${whatsappNumber.replace(/[^0-9]/g, "")}${whatsappMessage ? `?text=${encodeURIComponent(whatsappMessage)}` : ""}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full rounded-xl bg-foreground py-3.5 text-center font-bold text-background shadow-lg transition-colors duration-200 hover:bg-foreground/90 sm:mt-8 sm:py-4"
                >
                  {t("cta.chatButton")}
                </a>
              </div>
            )}
          </div>
        </AnimatedSection>
        </div>
      </section>
    </>
  );
}
