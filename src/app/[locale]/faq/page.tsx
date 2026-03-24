import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { AnimatedSection } from "@/components/shared/animated-section";
import { FaqContent } from "@/components/sections/faq-content";
import { StructuredData } from "@/components/shared/structured-data";

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Wie lange dauert die Fahrausbildung?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Dauer der Fahrausbildung hängt von der gewählten Führerscheinklasse und deinem individuellen Lernfortschritt ab. In der Regel dauert die Ausbildung für Klasse B zwischen 3 und 6 Monaten.",
      },
    },
    {
      "@type": "Question",
      name: "Was kostet der Führerschein Klasse B?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Grundgebühr für den Führerschein Klasse B beträgt ab 2.200 Euro. Die Gesamtkosten hängen von der Anzahl der benötigten Fahrstunden ab.",
      },
    },
    {
      "@type": "Question",
      name: "Gibt es Ratenzahlung?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ja, wir bieten flexible Ratenzahlungsmöglichkeiten an. Sprich uns einfach bei der Anmeldung darauf an.",
      },
    },
    {
      "@type": "Question",
      name: "Wie melde ich mich zur Fahrausbildung an?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Du kannst dich ganz einfach über unser Online-Formular anmelden oder persönlich an einem unserer Standorte vorbeikommen.",
      },
    },
    {
      "@type": "Question",
      name: "Wie viele Fahrstunden brauche ich?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Die Anzahl der Fahrstunden ist individuell. Neben den 12 Pflichtfahrstunden für Klasse B kommen Übungsfahrstunden hinzu, deren Anzahl von deinem Lernfortschritt abhängt.",
      },
    },
  ],
};

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("faq");

  return (
    <>
      <StructuredData data={faqStructuredData} />
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <AnimatedSection className="text-center">
            <h1 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
              {t("title")}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
              {t("subtitle")}
            </p>
          </AnimatedSection>

          {/* FAQ Content (client component) */}
          <div className="mt-12">
            <FaqContent />
          </div>
        </div>
      </section>
    </>
  );
}
