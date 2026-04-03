import { setRequestLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { AnimatedSection } from "@/components/shared/animated-section";
import {
  TeamContent,
  type Instructor,
} from "@/components/sections/team-content";
import { fetchPublic } from "@/lib/api";
import { buildMetadata, buildOgImageUrl } from "@/lib/seo";
import type { Instructor as ApiInstructor, TeamMember, ContentBlock } from "@/types/api";
import { PiEnvelope, PiPhone } from "react-icons/pi";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "team" });
  return buildMetadata({
    title: t("meta.title"),
    description: t("meta.description"),
    locale,
    path: "/team",
    ogImage: buildOgImageUrl({ title: t("meta.title"), subtitle: t("meta.description"), type: "team" }),
  });
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/** Derive specialization categories from training classes */
function deriveSpecializations(classes: string[]): string[] {
  const specs = new Set<string>();
  for (const cls of classes) {
    if (cls.startsWith("B") || cls === "BF17") specs.add("PKW");
    else if (cls.startsWith("A") || cls === "AM") specs.add("Motorrad");
    else if (cls.startsWith("C")) specs.add("LKW");
    else if (cls.startsWith("D")) specs.add("Bus");
  }
  return Array.from(specs);
}

/** Map language enum values (short codes from DB) to display names */
const LANGUAGE_DISPLAY: Record<string, string> = {
  DE: "Deutsch", GERMAN: "Deutsch",
  EN: "Englisch", ENGLISH: "Englisch",
  AR: "Arabisch", ARABIC: "Arabisch",
  TR: "Türkisch", TURKISH: "Türkisch",
  FR: "Französisch", FRENCH: "Französisch",
  UK: "Ukrainisch", UKRAINIAN: "Ukrainisch",
  RU: "Russisch", RUSSIAN: "Russisch",
  ES: "Spanisch", SPANISH: "Spanisch",
  PL: "Polnisch", POLISH: "Polnisch",
  PT: "Portugiesisch", PORTUGUESE: "Portugiesisch",
  IT: "Italienisch", ITALIAN: "Italienisch",
  FA: "Persisch", PERSIAN: "Persisch",
  KU: "Kurdisch", KURDISH: "Kurdisch",
  RO: "Rumänisch", ROMANIAN: "Rumänisch",
  SR: "Serbisch", SERBIAN: "Serbisch",
  HR: "Kroatisch", CROATIAN: "Kroatisch",
  BS: "Bosnisch", BOSNIAN: "Bosnisch",
  SQ: "Albanisch", ALBANIAN: "Albanisch",
  EL: "Griechisch", GREEK: "Griechisch",
  BG: "Bulgarisch", BULGARIAN: "Bulgarisch",
  HU: "Ungarisch", HUNGARIAN: "Ungarisch",
  ZH: "Chinesisch", CHINESE: "Chinesisch",
  VI: "Vietnamesisch", VIETNAMESE: "Vietnamesisch",
  TH: "Thailändisch", THAI: "Thailändisch",
  JA: "Japanisch", JAPANESE: "Japanisch",
  KO: "Koreanisch", KOREAN: "Koreanisch",
  HI: "Hindi", HINDI: "Hindi",
  UR: "Urdu", URDU: "Urdu",
  SO: "Somali", SOMALI: "Somali",
  TI: "Tigrinya", TIGRINYA: "Tigrinya",
  AM: "Amharisch", AMHARIC: "Amharisch",
  DA: "Dari", DARI: "Dari",
  PS: "Paschtu", PASHTO: "Paschtu",
};

function mapInstructor(api: ApiInstructor): Instructor {
  const langs =
    api.website_languages && api.website_languages.length > 0
      ? api.website_languages
      : (api.languages || []).map((l) => LANGUAGE_DISPLAY[l] || l);

  return {
    name: `${api.first_name} ${api.last_name}`,
    languages: langs,
    specializations: deriveSpecializations(api.training_classes),
    classes: api.training_classes,
    branch: api.branches.map((b) => b.name).join(", ") || "—",
    experience: 5,
    image: api.image?.url,
  };
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

function getBio(member: TeamMember, locale: string): string | null {
  if (locale === "en") return member.bio_en || member.bio_de || null;
  return member.bio_de || member.bio_en || null;
}

function getTranslatedRole(
  role: string,
  t: Awaited<ReturnType<typeof getTranslations>>
): string {
  const key = `memberRoles.${role}`;
  return t.has(key) ? t(key) : role;
}

/* ------------------------------------------------------------------ */
/* Section components                                                  */
/* ------------------------------------------------------------------ */

function FeaturedMemberCard({
  member,
  locale,
  t,
  reversed,
}: {
  member: TeamMember;
  locale: string;
  t: Awaited<ReturnType<typeof getTranslations>>;
  reversed?: boolean;
}) {
  const initials = getInitials(member.name);
  const bio = getBio(member, locale);
  const role = getTranslatedRole(member.role, t);

  return (
    <div
      className={`flex flex-col gap-8 lg:gap-12 ${
        reversed ? "lg:flex-row-reverse" : "lg:flex-row"
      }`}
    >
      {/* Photo */}
      <div className="shrink-0 lg:w-85">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted sm:aspect-3/4">
          {member.image?.url ? (
            <Image
              src={member.image.url}
              alt={member.name}
              fill
              loading="lazy"
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 340px"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-brand-400 to-brand-600">
              <span className="text-7xl font-bold text-white select-none sm:text-8xl">
                {initials}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col justify-center">
        <h3 className="text-3xl font-black tracking-tight text-foreground">
          {member.name}
        </h3>
        <p className="mt-2 text-lg font-medium text-primary">{role}</p>

        {bio && (
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {bio}
          </p>
        )}

        {/* Contact info */}
        {(member.email || member.phone) && (
          <div className="mt-6 space-y-2">
            {member.email && (
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <PiEnvelope className="size-5 shrink-0 text-primary" />
                <a
                  href={`mailto:${member.email}`}
                  className="hover:text-primary hover:underline"
                >
                  {member.email}
                </a>
              </div>
            )}
            {member.phone && (
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <PiPhone className="size-5 shrink-0 text-primary" />
                <a
                  href={`tel:${member.phone}`}
                  className="hover:text-primary hover:underline"
                >
                  {member.phone}
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function AdminCard({ member, t }: { member: TeamMember; t: Awaited<ReturnType<typeof getTranslations>> }) {
  const initials = getInitials(member.name);
  const role = getTranslatedRole(member.role, t);

  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:shadow-md">
      {/* Small photo */}
      <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-xl bg-muted">
        {member.image?.url ? (
          <Image
            src={member.image.url}
            alt={member.name}
            fill
            loading="lazy"
            className="object-cover"
            sizes="96px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-brand-400 to-brand-600">
            <span className="text-2xl font-bold text-white select-none">
              {initials}
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <h4 className="truncate text-base font-bold text-foreground">
          {member.name}
        </h4>
        <p className="mt-0.5 truncate text-sm font-medium text-primary">
          {role}
        </p>
        {(member.email || member.phone) && (
          <div className="mt-2 space-y-1">
            {member.email && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <PiEnvelope className="size-3.5 shrink-0" />
                <a
                  href={`mailto:${member.email}`}
                  className="truncate hover:text-primary hover:underline"
                >
                  {member.email}
                </a>
              </div>
            )}
            {member.phone && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <PiPhone className="size-3.5 shrink-0" />
                <a
                  href={`tel:${member.phone}`}
                  className="hover:text-primary hover:underline"
                >
                  {member.phone}
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default async function TeamPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("team");

  // Fetch team members, instructors, and content blocks in parallel
  const [teamMembers, apiInstructors] = await Promise.all([
    fetchPublic<TeamMember[]>("/team-members", {
      revalidate: 0,
      tags: ["team-members"],
    }),
    fetchPublic<ApiInstructor[]>("/instructors", {
      revalidate: 0,
      tags: ["instructors"],
    }),
    fetchPublic<ContentBlock[]>(`/content/team/${locale}`, {
      tags: ["content"],
    }),
  ]);

  // Hero image from content blocks

  // Split team members by section
  const ceoMembers = (teamMembers || []).filter((m) => m.section === "ceo");
  const directorMembers = (teamMembers || []).filter(
    (m) => m.section === "director"
  );
  const adminMembers = (teamMembers || []).filter(
    (m) => m.section === "admin"
  );

  const instructors: Instructor[] = apiInstructors
    ? apiInstructors.map(mapInstructor)
    : [];

  return (
    <>
      {/* Section 1: Instructors */}
      <section className="bg-muted/30 pt-16 pb-16 sm:pt-24 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h1 className="text-4xl font-black tracking-tight text-foreground md:text-5xl">
              {t("title")}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              {t("subtitle")}
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="mt-12 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {t("instructorSection")}
            </h2>
            <p className="mt-3 text-lg font-medium text-primary">
              {t("instructorSubtitle")}
            </p>
          </AnimatedSection>

          <TeamContent instructors={instructors} />
        </div>
      </section>

      {/* Section 2: CEO */}
      {ceoMembers.length > 0 && (
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <h2 className="mb-10 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {t("ceoSection")}
              </h2>
            </AnimatedSection>
            <div className="space-y-16">
              {ceoMembers.map((member, index) => (
                <AnimatedSection key={member.id} delay={index * 0.1}>
                  <FeaturedMemberCard
                    member={member}
                    locale={locale}
                    t={t}
                  />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 3: School Director */}
      {directorMembers.length > 0 && (
        <section className="bg-muted/30 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <h2 className="mb-10 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {t("directorSection")}
              </h2>
            </AnimatedSection>
            <div className="space-y-16">
              {directorMembers.map((member, index) => (
                <AnimatedSection key={member.id} delay={index * 0.1}>
                  <FeaturedMemberCard
                    member={member}
                    locale={locale}
                    t={t}
                    reversed
                  />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 4: Administration */}
      {adminMembers.length > 0 && (
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <h2 className="mb-10 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {t("adminSection")}
              </h2>
            </AnimatedSection>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {adminMembers.map((member, index) => (
                <AnimatedSection key={member.id} delay={index * 0.05}>
                  <AdminCard member={member} t={t} />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
