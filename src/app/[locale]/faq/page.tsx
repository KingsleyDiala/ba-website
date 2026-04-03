import { setRequestLocale, getTranslations } from "next-intl/server";
import { type FaqItem, FALLBACK_FAQ_ITEMS } from "@/lib/faq-data";
import { FaqHeroWithContent } from "@/components/sections/faq-hero-with-content";
import { StructuredData, BreadcrumbStructuredData } from "@/components/shared/structured-data";
import { fetchPublic } from "@/lib/api";
import { buildMetadata, buildOgImageUrl } from "@/lib/seo";
import type { FAQ, ContentBlock, WebsiteSettings } from "@/types/api";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "faq" });
  return buildMetadata({
    title: t("meta.title"),
    description: t("meta.description"),
    locale,
    path: "/faq",
    ogImage: buildOgImageUrl({ title: t("meta.title"), subtitle: t("meta.description"), type: "faq" }),
  });
}

/** Map API FAQ to the component's expected shape */
function mapFaq(api: FAQ): FaqItem {
  return {
    question: api.question,
    answer: api.answer,
    category: api.category,
  };
}

/** Build structured data from FAQ items for SEO */
function buildFaqStructuredData(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "faq" });

  // Fetch FAQs, content blocks, and settings in parallel
  const [apiFaqs, contentBlocks, settings] = await Promise.all([
    fetchPublic<FAQ[]>(`/faqs/${locale}`, { tags: ["faqs"] }),
    fetchPublic<ContentBlock[]>(`/content/faq/${locale}`, { tags: ["content"] }),
    fetchPublic<WebsiteSettings>("/settings", { tags: ["settings"] }),
  ]);
  const faqs: FaqItem[] = Array.isArray(apiFaqs) && apiFaqs.length > 0
    ? apiFaqs.filter((f) => f.is_active).map(mapFaq)
    : FALLBACK_FAQ_ITEMS;

  const faqStructuredData = buildFaqStructuredData(Array.isArray(faqs) ? faqs : []);

  // Hero text + image from content blocks
  const heroBlock = contentBlocks?.find((b) => b.section === "hero");
  const heroImageUrl = heroBlock?.image?.url;
  const heroTitle = (heroBlock?.content as Record<string, string>)?.title;
  const heroSubtitle = (heroBlock?.content as Record<string, string>)?.subtitle;

  // Contact info from website settings
  const contactPhone = settings?.default_contact_phone || undefined;
  const contactEmail = settings?.default_contact_email || undefined;
  const whatsappNumber = settings?.whatsapp_enabled ? settings?.whatsapp_number || undefined : undefined;
  const whatsappMessage = settings?.whatsapp_message || undefined;
  const officeHours = settings?.office_hours_weekday || undefined;

  return (
    <>
      <StructuredData data={faqStructuredData} />
      <BreadcrumbStructuredData
        items={[
          { name: "Home", href: "/" },
          { name: t("meta.title") },
        ]}
      />
      <FaqHeroWithContent
        faqs={faqs}
        heroImageUrl={heroImageUrl}
        heroTitle={heroTitle}
        heroSubtitle={heroSubtitle}
        contactPhone={contactPhone}
        contactEmail={contactEmail}
        whatsappNumber={whatsappNumber}
        whatsappMessage={whatsappMessage}
        officeHours={officeHours}
      />
    </>
  );
}
