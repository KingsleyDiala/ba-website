import type { MetadataRoute } from "next";
import { fetchPublic } from "@/lib/api";
import { locales, defaultLocale } from "@/types";
import type { Branch, Course } from "@/types/api";

const BASE_URL = "https://ba-fahrschule.de";

const staticPages = [
  "",
  "/fuehrerscheine",
  "/team",
  "/standorte",
  "/erfolge",
  "/kontakt",
  "/faq",
  "/anmeldung",
  "/checkliste",
  "/theorieplan",
  "/impressum",
  "/datenschutz",
];

function localeUrl(locale: string, path: string): string {
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  return `${BASE_URL}${prefix}${path}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Fetch dynamic data for sitemap
  const [branches, courses] = await Promise.all([
    fetchPublic<Branch[]>("/branches", { revalidate: 86400, tags: ["branches"] }),
    fetchPublic<Course[]>("/courses", { revalidate: 86400, tags: ["courses"] }),
  ]);

  const urls: MetadataRoute.Sitemap = [];

  // Static pages — all locales
  for (const locale of locales) {
    for (const page of staticPages) {
      urls.push({
        url: localeUrl(locale, page),
        lastModified: new Date(),
        changeFrequency: page === "" ? "daily" : "weekly",
        priority: page === "" ? 1 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            locales.map((loc) => [loc, localeUrl(loc, page)])
          ),
        },
      });
    }
  }

  // Dynamic: branch detail pages
  const branchSlugs = branches?.map((b) => b.slug).filter(Boolean) ?? [];
  for (const locale of locales) {
    for (const slug of branchSlugs) {
      const path = `/standorte/${slug}`;
      urls.push({
        url: localeUrl(locale, path),
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: Object.fromEntries(
            locales.map((loc) => [loc, localeUrl(loc, path)])
          ),
        },
      });
    }
  }

  // Dynamic: course detail pages
  const courseNames = courses?.map((c) => c.name).filter(Boolean) ?? [];
  for (const locale of locales) {
    for (const name of courseNames) {
      const path = `/fuehrerscheine/${encodeURIComponent(name)}`;
      urls.push({
        url: localeUrl(locale, path),
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: Object.fromEntries(
            locales.map((loc) => [loc, localeUrl(loc, path)])
          ),
        },
      });
    }
  }

  return urls;
}
