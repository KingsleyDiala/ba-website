import type { Metadata } from "next";
import { locales, defaultLocale, type Locale } from "@/types";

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
/** Default OG image used when no page-specific image is provided. */
const DEFAULT_OG_IMAGE = `${BASE_URL}/favicon/android-chrome-512x512.png`;

/**
 * Build a dynamic OG image URL using the /api/og route.
 * Accepts title, subtitle, type (course/location/faq/team), and optional category.
 */
export function buildOgImageUrl(params: {
  title: string;
  subtitle?: string;
  type?: string;
  category?: string;
}): string {
  const url = new URL(`${BASE_URL}/api/og`);
  url.searchParams.set("title", params.title);
  if (params.subtitle) url.searchParams.set("subtitle", params.subtitle);
  if (params.type) url.searchParams.set("type", params.type);
  if (params.category) url.searchParams.set("category", params.category);
  return url.toString();
}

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

  const image = ogImage || DEFAULT_OG_IMAGE;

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
      siteName: "BA Fahrschule",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
