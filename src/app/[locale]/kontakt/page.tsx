import { setRequestLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { AnimatedSection } from "@/components/shared/animated-section";
import { ContactForm } from "@/components/forms/contact-form";
import { ContactSidebarMap } from "@/components/sections/contact-sidebar-map";
import { type FaqItem, FALLBACK_FAQ_ITEMS } from "@/lib/faq-data";
import {
  PiPhone,
  PiEnvelope,
  PiMapPin,
  PiClock,
  PiUserPlus,
  PiCurrencyDollar,
  PiChatCircle,
} from "react-icons/pi";
import { fetchPublic } from "@/lib/api";
import { buildMetadata, buildOgImageUrl } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import type { Branch, FAQ, WebsiteSettings, ContentBlock } from "@/types/api";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return buildMetadata({
    title: t("meta.title"),
    description: t("meta.description"),
    locale,
    path: "/kontakt",
    ogImage: buildOgImageUrl({ title: t("meta.title"), subtitle: t("meta.description") }),
  });
}

/* ------------------------------------------------------------------ */
/* Social icon SVGs                                                    */
/* ------------------------------------------------------------------ */

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  facebook: (
    <svg
      className="size-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
        clipRule="evenodd"
      />
    </svg>
  ),
  instagram: (
    <svg
      className="size-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
        clipRule="evenodd"
      />
    </svg>
  ),
  twitter: (
    <svg
      className="size-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  linkedin: (
    <svg
      className="size-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  youtube: (
    <svg
      className="size-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  tiktok: (
    <svg
      className="size-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  ),
};

/* ------------------------------------------------------------------ */
/* Fallback data                                                       */
/* ------------------------------------------------------------------ */

type BranchOption = { value: string; label: string };

const FALLBACK_BRANCH_OPTIONS: BranchOption[] = [
  { value: "erfurt", label: "Erfurt" },
  { value: "artern", label: "Artern" },
  { value: "soemmerda", label: "Soemmerda" },
  { value: "bad-frankenhausen", label: "Bad Frankenhausen" },
];

const FALLBACK_CONTACT = {
  phone: "+49 123 456 7890",
  email: "info@ba-fahrschule.de",
  address: "Bahnhofstra\u00dfe 12, 99084 Erfurt",
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function mapBranchOption(api: Branch): BranchOption {
  return {
    value: api.id,
    label: api.name,
  };
}

function mapFaq(api: FAQ): FaqItem {
  return {
    question: api.question,
    answer: api.answer,
    category: api.category,
  };
}

/** Build social links array from settings, filtering out empty URLs */
function buildSocialLinks(settings: WebsiteSettings | null) {
  if (!settings) return [];

  const mapping: Array<{ key: keyof WebsiteSettings; name: string; iconKey: string }> = [
    { key: "facebook_url", name: "Facebook", iconKey: "facebook" },
    { key: "instagram_url", name: "Instagram", iconKey: "instagram" },
    { key: "twitter_url", name: "X (Twitter)", iconKey: "twitter" },
    { key: "linkedin_url", name: "LinkedIn", iconKey: "linkedin" },
    { key: "youtube_url", name: "YouTube", iconKey: "youtube" },
    { key: "tiktok_url", name: "TikTok", iconKey: "tiktok" },
  ];

  return mapping
    .filter((m) => {
      const val = settings[m.key];
      return typeof val === "string" && val.trim().length > 0;
    })
    .map((m) => ({
      name: m.name,
      href: settings[m.key] as string,
      icon: SOCIAL_ICONS[m.iconKey],
    }));
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("contact");

  // Fetch branches, FAQs, settings, and content blocks in parallel
  const [apiBranches, apiFaqs, settings, contentBlocks] = await Promise.all([
    fetchPublic<Branch[]>("/branches", { tags: ["branches"] }),
    fetchPublic<FAQ[]>(`/faqs/${locale}`, { tags: ["faqs"] }),
    fetchPublic<WebsiteSettings>("/settings", { tags: ["settings"] }),
    fetchPublic<ContentBlock[]>(`/content/contact/${locale}`, { tags: ["content"] }),
  ]);

  const branchOptions: BranchOption[] =
    Array.isArray(apiBranches) && apiBranches.length > 0
      ? apiBranches.map(mapBranchOption)
      : FALLBACK_BRANCH_OPTIONS;

  const faqs: FaqItem[] =
    Array.isArray(apiFaqs) && apiFaqs.length > 0
      ? apiFaqs.filter((f) => f.is_active).map(mapFaq)
      : FALLBACK_FAQ_ITEMS;

  // Use main branch for contact info, fall back to first
  const primaryBranch = apiBranches?.find((b) => b.is_main) || apiBranches?.[0];
  const contactInfo = primaryBranch
    ? {
        phone: primaryBranch.phone || FALLBACK_CONTACT.phone,
        email: primaryBranch.email || FALLBACK_CONTACT.email,
        address: `${primaryBranch.address.replace(/,\s*$/, "")}, ${primaryBranch.postcode} ${primaryBranch.city}`,
      }
    : FALLBACK_CONTACT;

  // Fix 1: Department-specific contact details (only show if configured)
  const registrationPhone = settings?.registration_phone || null;
  const registrationEmail = settings?.registration_email || null;
  const billingPhone = settings?.billing_phone || null;
  const billingEmail = settings?.billing_email || null;
  const generalPhone = settings?.general_phone || null;
  const generalEmail = settings?.general_email || null;

  const hasRegistration = registrationPhone || registrationEmail;
  const hasBilling = billingPhone || billingEmail;
  const hasGeneral = generalPhone || generalEmail;

  // Office hours from primary branch (hidden if not configured)
  const officeHoursWeekday = primaryBranch?.opening_hours_weekday || null;
  const officeHoursSaturday = primaryBranch?.opening_hours_saturday || null;
  const officeHoursSunday = primaryBranch?.opening_hours_sunday || null;
  const hasOfficeHours = officeHoursWeekday || officeHoursSaturday || officeHoursSunday;

  // Fix 3: Social links from CMS
  const socialLinks = buildSocialLinks(settings);

  // Fix 4: Hero text and image from content blocks
  const heroBlock = contentBlocks?.find((b) => b.section === "hero");
  const heroTitle = heroBlock?.content?.title || t("hero.title");
  const heroSubtitle = heroBlock?.content?.subtitle || t("hero.subtitle");
  const heroImageUrl = heroBlock?.image?.url;

  // Top 4 FAQs for the card grid
  const topFaqs = faqs.slice(0, 4);

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="relative mb-12 overflow-hidden rounded-xl">
            {heroImageUrl && (
              <Image src={heroImageUrl} alt="BA Fahrschule Kontakt Hintergrundbild" fill sizes="100vw" className="object-cover" priority />
            )}
            {heroImageUrl && (
              <div className="absolute inset-0 bg-linear-to-br from-primary/75 to-primary/85" />
            )}
            <div className={cn(
              "relative z-10 flex min-h-70 flex-col items-center justify-center gap-6 p-6 text-center sm:min-h-87.5 sm:p-8 md:min-h-100",
              !heroImageUrl && "bg-linear-to-br from-primary/60 to-primary/90"
            )}>
              <h1 className="text-3xl font-black text-white sm:text-4xl md:text-5xl lg:text-6xl">
                {heroTitle}
              </h1>
              <p className="max-w-2xl text-base text-white/90 sm:text-lg md:text-xl">
                {heroSubtitle}
              </p>
              <a href="#faq" className="rounded-lg bg-white px-6 py-3 font-bold text-primary transition-colors hover:bg-white/90">
                {t("hero.faqButton")}
              </a>
            </div>
          </div>
        </AnimatedSection>
        {/* 3-column layout: form 2/3, sidebar 1/3 */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12">
          {/* Left: Contact Form */}
          <div className="lg:col-span-2">
            <AnimatedSection delay={0.1}>
              <h2 className="text-2xl font-bold text-foreground">
                {t("form.title")}
              </h2>
              <p className="mt-2 mb-8 text-muted-foreground">
                {t("form.subtitle")}
              </p>
              <ContactForm branches={branchOptions} />
            </AnimatedSection>
          </div>

          {/* Right: Sidebar */}
          <div>
            <AnimatedSection delay={0.2} direction="right">
              {/* Contact info card */}
              <div className="rounded-xl border border-primary/10 bg-primary/5 p-6 sm:p-8">
                <h3 className="text-lg font-semibold text-foreground">
                  {t("sidebar.title")}
                </h3>

                {/* Departments — only shown if configured in CMS */}
                {hasRegistration && (
                <div className="mt-6 space-y-1">
                  <div className="flex items-center gap-2">
                    <PiUserPlus className="size-6 text-primary" />
                    <span className="text-base font-medium text-foreground">
                      {t("sidebar.registration")}
                    </span>
                  </div>
                  <div className="ml-7 min-w-0 space-y-0.5">
                    {registrationPhone && (
                    <a
                      href={`tel:${registrationPhone.replace(/\s/g, "")}`}
                      className="flex items-center gap-1.5 text-base text-muted-foreground hover:text-primary min-w-0"
                    >
                      <PiPhone className="size-3.5 shrink-0" />
                      {registrationPhone}
                    </a>
                    )}
                    {registrationEmail && (
                    <a
                      href={`mailto:${registrationEmail}`}
                      className="flex items-center gap-1.5 text-base text-muted-foreground hover:text-primary min-w-0"
                    >
                      <PiEnvelope className="size-3.5 shrink-0" />
                      {registrationEmail}
                    </a>
                    )}
                  </div>
                </div>
                )}

                {hasBilling && (
                <div className="mt-5 space-y-1">
                  <div className="flex items-center gap-2">
                    <PiCurrencyDollar className="size-6 text-primary" />
                    <span className="text-base font-medium text-foreground">
                      {t("sidebar.billing")}
                    </span>
                  </div>
                  <div className="ml-7 min-w-0 space-y-0.5">
                    {billingPhone && (
                    <a
                      href={`tel:${billingPhone.replace(/\s/g, "")}`}
                      className="flex items-center gap-1.5 text-base text-muted-foreground hover:text-primary min-w-0"
                    >
                      <PiPhone className="size-3.5 shrink-0" />
                      {billingPhone}
                    </a>
                    )}
                    {billingEmail && (
                    <a
                      href={`mailto:${billingEmail}`}
                      className="flex items-center gap-1.5 text-base text-muted-foreground hover:text-primary min-w-0"
                    >
                      <PiEnvelope className="size-3.5 shrink-0" />
                      {billingEmail}
                    </a>
                    )}
                  </div>
                </div>
                )}

                {hasGeneral && (
                <div className="mt-5 space-y-1">
                  <div className="flex items-center gap-2">
                    <PiChatCircle className="size-6 text-primary" />
                    <span className="text-base font-medium text-foreground">
                      {t("sidebar.general")}
                    </span>
                  </div>
                  <div className="ml-7 min-w-0 space-y-0.5">
                    {generalPhone && (
                    <a
                      href={`tel:${generalPhone.replace(/\s/g, "")}`}
                      className="flex items-center gap-1.5 text-base text-muted-foreground hover:text-primary min-w-0"
                    >
                      <PiPhone className="size-3.5 shrink-0" />
                      {generalPhone}
                    </a>
                    )}
                    {generalEmail && (
                    <a
                      href={`mailto:${generalEmail}`}
                      className="flex items-center gap-1.5 text-base text-muted-foreground hover:text-primary min-w-0"
                    >
                      <PiEnvelope className="size-3.5 shrink-0" />
                      {generalEmail}
                    </a>
                    )}
                  </div>
                </div>
                )}

                {/* Address */}
                <div className="mt-5 flex items-start gap-2">
                  <PiMapPin className="mt-0.5 size-6 shrink-0 text-primary" />
                  <span className="text-base text-muted-foreground">
                    {contactInfo.address}
                  </span>
                </div>

                {/* Divider */}
                <hr className="my-6 border-primary/10" />

                {/* Office Hours — only shown if configured */}
                {hasOfficeHours && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <PiClock className="size-6 text-primary" />
                    <span className="text-base font-medium text-foreground">
                      {t("sidebar.hours")}
                    </span>
                  </div>
                  <div className="space-y-1.5 text-sm">
                    {officeHoursWeekday && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {t("sidebar.monFri")}
                      </span>
                      <span className="text-foreground">{officeHoursWeekday}</span>
                    </div>
                    )}
                    {officeHoursSaturday && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {t("sidebar.saturday")}
                      </span>
                      <span className="text-foreground">{officeHoursSaturday}</span>
                    </div>
                    )}
                    {officeHoursSunday && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {t("sidebar.sunday")}
                      </span>
                      <span className="text-foreground">
                        {officeHoursSunday}
                      </span>
                    </div>
                    )}
                  </div>
                </div>
                )}

                {/* Divider + Social Links (only if any links exist) */}
                {socialLinks.length > 0 && (
                  <>
                    <hr className="my-6 border-primary/10" />
                    <div className="space-y-3">
                      <span className="text-base font-medium text-foreground">
                        {t("sidebar.followUs")}
                      </span>
                      <div className="flex flex-wrap gap-3">
                        {socialLinks.map((social) => (
                          <a
                            key={social.name}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex size-12 items-center justify-center rounded-full bg-primary text-white transition-opacity hover:opacity-80"
                            aria-label={social.name}
                          >
                            {social.icon}
                          </a>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Map */}
              <ContactSidebarMap
                name={primaryBranch?.name || "BA Fahrschule"}
                address={contactInfo.address}
                latitude={primaryBranch?.latitude}
                longitude={primaryBranch?.longitude}
              />
            </AnimatedSection>
          </div>
        </div>

        {/* FAQ Section */}
        <div id="faq" className="mt-20 border-t pt-12">
        <AnimatedSection delay={0.3}>
          <h2 className="mb-8 text-center text-2xl font-bold text-foreground sm:mb-12 sm:text-3xl">
            {t("faq.title")}
          </h2>
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 md:gap-8">
            {topFaqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-xl border bg-card p-6 shadow-sm"
              >
                <h3 className="font-semibold text-foreground">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="text-sm font-medium text-primary hover:underline"
            >
              {t("faq.viewAll")} &rarr;
            </Link>
          </div>
        </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
