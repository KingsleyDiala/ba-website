import DOMPurify from "isomorphic-dompurify";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { AnimatedSection } from "@/components/shared/animated-section";
import { fetchPublic } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import type { LegalPage } from "@/types/api";
import {
  PiBuilding,
  PiUser,
  PiMapPin,
  PiPhone,
  PiEnvelope,
  PiScales,
  PiIdentificationCard,
  PiShieldCheck,
} from "react-icons/pi";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "impressum" });
  return buildMetadata({
    title: t("meta.title"),
    description: t("meta.description"),
    locale,
    path: "/impressum",
  });
}

export default async function ImpressumPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("impressum");

  const apiLegal = await fetchPublic<LegalPage>(`/legal/impressum/${locale}`, {
    tags: ["legal", "impressum"],
  });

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

  // Fallback: structured layout with icons
  const sections = [
    {
      icon: PiUser,
      label: t("represented"),
      value: t("representedValue"),
    },
    {
      icon: PiMapPin,
      label: t("addressLabel"),
      value: t("addressValue"),
    },
    {
      icon: PiPhone,
      label: t("contactLabel"),
      value: `${t("phone")}\n${t("fax")}\n${t("email")}`,
    },
    {
      icon: PiIdentificationCard,
      label: t("registerLabel"),
      value: t("registerValue"),
    },
    {
      icon: PiScales,
      label: t("vatLabel"),
      value: t("vatValue"),
    },
    {
      icon: PiShieldCheck,
      label: t("responsibleLabel"),
      value: t("responsibleValue"),
    },
    {
      icon: PiMapPin,
      label: t("trainingLabel"),
      value: t("trainingValue"),
    },
    {
      icon: PiBuilding,
      label: t("certifierLabel"),
      value: t("certifierValue"),
    },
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
              {t("companyName")}
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Company header card */}
          <AnimatedSection>
            <div className="flex items-center gap-4 rounded-xl border border-primary/10 bg-primary/5 p-5 sm:p-6">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <PiBuilding className="size-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-foreground">
                  {t("companyName")}
                </h2>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {t("legalBasis")}
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* Info sections */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <AnimatedSection
                  key={section.label}
                  delay={0.1 + index * 0.05}
                >
                  <div className="flex h-full flex-col rounded-xl border border-border bg-card p-6">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="mt-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                      {section.label}
                    </h3>
                    <p className="mt-2 whitespace-pre-line text-sm leading-7 text-foreground">
                      {section.value}
                    </p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          {/* Legal notices */}
          <div className="mt-8 space-y-4">
            <AnimatedSection delay={0.4}>
              <div className="rounded-xl border border-border bg-muted/30 p-6 sm:p-7">
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  {t("liabilityLabel")}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {t("liabilityValue")}
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.45}>
              <div className="rounded-xl border border-border bg-muted/30 p-6 sm:p-7">
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  {t("disputeLabel")}
                </h3>
                <p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted-foreground">
                  {t("disputeValue")}
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
