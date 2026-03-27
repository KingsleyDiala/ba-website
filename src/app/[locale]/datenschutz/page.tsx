import DOMPurify from "isomorphic-dompurify";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { AnimatedSection } from "@/components/shared/animated-section";
import { fetchPublic } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import type { LegalPage } from "@/types/api";
import {
  PiShieldCheck,
  PiUser,
  PiDatabase,
  PiChatText,
  PiCookie,
  PiLockKey,
} from "react-icons/pi";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "datenschutz" });
  return buildMetadata({
    title: t("meta.title"),
    description: t("meta.description"),
    locale,
    path: "/datenschutz",
  });
}

const SECTION_ICONS = [PiUser, PiDatabase, PiChatText, PiCookie, PiShieldCheck, PiLockKey];

export default async function DatenschutzPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("datenschutz");

  const apiLegal = await fetchPublic<LegalPage>(
    `/legal/datenschutz/${locale}`,
    { tags: ["legal", "datenschutz"] }
  );

  const pageTitle = apiLegal?.title || t("title");

  // If API returned HTML content, render it
  if (apiLegal && apiLegal.content) {
    return (
      <>
        <section className="relative overflow-hidden bg-linear-to-br from-foreground/90 to-primary/80 py-16 sm:py-24">
          <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <AnimatedSection>
              <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                {pageTitle}
              </h1>
            </AnimatedSection>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <AnimatedSection delay={0.1}>
              <div
                className="cms-content"
                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(apiLegal.content) }}
              />
            </AnimatedSection>
          </div>
        </section>
      </>
    );
  }

  // Fallback: structured layout
  const sections = [
    { title: t("section1Title"), content: t("section1Content") },
    { title: t("section2Title"), content: t("section2Content") },
    { title: t("section3Title"), content: t("section3Content") },
    { title: t("section4Title"), content: t("section4Content") },
    { title: t("section5Title"), content: t("section5Content") },
    { title: t("section6Title"), content: t("section6Content") },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-br from-foreground/90 to-primary/80 py-16 sm:py-24">
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <AnimatedSection>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
              {t("title")}
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-base text-white/70">
              BA Fahrschule GmbH
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Intro card */}
          <AnimatedSection>
            <div className="flex items-start gap-4 rounded-xl border border-primary/10 bg-primary/5 p-5 sm:p-6">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <PiShieldCheck className="size-5" />
              </div>
              <p className="text-sm leading-relaxed text-foreground">
                {t("intro")}
              </p>
            </div>
          </AnimatedSection>

          {/* Sections */}
          <div className="mt-10 space-y-6 sm:space-y-8">
            {sections.map((section, index) => {
              const Icon = SECTION_ICONS[index] || PiShieldCheck;
              return (
                <AnimatedSection
                  key={section.title}
                  delay={0.1 + index * 0.05}
                >
                  <div className="rounded-xl border border-border bg-card p-6 sm:p-7">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                        <Icon className="size-5" />
                      </div>
                      <h2 className="text-base font-bold text-foreground">
                        {section.title}
                      </h2>
                    </div>
                    <div className="mt-5 space-y-3">
                      {section.content.split("\n\n").map((paragraph, i) => (
                        <p
                          key={i}
                          className="whitespace-pre-line text-sm leading-7 text-muted-foreground"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
