import { setRequestLocale, getTranslations } from "next-intl/server";
import { StructuredData } from "@/components/shared/structured-data";
import { fetchPublic } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import type { SuccessStory } from "@/types/api";
import { ErfolgeContent } from "./erfolge-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "successStories" });
  return buildMetadata({
    title: t("pageTitle"),
    description: t("pageDescription"),
    locale,
    path: "/erfolge",
  });
}

export default async function ErfolgePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const stories = await fetchPublic<SuccessStory[]>("/success-stories", {
    tags: ["success-stories"],
  });

  const activeStories = (stories ?? []).filter((s) => s.is_active);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Erfolgsgeschichten | BA Fahrschule",
    description:
      "Erfolgsgeschichten unserer Fahrschueler bei BA Fahrschule.",
    url: `https://ba-fahrschule.de/${locale}/erfolge`,
  };

  return (
    <>
      <StructuredData data={structuredData} />
      <ErfolgeContent stories={activeStories} />
    </>
  );
}
