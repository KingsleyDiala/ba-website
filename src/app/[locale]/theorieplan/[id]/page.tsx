import { setRequestLocale, getTranslations } from "next-intl/server";
import { CourseDetailContent } from "@/components/sections/course-detail-content";
import { CtaSection } from "@/components/sections/cta-section";
import { fetchPublic } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import type { TheoryCourseSchedule } from "@/types/api";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const t = await getTranslations({ locale, namespace: "theorySchedule" });

  const schedule = await fetchPublic<TheoryCourseSchedule>(
    `/theory-courses/${id}/schedule`,
    { tags: ["theory-courses"] }
  );

  const title = schedule
    ? `${schedule.course.class_category} – ${schedule.course.branch_name}`
    : t("meta.title");

  return buildMetadata({
    title,
    description: t("meta.description"),
    locale,
    path: `/theorieplan/${id}`,
  });
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const schedule = await fetchPublic<TheoryCourseSchedule>(
    `/theory-courses/${id}/schedule`,
    { tags: ["theory-courses"] }
  );

  if (!schedule) {
    notFound();
  }

  return (
    <>
      <CourseDetailContent schedule={schedule} courseId={id} />
      <CtaSection />
    </>
  );
}
