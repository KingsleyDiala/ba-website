import { setRequestLocale, getTranslations } from "next-intl/server";
import { buildMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/shared/structured-data";
import { HeroCarousel } from "@/components/sections/hero-carousel";
import { WhyUsSection } from "@/components/sections/why-us-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { BenefitsSection } from "@/components/sections/benefits-section";
import { TheorySchedulePreview } from "@/components/sections/theory-schedule-preview";
import { CoursesPreviewSection } from "@/components/sections/courses-preview-section";
import {
  TestimonialsSection,
  type TestimonialItem,
  FALLBACK_TESTIMONIALS,
} from "@/components/sections/testimonials-section";
import { SuccessStoriesSection } from "@/components/sections/success-stories-section";
import { CtaSection } from "@/components/sections/cta-section";
import { fetchPublic } from "@/lib/api";
import type { ContentBlock, Testimonial, SuccessStory, TheoryCourseInfo, CarouselSlide } from "@/types/api";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  return buildMetadata({
    title: t("meta.title"),
    description: t("meta.description"),
    locale,
    path: "",
  });
}

/** Map API testimonial to the component's expected shape */
function mapTestimonial(api: Testimonial): TestimonialItem {
  return {
    name: api.name,
    course: api.course_name || "",
    rating: api.rating,
    text: api.content,
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  // Fetch all homepage data in parallel
  const [apiTestimonials, apiSuccessStories, apiTheorySchedules, contentBlocks, apiCarouselSlides] = await Promise.all([
    fetchPublic<Testimonial[]>(`/testimonials/${locale}`, {
      tags: ["testimonials"],
    }),
    fetchPublic<SuccessStory[]>("/success-stories", {
      tags: ["success-stories"],
    }),
    fetchPublic<TheoryCourseInfo[]>("/theory-courses", {
      tags: ["theory-courses"],
    }),
    fetchPublic<ContentBlock[]>(`/content/homepage/${locale}`, {
      tags: ["content"],
    }),
    fetchPublic<CarouselSlide[]>(`/carousel-slides/${locale}`, {
      revalidate: 0,
      tags: ["carousel-slides"],
    }),
  ]);

  const testimonials: TestimonialItem[] =
    apiTestimonials && apiTestimonials.length > 0
      ? apiTestimonials.map(mapTestimonial)
      : FALLBACK_TESTIMONIALS;

  const successStories = (apiSuccessStories ?? []).filter((s) => s.is_active);
  const theoryCourses = apiTheorySchedules ?? [];
  const carouselSlides = apiCarouselSlides ?? [];

  // Extract images from content blocks (fallback for hero if no carousel slides)
  const heroBlock = contentBlocks?.find((b) => b.section === "hero");
  const heroImageUrl = heroBlock?.image?.url;

  const benefitsBlock = contentBlocks?.find((b) => b.section === "benefits");
  const benefitsTitle = (benefitsBlock?.content as Record<string, string>)?.title;
  const benefitsSubtitle = (benefitsBlock?.content as Record<string, string>)?.subtitle;

  const ratingSchema = testimonials.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "DrivingSchool",
    name: "BA Fahrschule",
    url: "https://ba-fahrschule.de",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1),
      bestRating: "5",
      worstRating: "1",
      ratingCount: String(testimonials.length),
    },
  } : null;

  return (
    <>
      {ratingSchema && <StructuredData data={ratingSchema} />}
      <HeroCarousel slides={carouselSlides} fallbackImage={heroImageUrl} />
      <WhyUsSection />
      <BenefitsSection
        title={benefitsTitle}
        subtitle={benefitsSubtitle}
      />
      <HowItWorksSection />
      {theoryCourses.length > 0 && (
        <TheorySchedulePreview courses={theoryCourses} />
      )}
      <CoursesPreviewSection />
      <TestimonialsSection testimonials={testimonials} />
      {successStories.length > 0 && (
        <SuccessStoriesSection stories={successStories} />
      )}
      <CtaSection />
    </>
  );
}
