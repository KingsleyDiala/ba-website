import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { AnimatedSection } from "@/components/shared/animated-section";
import { CourseTabs } from "@/components/sections/course-tabs";

export default async function CoursesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("courses.hero");

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <AnimatedSection>
            <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              {t("title")}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
              {t("subtitle")}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Course Tabs Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CourseTabs />
        </div>
      </section>
    </>
  );
}
