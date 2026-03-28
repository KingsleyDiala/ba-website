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
  PiCar,
  PiBookOpen,
  PiCheckCircle,
  PiCurrencyDollar,
} from "react-icons/pi";
import type { IconType } from "react-icons";

export type FaqItem = {
  question: string;
  answer: string;
  category: string;
};

export const FALLBACK_FAQ_ITEMS: FaqItem[] = [
  // General
  {
    question: "Wie lange dauert die Fahrausbildung?",
    answer:
      "Die Dauer der Fahrausbildung hängt von der gewählten Führerscheinklasse und deinem individuellen Lernfortschritt ab. In der Regel dauert die Ausbildung für Klasse B zwischen 3 und 6 Monaten.",
    category: "general",
  },
  {
    question: "Welche Unterlagen benötige ich für die Anmeldung?",
    answer:
      "Für die Anmeldung benötigst du einen gültigen Personalausweis oder Reisepass, ein biometrisches Passfoto, einen Sehtest und eine Bescheinigung über einen Erste-Hilfe-Kurs.",
    category: "general",
  },
  {
    question: "An welchen Standorten bietet BA Fahrschule Unterricht an?",
    answer:
      "Wir haben Standorte in Erfurt, Artern, Sömmerda und Bad Frankenhausen. Du kannst deinen Theorieunterricht und Fahrstunden an jedem unserer Standorte absolvieren.",
    category: "general",
  },
  // Registration
  {
    question: "Wie melde ich mich zur Fahrausbildung an?",
    answer:
      "Du kannst dich ganz einfach über unser Online-Formular anmelden oder persönlich an einem unserer Standorte vorbeikommen. Nach der Anmeldung erhältst du alle weiteren Informationen per E-Mail.",
    category: "registration",
  },
  {
    question: "Kann ich mich auch online anmelden?",
    answer:
      "Ja, wir bieten eine vollständige Online-Anmeldung an. Nutze einfach unser Anmeldeformular auf der Website und wir melden uns bei dir.",
    category: "registration",
  },
  {
    question: "Ab welchem Alter kann ich mich anmelden?",
    answer:
      "Für den Führerschein Klasse B (PKW) kannst du dich ab 16,5 Jahren anmelden. Die Prüfung kannst du frühestens mit 17 Jahren (begleitetes Fahren) oder 18 Jahren ablegen.",
    category: "registration",
  },
  // Pricing
  {
    question: "Was kostet der Führerschein Klasse B?",
    answer:
      "Die Grundgebühr für den Führerschein Klasse B beträgt ab 2.200 Euro. Die Gesamtkosten hängen von der Anzahl der benötigten Fahrstunden ab. Wir beraten dich gerne individuell.",
    category: "pricing",
  },
  {
    question: "Gibt es Ratenzahlung?",
    answer:
      "Ja, wir bieten flexible Ratenzahlungsmöglichkeiten an. Sprich uns einfach bei der Anmeldung darauf an, und wir finden eine passende Lösung für dich.",
    category: "pricing",
  },
  {
    question: "Sind Übungsfahrten in der Grundgebühr enthalten?",
    answer:
      "Die Grundgebühr beinhaltet den Theorieunterricht und Verwaltungskosten. Fahrstunden werden separat berechnet. Die Pflichtfahrstunden sind in jedem Fall zu absolvieren.",
    category: "pricing",
  },
  // Theory
  {
    question: "Wie läuft der Theorieunterricht ab?",
    answer:
      "Der Theorieunterricht findet regelmäßig an unseren Standorten statt. Du musst eine bestimmte Anzahl an Theoriestunden absolvieren (je nach Führerscheinklasse). Ergänzend empfehlen wir eine Lern-App für die Prüfungsvorbereitung.",
    category: "theory",
  },
  {
    question: "Wie viele Theoriestunden brauche ich?",
    answer:
      "Für Klasse B sind 14 Theoriestunden (12 Grundstoff + 2 klassenspezifisch) vorgeschrieben. Bei Erweiterung einer bestehenden Fahrerlaubnis reduziert sich die Anzahl.",
    category: "theory",
  },
  {
    question: "Kann ich die Theoriestunden an verschiedenen Standorten besuchen?",
    answer:
      "Ja, du kannst den Theorieunterricht flexibel an jedem unserer Standorte besuchen. Die Stunden werden übergreifend angerechnet.",
    category: "theory",
  },
  // Practical
  {
    question: "Wie viele Fahrstunden brauche ich?",
    answer:
      "Die Anzahl der Fahrstunden ist individuell. Neben den Pflichtfahrstunden (12 Stück für Klasse B: 5 Überlandfahrten, 4 Autobahnfahrten, 3 Nachtfahrten) kommen Übungsfahrstunden hinzu, deren Anzahl von deinem Lernfortschritt abhängt.",
    category: "practical",
  },
  {
    question: "Kann ich meinen Fahrlehrer wählen?",
    answer:
      "In der Regel wird dir ein Fahrlehrer an deinem Standort zugeteilt. Wenn du einen bestimmten Wunsch hast, versuchen wir diesen zu berücksichtigen.",
    category: "practical",
  },
  {
    question: "Was passiert, wenn ich die Prüfung nicht bestehe?",
    answer:
      "Kein Grund zur Sorge! Du kannst die Prüfung nach einer Wartezeit wiederholen. Wir bereiten dich mit zusätzlichen Übungsstunden optimal auf den nächsten Versuch vor.",
    category: "practical",
  },
];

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
