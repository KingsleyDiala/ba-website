import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { AnimatedSection } from "@/components/shared/animated-section";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PiMapPin, PiPhone, PiEnvelope, PiArrowLeft, PiArrowRight } from "react-icons/pi";

type BranchData = {
  slug: string;
  name: string;
  address: string;
  city: string;
  postcode: string;
  phone: string;
  email: string;
  instructors: {
    name: string;
    languages: string[];
    classes: string[];
  }[];
};

const branchData: Record<string, BranchData> = {
  erfurt: {
    slug: "erfurt",
    name: "BA Fahrschule Erfurt",
    address: "Bahnhofstraße 12",
    city: "Erfurt",
    postcode: "99084",
    phone: "+49 361 123 4567",
    email: "erfurt@ba-fahrschule.de",
    instructors: [
      {
        name: "Ahmed Al-Rashid",
        languages: ["Deutsch", "Arabisch", "Englisch"],
        classes: ["B", "B197", "A", "A2"],
      },
      {
        name: "Maria Schmidt",
        languages: ["Deutsch", "Ukrainisch"],
        classes: ["B", "BE", "C", "CE"],
      },
      {
        name: "Fatima Hassan",
        languages: ["Deutsch", "Arabisch"],
        classes: ["B", "B197"],
      },
    ],
  },
  artern: {
    slug: "artern",
    name: "BA Fahrschule Artern",
    address: "Hauptstraße 5",
    city: "Artern",
    postcode: "06556",
    phone: "+49 3466 123 456",
    email: "artern@ba-fahrschule.de",
    instructors: [
      {
        name: "Thomas Weber",
        languages: ["Deutsch", "Englisch"],
        classes: ["B", "D", "D1"],
      },
    ],
  },
  soemmerda: {
    slug: "soemmerda",
    name: "BA Fahrschule Sömmerda",
    address: "Marktplatz 3",
    city: "Sömmerda",
    postcode: "99610",
    phone: "+49 3634 123 456",
    email: "soemmerda@ba-fahrschule.de",
    instructors: [
      {
        name: "Olga Petrov",
        languages: ["Deutsch", "Ukrainisch", "Russisch"],
        classes: ["B", "B197", "BF17"],
      },
    ],
  },
  "bad-frankenhausen": {
    slug: "bad-frankenhausen",
    name: "BA Fahrschule Bad Frankenhausen",
    address: "Anger 8",
    city: "Bad Frankenhausen",
    postcode: "06567",
    phone: "+49 34671 123 45",
    email: "bad-frankenhausen@ba-fahrschule.de",
    instructors: [
      {
        name: "Jean-Pierre Dupont",
        languages: ["Deutsch", "Französisch"],
        classes: ["B", "A", "A1", "AM"],
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(branchData).map((slug) => ({ slug }));
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const branch = branchData[slug];
  if (!branch) {
    notFound();
  }

  const t = await getTranslations("locations");
  const tTeam = await getTranslations("team");

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <AnimatedSection>
          <Link
            href="/standorte"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <PiArrowLeft className="size-4" />
            {t("backToLocations")}
          </Link>
        </AnimatedSection>

        {/* Branch Header */}
        <AnimatedSection className="mt-6" delay={0.1}>
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
            {branch.name}
          </h1>
        </AnimatedSection>

        {/* Contact Info */}
        <AnimatedSection className="mt-8" delay={0.15}>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-xl border border-border p-4 transition-shadow duration-300 hover:shadow-lg">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                <PiMapPin className="size-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {t("address")}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {branch.address}
                  <br />
                  {branch.postcode} {branch.city}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-border p-4 transition-shadow duration-300 hover:shadow-lg">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                <PiPhone className="size-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {t("phone")}
                </p>
                <a
                  href={`tel:${branch.phone.replace(/\s/g, "")}`}
                  className="mt-1 text-sm text-muted-foreground hover:text-primary"
                >
                  {branch.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-border p-4 transition-shadow duration-300 hover:shadow-lg">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                <PiEnvelope className="size-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {t("email")}
                </p>
                <a
                  href={`mailto:${branch.email}`}
                  className="mt-1 text-sm text-muted-foreground hover:text-primary"
                >
                  {branch.email}
                </a>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Map Placeholder */}
        <AnimatedSection className="mt-10" delay={0.2}>
          <div className="flex h-64 items-center justify-center rounded-2xl border-2 border-dashed border-muted-foreground/20 bg-muted/50">
            <div className="text-center">
              <PiMapPin className="mx-auto size-8 text-muted-foreground/40" />
              <p className="mt-2 text-sm text-muted-foreground">
                {t("mapPlaceholder")}
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Instructors */}
        <AnimatedSection className="mt-16" delay={0.25}>
          <h2 className="text-2xl font-bold text-foreground">
            {t("instructorsHere")}
          </h2>
        </AnimatedSection>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {branch.instructors.map((instructor, index) => (
            <AnimatedSection key={instructor.name} delay={0.3 + 0.1 * index}>
              <Card className="h-full rounded-xl border border-border transition-shadow duration-300 hover:shadow-lg">
                <CardHeader className="flex flex-col items-center text-center">
                  <div className="flex size-16 items-center justify-center rounded-full bg-muted">
                    <span className="text-lg font-semibold text-muted-foreground">
                      {instructor.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-foreground">
                    {instructor.name}
                  </h3>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      {tTeam("languages")}
                    </p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {instructor.languages.map((lang) => (
                        <Badge key={lang} variant="secondary">
                          {lang}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      {tTeam("classes")}
                    </p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {instructor.classes.map((cls) => (
                        <Badge key={cls} variant="outline">
                          {cls}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection className="mt-16" delay={0.4}>
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 px-6 py-12 text-center sm:px-12">
            <div className="absolute -top-12 -right-12 size-48 rounded-full bg-white/5" />
            <div className="absolute -bottom-16 -left-16 size-64 rounded-full bg-white/5" />
            <div className="relative">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                {t("readyTitle")}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base text-white/80">
                {t("readySubtitle")}
              </p>
              <div className="mt-6">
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
  );
}
