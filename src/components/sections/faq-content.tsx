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
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FaqItem = {
  question: string;
  answer: string;
  category: string;
};

const faqItems: FaqItem[] = [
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

export function FaqContent() {
  const t = useTranslations("faq");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredFaqs =
    activeCategory === "all"
      ? faqItems
      : faqItems.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Category Filters */}
      <AnimatedSection className="flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={activeCategory === cat ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "rounded-full",
              activeCategory === cat && "pointer-events-none"
            )}
          >
            {cat === "all"
              ? t("all")
              : t(`categories.${cat as Exclude<typeof cat, "all">}`)}
          </Button>
        ))}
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

/** Subset of FAQs for embedding on the contact page */
export function FaqSubset() {
  const topFaqs = faqItems.slice(0, 5);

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
