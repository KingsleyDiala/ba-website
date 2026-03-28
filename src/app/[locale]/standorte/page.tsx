import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { AnimatedSection } from "@/components/shared/animated-section";
import { Button } from "@/components/ui/button";
import {
  PiMapPin,
  PiMapPinFill,
  PiPhone,
  PiEnvelope,
  PiClock,
  PiArrowRight,
  PiNavigationArrow,
  PiPlus,
  PiMinus,
} from "react-icons/pi";
import { cn } from "@/lib/utils";
import { fetchPublic } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { LocationsMap } from "@/components/sections/locations-map";
import type { Branch, ContentBlock } from "@/types/api";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "locations" });
  return buildMetadata({
    title: t("meta.title"),
    description: t("meta.description"),
    locale,
    path: "/standorte",
  });
}

/* ------------------------------------------------------------------ */
/* Fallback data (used when backend is not running)                    */
/* ------------------------------------------------------------------ */

type BranchDisplay = {
  slug: string;
  name: string;
  address: string;
  city: string;
  postcode: string;
  phone: string;
  email: string;
  latitude?: number | null;
  longitude?: number | null;
  is_main?: boolean;
};

const FALLBACK_BRANCHES: BranchDisplay[] = [
  {
    slug: "erfurt",
    name: "BA Fahrschule Erfurt",
    address: "Bahnhofstra\u00dfe 12",
    city: "Erfurt",
    postcode: "99084",
    phone: "+49 361 123 4567",
    email: "erfurt@ba-fahrschule.de",
  },
  {
    slug: "artern",
    name: "BA Fahrschule Artern",
    address: "Hauptstra\u00dfe 5",
    city: "Artern",
    postcode: "06556",
    phone: "+49 3466 123 456",
    email: "artern@ba-fahrschule.de",
  },
  {
    slug: "soemmerda",
    name: "BA Fahrschule S\u00f6mmerda",
    address: "Marktplatz 3",
    city: "S\u00f6mmerda",
    postcode: "99610",
    phone: "+49 3634 123 456",
    email: "soemmerda@ba-fahrschule.de",
  },
  {
    slug: "bad-frankenhausen",
    name: "BA Fahrschule Bad Frankenhausen",
    address: "Anger 8",
    city: "Bad Frankenhausen",
    postcode: "06567",
    phone: "+49 34671 123 45",
    email: "bad-frankenhausen@ba-fahrschule.de",
  },
];

/** Map API branch to the display format */
function mapBranch(api: Branch): BranchDisplay {
  return {
    slug: api.slug || api.id,
    name: api.name,
    address: api.address,
    city: api.city,
    postcode: api.postcode,
    phone: api.phone || "",
    email: api.email || "",
    latitude: api.latitude,
    longitude: api.longitude,
    is_main: api.is_main,
  };
}

/* ------------------------------------------------------------------ */
/* Gradient palette for card photo placeholders                        */
/* ------------------------------------------------------------------ */

const CARD_GRADIENTS = [
  "from-primary/80 via-primary/60 to-primary/40",
  "from-primary/70 via-blue-500/50 to-cyan-400/40",
  "from-primary/60 via-emerald-500/50 to-teal-400/40",
  "from-primary/70 via-violet-500/50 to-purple-400/40",
  "from-primary/60 via-amber-500/40 to-orange-400/30",
  "from-primary/80 via-rose-500/50 to-pink-400/40",
];

/* ------------------------------------------------------------------ */
/* Map pin positions (spread across the "map" area)                    */
/* ------------------------------------------------------------------ */

const PIN_POSITIONS = [
  { top: "30%", left: "35%" },
  { top: "55%", left: "60%" },
  { top: "40%", left: "72%" },
  { top: "65%", left: "28%" },
  { top: "25%", left: "55%" },
  { top: "50%", left: "45%" },
];

/* ------------------------------------------------------------------ */
/* Page Component                                                      */
/* ------------------------------------------------------------------ */

export default async function LocationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("locations");

  // Fetch branches and content blocks in parallel
  const [apiBranches, contentBlocks] = await Promise.all([
    fetchPublic<Branch[]>("/branches", { tags: ["branches"] }),
    fetchPublic<ContentBlock[]>(`/content/locations/${locale}`, {
      tags: ["content"],
    }),
  ]);

  const branches: BranchDisplay[] =
    apiBranches && apiBranches.length > 0
      ? apiBranches.map(mapBranch)
      : FALLBACK_BRANCHES;

  // Extract hero and CTA background images from content blocks
  const heroBlock = contentBlocks?.find((b) => b.section === "hero");
  const heroImageUrl = heroBlock?.image?.url;
  const ctaBlock = contentBlocks?.find((b) => b.section === "cta");
  const ctaImageUrl = ctaBlock?.image?.url;

  return (
    <>
      {/* ------------------------------------------------------------ */}
      {/* Map + Cards                                                   */}
      {/* ------------------------------------------------------------ */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h1 className="text-4xl font-black tracking-tight text-foreground md:text-5xl">
              {t("title")}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              {t("subtitle")}
            </p>
          </AnimatedSection>

          {/* Interactive Map */}
          <AnimatedSection className="mt-12" delay={0.1}>
            <LocationsMap branches={branches} />
          </AnimatedSection>
        </div>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* Location Cards with Photos — 3 columns                       */}
      {/* ------------------------------------------------------------ */}
      <section className="bg-muted/30 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {branches.map((branch, index) => {
              const gradient =
                CARD_GRADIENTS[index % CARD_GRADIENTS.length];
              const fullAddress = `${branch.address}, ${branch.postcode} ${branch.city}`;
              const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;

              return (
                <AnimatedSection key={branch.slug} delay={0.1 * index}>
                  <div className="group h-full overflow-hidden rounded-2xl border border-primary/5 bg-card shadow-sm transition-all duration-300 hover:shadow-xl">
                    {/* Photo / Gradient Placeholder */}
                    <div className="relative h-36 overflow-hidden sm:h-48 lg:h-56">
                      <div
                        className={cn(
                          "absolute inset-0 bg-linear-to-br transition-transform duration-500 group-hover:scale-110",
                          gradient
                        )}
                      />
                      {/* Decorative circles */}
                      <div className="absolute -right-6 -bottom-6 size-32 rounded-full bg-white/10" />
                      <div className="absolute -top-4 -left-4 size-24 rounded-full bg-white/10" />
                      {/* Navigation icon */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <PiNavigationArrow className="size-12 text-white/30" />
                      </div>
                      {/* Badge: Hauptstandort */}
                      {branch.is_main && (
                        <div className="absolute top-4 left-4 z-10">
                          <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                            {t("mainHub")}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Card body */}
                    <div className="flex flex-col gap-4 p-6">
                      {/* Branch name */}
                      <h3 className="text-2xl font-bold text-foreground">
                        {branch.name}
                      </h3>

                      {/* Info rows */}
                      <div className="space-y-3">
                        {/* Address */}
                        <div className="flex items-start gap-3">
                          <PiMapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                          <span className="text-base text-muted-foreground">
                            {branch.address}
                            <br />
                            {branch.postcode} {branch.city}
                          </span>
                        </div>

                        {/* Phone */}
                        {branch.phone && (
                          <div className="flex items-center gap-3">
                            <PiPhone className="size-5 shrink-0 text-primary" />
                            <a
                              href={`tel:${branch.phone.replace(/\s/g, "")}`}
                              className="text-base text-muted-foreground transition-colors hover:text-primary"
                            >
                              {branch.phone}
                            </a>
                          </div>
                        )}

                        {/* Email */}
                        {branch.email && (
                          <div className="flex items-center gap-3">
                            <PiEnvelope className="size-5 shrink-0 text-primary" />
                            <a
                              href={`mailto:${branch.email}`}
                              className="text-base text-muted-foreground transition-colors hover:text-primary"
                            >
                              {branch.email}
                            </a>
                          </div>
                        )}

                        {/* Opening hours */}
                        <div className="flex items-start gap-3">
                          <PiClock className="mt-0.5 size-5 shrink-0 text-primary" />
                          <span className="text-base text-muted-foreground">
                            {t("defaultHours")}
                            <br />
                            {t("defaultSatHours")}
                          </span>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="mt-auto flex flex-col gap-2 pt-2">
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full"
                        >
                          <Button className="h-12 w-full rounded-full" size="lg">
                            <PiNavigationArrow className="mr-2 size-4" />
                            {t("getDirections")}
                          </Button>
                        </a>
                        <Link href="/kontakt" className="w-full">
                          <Button
                            variant="outline"
                            className="h-12 w-full rounded-full border-primary/20 bg-primary/5 text-primary hover:bg-primary/10"
                            size="lg"
                          >
                            {t("bookConsultation")}
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* CTA Banner                                                    */}
      {/* ------------------------------------------------------------ */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className={cn("relative overflow-hidden rounded-2xl px-6 py-16 text-center sm:px-12 sm:py-20", ctaImageUrl ? "bg-foreground" : "bg-linear-to-br from-brand-500 via-brand-600 to-brand-700")}>
              {/* Background image (if available) */}
              {ctaImageUrl && (
                <Image
                  src={ctaImageUrl}
                  alt="BA Fahrschule Standorte Hintergrundbild"
                  fill
                  className="object-cover"
                />
              )}
              {/* Gradient overlay (ensures text readability when image is present) */}
              {ctaImageUrl && (
                <div className="absolute inset-0 bg-linear-to-br from-brand-500/80 via-brand-600/70 to-brand-700/80" />
              )}
              <div className="absolute -top-12 -right-12 size-48 rounded-full bg-white/5" />
              <div className="absolute -bottom-16 -left-16 size-64 rounded-full bg-white/5" />
              <div className="relative z-10">
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  {t("readyTitle")}
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base text-white/80">
                  {t("readySubtitle")}
                </p>
                <div className="mt-8">
                  <Link href="/anmeldung">
                    <Button
                      size="lg"
                      className="h-12 rounded-full bg-foreground px-8 text-base font-semibold text-background hover:bg-secondary hover:text-secondary-foreground"
                    >
                      {t("readyTitle")}
                      <PiArrowRight className="ml-2 size-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
