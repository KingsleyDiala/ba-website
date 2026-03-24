import { setRequestLocale } from "next-intl/server";
import { CourseTabs } from "@/components/sections/course-tabs";

export default async function CoursesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <CourseTabs />;
}
