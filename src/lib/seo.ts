import type { Metadata } from "next";
import { locales, defaultLocale } from "@/types";
import type { Locale } from "@/types";

export const BASE_URL = "https://ba-fahrschule.de";

/** Map locale codes to their full OpenGraph locale format. */
export const OG_LOCALE_MAP: Record<Locale, string> = {
  de: "de_DE",
  en: "en_US",
  ar: "ar_SA",
  uk: "uk_UA",
  fr: "fr_FR",
};

type SeoOptions = {
  /** Page title (without site name suffix — the layout template adds it). */
  title: string;
  /** Meta description for search engines. */
  description: string;
  /** Current locale code. */
  locale: string;
  /** Path segment after the locale prefix, e.g. "/fuehrerscheine". Use "" for the homepage. */
  path: string;
  /** Optional OG image URL (absolute or relative to BASE_URL). */
  ogImage?: string;
};

/**
 * Build a complete `Metadata` object for a page, including canonical URL,
 * hreflang alternates, OpenGraph, and Twitter card tags.
 *
 * The title is returned WITHOUT a site name suffix — the layout's
 * `title.template` (`"%s | BA Fahrschule"`) handles that automatically.
 *
 * Respects `localePrefix: "as-needed"` — the default locale (`de`) has no
 * prefix in URLs while all other locales are prefixed.
 */
export function buildMetadata({
  title,
  description,
  locale,
  path,
  ogImage,
}: SeoOptions): Metadata {
  const localePath = locale === defaultLocale ? "" : `/${locale}`;
  const url = `${BASE_URL}${localePath}${path}`;

  // Build hreflang alternate links
  const languages: Record<string, string> = {};
  for (const loc of locales) {
    const prefix = loc === defaultLocale ? "" : `/${loc}`;
    languages[loc] = `${BASE_URL}${prefix}${path}`;
  }
  // x-default points to the default locale version (no prefix)
  languages["x-default"] = `${BASE_URL}${path}`;

  const ogLocale =
    OG_LOCALE_MAP[locale as Locale] ?? OG_LOCALE_MAP[defaultLocale];

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages,
    },
    openGraph: {
      title,
      description,
      url,
      locale: ogLocale,
      type: "website",
      ...(ogImage && {
        images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(ogImage && { images: [ogImage] }),
    },
  };
}
