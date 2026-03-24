import { setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/sections/hero-section";
import { WhyUsSection } from "@/components/sections/why-us-section";
import { CoursesPreviewSection } from "@/components/sections/courses-preview-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { CtaSection } from "@/components/sections/cta-section";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <WhyUsSection />
      <CoursesPreviewSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
