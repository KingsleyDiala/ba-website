import { setRequestLocale, getTranslations } from "next-intl/server";
import { TheoriePlanContent } from "@/components/sections/theorieplan-content";
import { CtaSection } from "@/components/sections/cta-section";
import { fetchPublic } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import type { TheoryCourseInfo } from "@/types/api";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "theorySchedule" });
  return buildMetadata({
    title: t("meta.title"),
    description: t("meta.description"),
    locale,
    path: "/theorieplan",
  });
}

export default async function TheoriePlanPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const courses = await fetchPublic<TheoryCourseInfo[]>("/theory-courses", {
    tags: ["theory-courses"],
  });

  return (
    <>
      <TheoriePlanContent courses={courses ?? []} />
      <CtaSection />
    </>
  );
}
