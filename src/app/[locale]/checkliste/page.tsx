import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { ChecklistContent } from "@/components/sections/checklist-content";
import { AnimatedSection } from "@/components/shared/animated-section";
import { StructuredData } from "@/components/shared/structured-data";
import { fetchPublic } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import type { Course } from "@/types/api";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "checklist" });
  return buildMetadata({
    title: t("meta.title"),
    description: t("meta.description"),
    locale,
    path: "/checkliste",
  });
}

export default async function ChecklistePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("checklist");

  // Fetch active classes from API to filter checklist categories
  const courses = await fetchPublic<Course[]>("/courses", { tags: ["courses"] });
  const activeClassNames = courses
    ? courses.map((c) => c.name)
    : [];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: t("title"),
    description: t("subtitle"),
  };

  return (
    <>
      <StructuredData data={structuredData} />

      {/* Hero */}
      <section className="pt-6 sm:pt-8 lg:pt-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-linear-to-br from-foreground/90 to-primary/80 px-4 py-12 sm:py-16 lg:py-20">
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <AnimatedSection>
              <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-5xl">
                {t("title")}
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-base font-medium text-white/90 sm:mt-4 sm:text-lg">
                {t("subtitle")}
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Checklist */}
      <section className="py-8 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ChecklistContent activeClasses={activeClassNames} />
        </div>
      </section>
    </>
  );
}
