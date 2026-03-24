import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { AnimatedSection } from "@/components/shared/animated-section";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PiMapPin, PiPhone, PiEnvelope, PiArrowRight } from "react-icons/pi";

const branches = [
  {
    slug: "erfurt",
    name: "BA Fahrschule Erfurt",
    address: "Bahnhofstraße 12",
    city: "Erfurt",
    postcode: "99084",
    phone: "+49 361 123 4567",
    email: "erfurt@ba-fahrschule.de",
  },
  {
    slug: "artern",
    name: "BA Fahrschule Artern",
    address: "Hauptstraße 5",
    city: "Artern",
    postcode: "06556",
    phone: "+49 3466 123 456",
    email: "artern@ba-fahrschule.de",
  },
  {
    slug: "soemmerda",
    name: "BA Fahrschule Sömmerda",
    address: "Marktplatz 3",
    city: "Sömmerda",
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

export default async function LocationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("locations");

  return (
    <>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <AnimatedSection className="text-center">
            <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/10">
              <PiMapPin className="size-6 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
              {t("title")}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
              {t("subtitle")}
            </p>
          </AnimatedSection>

          {/* Location Cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {branches.map((branch, index) => (
              <AnimatedSection key={branch.slug} delay={0.1 * index}>
                <Card className="h-full rounded-xl border border-border transition-shadow duration-300 hover:shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-xl">{branch.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-2">
                      <PiMapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        {branch.address}, {branch.postcode} {branch.city}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <PiPhone className="size-4 shrink-0 text-muted-foreground" />
                      <a
                        href={`tel:${branch.phone.replace(/\s/g, "")}`}
                        className="text-sm text-muted-foreground hover:text-primary"
                      >
                        {branch.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <PiEnvelope className="size-4 shrink-0 text-muted-foreground" />
                      <a
                        href={`mailto:${branch.email}`}
                        className="text-sm text-muted-foreground hover:text-primary"
                      >
                        {branch.email}
                      </a>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Link
                      href={`/standorte/${branch.slug}`}
                      className="w-full"
                    >
                      <Button variant="outline" className="w-full rounded-full">
                        {t("details")}
                        <PiArrowRight className="ml-2 size-4" />
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              </AnimatedSection>
            ))}
          </div>

          {/* Map Placeholder */}
          <AnimatedSection className="mt-12" delay={0.3}>
            <div className="flex h-64 items-center justify-center rounded-2xl border-2 border-dashed border-muted-foreground/20 bg-muted/50">
              <div className="text-center">
                <PiMapPin className="mx-auto size-8 text-muted-foreground/40" />
                <p className="mt-2 text-sm text-muted-foreground">
                  {t("mapPlaceholder")}
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 px-6 py-16 text-center sm:px-12 sm:py-20">
              <div className="absolute -top-12 -right-12 size-48 rounded-full bg-white/5" />
              <div className="absolute -bottom-16 -left-16 size-64 rounded-full bg-white/5" />
              <div className="relative">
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
