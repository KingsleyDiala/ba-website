import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { AnimatedSection } from "@/components/shared/animated-section";
import { ContactForm } from "@/components/forms/contact-form";
import { FaqSubset } from "@/components/sections/faq-content";
import { PiPhone, PiEnvelope, PiMapPin, PiClock } from "react-icons/pi";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("contact");

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center">
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            {t("title")}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            {t("subtitle")}
          </p>
        </AnimatedSection>

        {/* Two-column layout */}
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          {/* Left: Contact Form */}
          <AnimatedSection delay={0.1}>
            <div className="rounded-xl border border-border p-6 transition-shadow duration-300 hover:shadow-lg sm:p-8">
              <ContactForm />
            </div>
          </AnimatedSection>

          {/* Right: Contact Info */}
          <AnimatedSection delay={0.2} direction="right">
            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-semibold text-foreground">
                  {t("info.title")}
                </h2>
                <div className="mt-4 space-y-4">
                  <div className="flex items-start gap-3 rounded-xl border border-border p-4 transition-shadow duration-300 hover:shadow-lg">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                      <PiPhone className="size-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Telefon
                      </p>
                      <a
                        href="tel:+491234567890"
                        className="text-sm text-muted-foreground hover:text-primary"
                      >
                        +49 123 456 7890
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl border border-border p-4 transition-shadow duration-300 hover:shadow-lg">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                      <PiEnvelope className="size-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        E-Mail
                      </p>
                      <a
                        href="mailto:info@ba-fahrschule.de"
                        className="text-sm text-muted-foreground hover:text-primary"
                      >
                        info@ba-fahrschule.de
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl border border-border p-4 transition-shadow duration-300 hover:shadow-lg">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                      <PiMapPin className="size-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Adresse
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Bahnhofstraße 12, 99084 Erfurt
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl border border-border p-4 transition-shadow duration-300 hover:shadow-lg">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                      <PiClock className="size-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {t("info.hours")}
                      </p>
                      <p className="whitespace-pre-line text-sm text-muted-foreground">
                        {t("info.hoursValue")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* FAQ Section */}
        <AnimatedSection className="mt-20" delay={0.3}>
          <h2 className="mb-6 text-2xl font-bold text-foreground">
            {t("faqTitle")}
          </h2>
          <FaqSubset />
        </AnimatedSection>
      </div>
    </section>
  );
}
