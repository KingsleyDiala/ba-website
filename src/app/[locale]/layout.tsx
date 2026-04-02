import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/components/layout/header";
import { TopBar } from "@/components/layout/top-bar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { CookieConsent } from "@/components/shared/cookie-consent";
import { Analytics } from "@/components/shared/analytics";
import { StructuredData } from "@/components/shared/structured-data";
import { fetchPublic } from "@/lib/api";
import { OG_LOCALE_MAP } from "@/lib/seo";
import type { WebsiteSettings, Branch } from "@/types/api";
import { routing } from "@/i18n/routing";
import { defaultLocale, rtlLocales, type Locale } from "@/types";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

/* ------------------------------------------------------------------ */
/* Fallback settings                                                   */
/* ------------------------------------------------------------------ */

const FALLBACK_WHATSAPP = {
  number: "+491234567890",
  message: "",
  enabled: true,
};

/**
 * Build structured data dynamically from fetched settings and branches.
 * Falls back to sensible defaults if API data is unavailable.
 */
function buildLocalBusinessData(
  settings: WebsiteSettings | null,
  branches: Branch[] | null
) {
  const mainBranch = branches?.find((b) => b.is_main) ?? branches?.[0];

  return {
    "@context": "https://schema.org",
    "@type": "DrivingSchool",
    name: "BA Fahrschule",
    description:
      "Professionelle Fahrschule mit erfahrenen Fahrlehrern und modernen Fahrzeugen.",
    url: "https://ba-fahrschule.de",
    telephone:
      settings?.default_contact_phone || mainBranch?.phone || "+491234567890",
    email:
      settings?.default_contact_email || mainBranch?.email || "info@ba-fahrschule.de",
    address: mainBranch
      ? {
          "@type": "PostalAddress" as const,
          streetAddress: mainBranch.address,
          addressLocality: mainBranch.city,
          postalCode: mainBranch.postcode,
          addressCountry: mainBranch.country || "DE",
        }
      : {
          "@type": "PostalAddress" as const,
          streetAddress: "Berliner Platz 7",
          addressLocality: "Erfurt",
          postalCode: "99091",
          addressCountry: "DE",
        },
    areaServed:
      branches && branches.length > 0
        ? branches.map((b) => ({ "@type": "City" as const, name: b.city }))
        : [
            { "@type": "City" as const, name: "Erfurt" },
            { "@type": "City" as const, name: "Artern" },
            { "@type": "City" as const, name: "Sömmerda" },
            { "@type": "City" as const, name: "Bad Frankenhausen" },
          ],
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const ogLocale =
    OG_LOCALE_MAP[locale as Locale] ?? OG_LOCALE_MAP[defaultLocale];

  // Fetch CMS settings for the configurable title suffix
  const settings = await fetchPublic<WebsiteSettings>("/settings", {
    revalidate: 3600,
    tags: ["settings"],
  });
  const suffix = settings?.meta_title_suffix || "| BA Fahrschule";

  return {
    metadataBase: new URL("https://ba-fahrschule.de"),
    title: {
      default: "BA Fahrschule – Deine Fahrschule in Thüringen",
      template: `%s ${suffix}`,
    },
    description:
      "Professionelle Fahrschule mit erfahrenen Fahrlehrern und modernen Fahrzeugen. Standorte in Erfurt, Artern, Sömmerda und Bad Frankenhausen.",
    openGraph: {
      siteName: "BA Fahrschule",
      locale: ogLocale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
    },
    icons: {
      icon: [
        { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      ],
      shortcut: "/favicon/favicon.ico",
      apple: "/favicon/apple-touch-icon.png",
    },
    manifest: "/favicon/site.webmanifest",
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: "common" });
  const dir = rtlLocales.includes(locale as Locale) ? "rtl" : "ltr";

  // Fetch website settings and branches in parallel
  const [settings, branches] = await Promise.all([
    fetchPublic<WebsiteSettings>("/settings", {
      revalidate: 3600,
      tags: ["settings"],
    }),
    fetchPublic<Branch[]>("/branches", {
      revalidate: 3600,
      tags: ["branches"],
    }),
  ]);

  const whatsappNumber =
    settings?.whatsapp_number || FALLBACK_WHATSAPP.number;
  const whatsappMessage =
    settings?.whatsapp_message || FALLBACK_WHATSAPP.message;
  const whatsappEnabled =
    settings !== null ? settings.whatsapp_enabled : FALLBACK_WHATSAPP.enabled;

  return (
    <html
      lang={locale}
      dir={dir}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <StructuredData data={buildLocalBusinessData(settings, branches)} />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
          >
            {t("skipToContent")}
          </a>
          <TopBar settings={settings} branches={branches || []} />
          <Header />
          <main id="main-content" className="flex-1">{children}</main>
          <Footer settings={settings} branches={branches || []} />
          <CookieConsent />
          {settings?.ga4_measurement_id && (
            <Analytics measurementId={settings.ga4_measurement_id} />
          )}
          <WhatsAppButton
            number={whatsappNumber}
            message={whatsappMessage}
            enabled={whatsappEnabled}
          />
          <Toaster position="top-right" richColors />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
