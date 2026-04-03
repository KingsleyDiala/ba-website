"use client";

import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { PiPhone, PiEnvelope, PiMapPin } from "react-icons/pi";
import type { WebsiteSettings, Branch } from "@/types/api";

const quickLinks = [
  { href: "/fuehrerscheine", key: "courses" as const },
  { href: "/team", key: "team" as const },
  { href: "/standorte", key: "locations" as const },
  { href: "/erfolge", key: "successStories" as const },
  { href: "/faq", key: "faq" as const },
];

/* ------------------------------------------------------------------ */
/* Social icon SVGs                                                    */
/* ------------------------------------------------------------------ */

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  facebook: (
    <svg className="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
    </svg>
  ),
  instagram: (
    <svg className="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
    </svg>
  ),
  twitter: (
    <svg className="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  linkedin: (
    <svg className="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  youtube: (
    <svg className="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.418-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z" clipRule="evenodd" />
    </svg>
  ),
  tiktok: (
    <svg className="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  ),
};

type SocialKey = "facebook" | "instagram" | "twitter" | "linkedin" | "youtube" | "tiktok";

const SOCIAL_FIELD_MAP: { key: SocialKey; field: keyof WebsiteSettings }[] = [
  { key: "facebook", field: "facebook_url" },
  { key: "instagram", field: "instagram_url" },
  { key: "twitter", field: "twitter_url" },
  { key: "linkedin", field: "linkedin_url" },
  { key: "youtube", field: "youtube_url" },
  { key: "tiktok", field: "tiktok_url" },
];

function buildSocialLinks(settings: WebsiteSettings | null) {
  if (!settings) return [];
  return SOCIAL_FIELD_MAP
    .filter(({ field }) => {
      const val = settings[field];
      return typeof val === "string" && val.length > 0;
    })
    .map(({ key, field }) => ({
      name: key.charAt(0).toUpperCase() + key.slice(1),
      href: settings[field] as string,
      icon: SOCIAL_ICONS[key],
    }));
}

/* ------------------------------------------------------------------ */
/* Footer Props                                                        */
/* ------------------------------------------------------------------ */

interface FooterProps {
  settings?: WebsiteSettings | null;
  branches?: Branch[];
}

export function Footer({ settings = null, branches = [] }: FooterProps) {
  const t = useTranslations("footer");
  const locale = useLocale();

  const socialLinks = buildSocialLinks(settings);

  // Primary branch for contact info — prefer is_main, fall back to first
  const primaryBranch = branches.find((b) => b.is_main) || branches[0];
  const phone = primaryBranch?.phone || "+49 123 456 7890";
  const email = primaryBranch?.email || "info@ba-fahrschule.de";
  const address = primaryBranch
    ? `${primaryBranch.address.replace(/,\s*$/, "")}, ${primaryBranch.postcode} ${primaryBranch.city}`
    : "Bahnhofstraße 12, 99084 Erfurt";

  return (
    <footer className="border-t border-border/50 bg-card">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6 sm:pt-16 sm:pb-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {/* Column 1: Logo + Description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" locale={locale} className="flex items-center">
              <Image
                src="/images/logo.svg"
                alt="BA Fahrschule"
                width={200}
                height={60}
                loading="lazy"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {t("description")}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              {t("quickLinks")}
            </h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact + Social */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              {t("contact")}
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-2">
                <PiPhone className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
                <a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <PiEnvelope className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
                <a
                  href={`mailto:${email}`}
                  className="break-all text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <PiMapPin className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {address}
                </span>
              </li>
            </ul>

            {/* Social icons — only shown if configured */}
            {socialLinks.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-primary hover:text-white"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 4: Locations */}
          {branches.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                {t("locations")}
              </h3>
              <ul className="mt-4 space-y-3">
                {branches.map((branch) => (
                  <li key={branch.id}>
                    <Link
                      href={`/standorte/${branch.slug || branch.id}`}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {branch.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Column 5: Legal */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              {t("legal")}
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/impressum"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {t("impressum")}
                </Link>
              </li>
              <li>
                <Link
                  href="/datenschutz"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {t("datenschutz")}
                </Link>
              </li>
              <li>
                <Link
                  href="/kontakt"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {t("contactLink")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:mt-12 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} BA Fahrschule. {t("rights")}
          </p>
          <div className="flex gap-4">
            <Link
              href="/impressum"
              className="text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              {t("impressum")}
            </Link>
            <Link
              href="/datenschutz"
              className="text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              {t("datenschutz")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
