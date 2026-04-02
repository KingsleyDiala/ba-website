import { setRequestLocale, getTranslations } from "next-intl/server";
import { RegistrationWizard } from "@/components/forms/registration-wizard";
import { fetchPublic } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { mergeApiCourses } from "@/lib/course-mapper";
import type { Branch, Course } from "@/types/api";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "registration" });
  return buildMetadata({
    title: t("meta.title"),
    description: t("meta.description"),
    locale,
    path: "/anmeldung",
  });
}

export default async function RegistrationPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ class?: string }>;
}) {
  const { locale } = await params;
  const { class: initialClass } = await searchParams;
  setRequestLocale(locale);

  // Fetch branches and courses in parallel
  const [apiBranches, apiCourses] = await Promise.all([
    fetchPublic<Branch[]>("/branches", { tags: ["branches"] }),
    fetchPublic<Course[]>("/courses", { tags: ["courses"] }),
  ]);

  const branchOptions = apiBranches
    ? apiBranches.map((b) => ({
        value: b.id,
        label: b.name,
      }))
    : undefined;

  const courses = apiCourses ? mergeApiCourses(apiCourses) : undefined;

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RegistrationWizard branches={branchOptions} courses={courses} initialClass={initialClass} />
      </div>
    </section>
  );
}
