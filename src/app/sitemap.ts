import type { MetadataRoute } from "next";

const BASE_URL = "https://ba-fahrschule.de";
const locales = ["de", "en", "ar", "uk", "fr"];
const pages = [
  "",
  "/fuehrerscheine",
  "/team",
  "/standorte",
  "/erfolge",
  "/kontakt",
  "/faq",
  "/anmeldung",
  "/checkliste",
  "/impressum",
  "/datenschutz",
];
const branches = ["erfurt", "artern", "soemmerda", "bad-frankenhausen"];

export default function sitemap(): MetadataRoute.Sitemap {
  const urls: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const page of pages) {
      urls.push({
        url: `${BASE_URL}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: page === "" ? 1 : 0.8,
      });
    }
    for (const branch of branches) {
      urls.push({
        url: `${BASE_URL}/${locale}/standorte/${branch}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return urls;
}
