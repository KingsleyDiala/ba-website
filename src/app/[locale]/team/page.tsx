import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { AnimatedSection } from "@/components/shared/animated-section";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { PiMapPin } from "react-icons/pi";

const instructors = [
  {
    name: "Ahmed Al-Rashid",
    languages: ["Deutsch", "Arabisch", "Englisch"],
    specializations: ["PKW", "Motorrad"],
    classes: ["B", "B197", "A", "A2"],
    branch: "Erfurt",
  },
  {
    name: "Maria Schmidt",
    languages: ["Deutsch", "Ukrainisch"],
    specializations: ["PKW", "LKW"],
    classes: ["B", "BE", "C", "CE"],
    branch: "Erfurt",
  },
  {
    name: "Thomas Weber",
    languages: ["Deutsch", "Englisch"],
    specializations: ["PKW", "Bus"],
    classes: ["B", "D", "D1"],
    branch: "Artern",
  },
  {
    name: "Olga Petrov",
    languages: ["Deutsch", "Ukrainisch", "Russisch"],
    specializations: ["PKW"],
    classes: ["B", "B197", "BF17"],
    branch: "Sömmerda",
  },
  {
    name: "Jean-Pierre Dupont",
    languages: ["Deutsch", "Französisch"],
    specializations: ["PKW", "Motorrad"],
    classes: ["B", "A", "A1", "AM"],
    branch: "Bad Frankenhausen",
  },
  {
    name: "Fatima Hassan",
    languages: ["Deutsch", "Arabisch"],
    specializations: ["PKW"],
    classes: ["B", "B197"],
    branch: "Erfurt",
  },
];

export default async function TeamPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("team");

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center">
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            {t("title")}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            {t("subtitle")}
          </p>
        </AnimatedSection>

        {/* Instructor Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {instructors.map((instructor, index) => (
            <AnimatedSection key={instructor.name} delay={0.1 * index}>
              <Card className="h-full rounded-xl border border-border transition-shadow duration-300 hover:shadow-lg">
                <CardHeader className="flex flex-col items-center text-center">
                  {/* Avatar placeholder */}
                  <div className="flex size-20 items-center justify-center rounded-full bg-muted">
                    <span className="text-2xl font-semibold text-muted-foreground">
                      {instructor.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-foreground">
                    {instructor.name}
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <PiMapPin className="size-3.5" />
                    {instructor.branch}
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {/* Languages */}
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      {t("languages")}
                    </p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {instructor.languages.map((lang) => (
                        <Badge key={lang} variant="secondary">
                          {lang}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  {/* Specializations */}
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      {t("specializations")}
                    </p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {instructor.specializations.map((spec) => (
                        <Badge key={spec} variant="outline">
                          {spec}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  {/* License Classes */}
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      {t("classes")}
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
      </div>
    </section>
  );
}
