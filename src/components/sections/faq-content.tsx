"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatedSection } from "@/components/shared/animated-section";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import {
  PiInfo,
  PiUserCheck,
  PiBookOpen,
  PiCheckCircle,
  PiCurrencyDollar,
} from "react-icons/pi";
import type { IconType } from "react-icons";

export type { FaqItem } from "@/lib/faq-data";
export { FALLBACK_FAQ_ITEMS } from "@/lib/faq-data";
import type { FaqItem } from "@/lib/faq-data";
import { FALLBACK_FAQ_ITEMS } from "@/lib/faq-data";

const categories = [
  "all",
  "general",
  "registration",
  "pricing",
  "theory",
  "practical",
] as const;

/** Category keys without "all" */
export type FaqCategory = Exclude<(typeof categories)[number], "all">;

/** Map of category key to its Pi icon */
export const FAQ_CATEGORY_ICONS: Record<FaqCategory, IconType> = {
  general: PiInfo,
  registration: PiUserCheck,
  pricing: PiCurrencyDollar,
  theory: PiBookOpen,
  practical: PiCheckCircle,
};

/** Ordered list of non-"all" categories */
export const FAQ_CATEGORIES: FaqCategory[] = [
  "general",
  "registration",
  "pricing",
  "theory",
  "practical",
];

/**
 * Category filter pills — can be rendered standalone (e.g. inside a hero)
 */
export function FaqCategoryPills({
  faqs,
  activeCategory,
  onCategoryChange,
  variant = "light",
}: {
  faqs?: FaqItem[];
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  /** "light" = on white bg, "dark" = on dark hero bg (glass morphism) */
  variant?: "light" | "dark";
}) {
  const t = useTranslations("faq");
  const items = faqs && faqs.length > 0 ? faqs : FALLBACK_FAQ_ITEMS;

  const availableCategories = categories.filter(
    (cat) => cat === "all" || items.some((item) => item.category === cat)
  );

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {availableCategories.map((cat) => (
        <button
          key={cat}
          onClick={() => onCategoryChange(cat)}
          className={cn(
            "inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2.5 text-base font-medium transition-all duration-200 sm:px-5",
            variant === "dark"
              ? activeCategory === cat
                ? "bg-white font-bold text-primary shadow-lg ring-2 ring-white"
                : "border border-white/10 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
              : activeCategory === cat
                ? "bg-primary font-bold text-primary-foreground shadow-lg"
                : "border border-border bg-background text-foreground hover:bg-muted"
          )}
        >
          {cat === "all"
            ? t("all")
            : t(`categories.${cat as Exclude<typeof cat, "all">}`)}
        </button>
      ))}
    </div>
  );
}

export function FaqContent({ faqs }: { faqs?: FaqItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const items = faqs && faqs.length > 0 ? faqs : FALLBACK_FAQ_ITEMS;

  const filteredFaqs =
    activeCategory === "all"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Category Filters */}
      <AnimatedSection>
        <FaqCategoryPills
          faqs={faqs}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          variant="light"
        />
      </AnimatedSection>

      {/* FAQ Accordion */}
      <AnimatedSection className="mt-10" delay={0.15}>
        <Accordion>
          {filteredFaqs.map((item, index) => (
            <AccordionItem key={index} value={index}>
              <AccordionTrigger className="text-left text-base">
                {item.question}
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground">{item.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </AnimatedSection>
    </>
  );
}

/**
 * FAQ accordion only — filtered by activeCategory.
 * Used when pills are rendered separately (e.g. in a hero).
 */
export function FaqAccordionOnly({
  faqs,
  activeCategory,
}: {
  faqs?: FaqItem[];
  activeCategory: string;
}) {
  const items = faqs && faqs.length > 0 ? faqs : FALLBACK_FAQ_ITEMS;
  const filteredFaqs =
    activeCategory === "all"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <AnimatedSection delay={0.15}>
      <Accordion>
        {filteredFaqs.map((item, index) => (
          <AccordionItem key={index} value={index}>
            <AccordionTrigger className="text-left text-base">
              {item.question}
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-muted-foreground">{item.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </AnimatedSection>
  );
}

/**
 * Card-style FAQ accordion for the redesigned FAQ page.
 * Each item is rendered as a bordered card with hover effects.
 */
export function FaqAccordionCards({
  items,
  noResultsMessage,
}: {
  items: FaqItem[];
  noResultsMessage?: string;
}) {
  if (items.length === 0 && noResultsMessage) {
    return (
      <AnimatedSection delay={0.15}>
        <div className="rounded-xl border border-border bg-muted/50 px-6 py-12 text-center">
          <p className="text-muted-foreground">{noResultsMessage}</p>
        </div>
      </AnimatedSection>
    );
  }

  return (
    <AnimatedSection delay={0.15}>
      <Accordion className="space-y-4">
        {items.map((item, index) => (
          <AccordionItem
            key={`${item.category}-${index}`}
            value={index}
            className="rounded-xl border border-border shadow-sm overflow-hidden transition-colors hover:border-primary/30 not-last:border-b-0"
          >
            <AccordionTrigger className="px-6 py-5 text-left text-base font-bold hover:text-primary sm:text-lg">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="border-t border-border/50">
              <p className="px-6 pt-4 pb-6 leading-relaxed text-muted-foreground">
                {item.answer}
              </p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </AnimatedSection>
  );
}

/** Subset of FAQs for embedding on the contact page */
export function FaqSubset({ faqs }: { faqs?: FaqItem[] }) {
  const items = faqs && faqs.length > 0 ? faqs : FALLBACK_FAQ_ITEMS;
  const topFaqs = items.slice(0, 5);

  return (
    <Accordion>
      {topFaqs.map((item, index) => (
        <AccordionItem key={index} value={index}>
          <AccordionTrigger className="text-left text-sm">
            {item.question}
          </AccordionTrigger>
          <AccordionContent>
            <p className="text-muted-foreground">{item.answer}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
