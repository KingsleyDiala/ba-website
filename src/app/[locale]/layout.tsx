import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { CookieConsent } from "@/components/shared/cookie-consent";
import { StructuredData } from "@/components/shared/structured-data";
import { routing } from "@/i18n/routing";
import { rtlLocales } from "@/types";
import type { Locale } from "@/types";
import "../globals.css";

const localBusinessData = {
  "@context": "https://schema.org",
  "@type": "DrivingSchool",
  name: "BA Fahrschule",
  description:
    "Professionelle Fahrschule mit erfahrenen Fahrlehrern und modernen Fahrzeugen.",
  url: "https://ba-fahrschule.de",
  telephone: "+491234567890",
  email: "info@ba-fahrschule.de",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bahnhofstraße 12",
    addressLocality: "Erfurt",
    postalCode: "99084",
    addressCountry: "DE",
  },
  areaServed: [
    { "@type": "City", name: "Erfurt" },
    { "@type": "City", name: "Artern" },
    { "@type": "City", name: "Sömmerda" },
    { "@type": "City", name: "Bad Frankenhausen" },
  ],
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BA Fahrschule",
  description: "Ihre Fahrschule in Deutschland",
};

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
  const dir = rtlLocales.includes(locale as Locale) ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <StructuredData data={localBusinessData} />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CookieConsent />
          <WhatsAppButton number="+491234567890" />
          <Toaster position="top-right" richColors />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
