import { setRequestLocale, getTranslations } from "next-intl/server";
import { CourseTabs } from "@/components/sections/course-tabs";
import { mergeApiCourses, FALLBACK_COURSES } from "@/lib/course-mapper";
import { fetchPublic } from "@/lib/api";
import { buildMetadata, buildOgImageUrl } from "@/lib/seo";
import { StructuredData, BreadcrumbStructuredData } from "@/components/shared/structured-data";
import type { ContentBlock, Course } from "@/types/api";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "courses" });
  return buildMetadata({
    title: t("meta.title"),
    description: t("meta.description"),
    locale,
    path: "/fuehrerscheine",
    ogImage: buildOgImageUrl({ title: t("meta.title"), subtitle: t("meta.description"), type: "course" }),
  });
}

export default async function CoursesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { locale } = await params;
  const { category } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "courses" });

  // Fetch courses and content blocks in parallel
  const [apiCourses, contentBlocks] = await Promise.all([
    fetchPublic<Course[]>("/courses", { tags: ["courses"] }),
    fetchPublic<ContentBlock[]>(`/content/courses/${locale}`, {
      tags: ["content"],
    }),
  ]);

  // Merge API pricing data with fallback training hours
  const courses = apiCourses ? mergeApiCourses(apiCourses) : undefined;
  const displayCourses = courses || FALLBACK_COURSES;

  // Extract hero background image from content blocks
  const heroBlock = contentBlocks?.find((b) => b.section === "hero");
  const heroImageUrl = heroBlock?.image?.url;

  const coursesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Führerscheinklassen",
    itemListElement: displayCourses.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Course",
        name: course.name,
        description: course.description,
        provider: {
          "@type": "DrivingSchool",
          name: "BA Fahrschule",
          url: "https://ba-fahrschule.de",
        },
      },
    })),
  };

  return (
    <>
      <StructuredData data={coursesSchema} />
      <BreadcrumbStructuredData
        items={[
          { name: "Home", href: "/" },
          { name: t("hero.title") },
        ]}
      />
      <CourseTabs courses={courses} heroImageUrl={heroImageUrl} initialCategory={category} />
    </>
  );
}
