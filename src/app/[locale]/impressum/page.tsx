import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { AnimatedSection } from "@/components/shared/animated-section";

export default async function ImpressumPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("impressum");

  const sections = [
    { label: t("represented"), value: t("representedValue") },
    { label: t("addressLabel"), value: t("addressValue") },
    { label: t("contactLabel"), value: `${t("phone")}\n${t("email")}` },
    { label: t("registerLabel"), value: t("registerValue") },
    { label: t("vatLabel"), value: t("vatValue") },
    { label: t("responsibleLabel"), value: t("responsibleValue") },
    { label: t("disputeLabel"), value: t("disputeValue") },
  ];

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
            {t("title")}
          </h1>
        </AnimatedSection>

        <div className="mt-12 space-y-8">
          <AnimatedSection delay={0.1}>
            <h2 className="text-xl font-semibold text-foreground">
              {t("companyName")}
            </h2>
          </AnimatedSection>

          {sections.map((section, index) => (
            <AnimatedSection key={section.label} delay={0.1 + index * 0.05}>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  {section.label}
                </h3>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                  {section.value}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
