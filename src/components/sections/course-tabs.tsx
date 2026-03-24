"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { AnimatedSection } from "@/components/shared/animated-section";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";

type Course = {
  name: string;
  description: string;
  price: string;
  minAge: number;
  features: string[];
  category: "car" | "motorcycle" | "truck" | "bus";
};

const courses: Course[] = [
  {
    name: "Klasse B",
    description:
      "Der klassische PKW-Führerschein. Berechtigt zum Führen von Kraftfahrzeugen bis 3.500 kg.",
    price: "2.200",
    minAge: 18,
    features: [
      "14 Theoriestunden",
      "12 Pflichtfahrstunden",
      "Übungsfahrten",
      "Prüfungsvorbereitung",
    ],
    category: "car",
  },
  {
    name: "Klasse B197",
    description:
      "PKW-Führerschein mit Automatik-Ausbildung und Schaltnachweis.",
    price: "2.400",
    minAge: 18,
    features: [
      "14 Theoriestunden",
      "Automatik + Schaltwagen",
      "12 Pflichtfahrstunden",
      "Prüfungsvorbereitung",
    ],
    category: "car",
  },
  {
    name: "Klasse BF17",
    description:
      "Begleitetes Fahren ab 17 Jahren. Gleiche Ausbildung wie Klasse B.",
    price: "2.200",
    minAge: 17,
    features: [
      "14 Theoriestunden",
      "Begleitetes Fahren",
      "12 Pflichtfahrstunden",
      "Prüfungsvorbereitung",
    ],
    category: "car",
  },
  {
    name: "Klasse BE",
    description: "Erweiterung für PKW mit Anhänger über 750 kg.",
    price: "1.200",
    minAge: 18,
    features: [
      "Praktische Ausbildung",
      "5 Pflichtfahrstunden",
      "Anhänger-Training",
      "Praktische Prüfung",
    ],
    category: "car",
  },
  {
    name: "Klasse A",
    description:
      "Der Motorrad-Führerschein ohne Leistungsbeschränkung.",
    price: "2.500",
    minAge: 24,
    features: [
      "16 Theoriestunden",
      "12 Pflichtfahrstunden",
      "Übungsfahrten",
      "Prüfungsvorbereitung",
    ],
    category: "motorcycle",
  },
  {
    name: "Klasse A2",
    description: "Motorräder bis 35 kW Leistung.",
    price: "2.300",
    minAge: 18,
    features: [
      "16 Theoriestunden",
      "12 Pflichtfahrstunden",
      "Übungsfahrten",
      "Prüfungsvorbereitung",
    ],
    category: "motorcycle",
  },
  {
    name: "Klasse A1",
    description: "Leichtkrafträder bis 125 ccm und 11 kW.",
    price: "2.100",
    minAge: 16,
    features: [
      "16 Theoriestunden",
      "12 Pflichtfahrstunden",
      "Übungsfahrten",
      "Prüfungsvorbereitung",
    ],
    category: "motorcycle",
  },
  {
    name: "Klasse AM",
    description: "Kleinkrafträder, Mopeds und Roller bis 45 km/h.",
    price: "1.200",
    minAge: 15,
    features: [
      "14 Theoriestunden",
      "Praktische Ausbildung",
      "Prüfungsvorbereitung",
    ],
    category: "motorcycle",
  },
  {
    name: "Klasse C",
    description: "LKW über 3.500 kg zulässiges Gesamtgewicht.",
    price: "3.500",
    minAge: 21,
    features: [
      "6 Theoriestunden",
      "10 Pflichtfahrstunden",
      "Vorbesitz Klasse B",
      "Berufskraftfahrer-Qualifikation",
    ],
    category: "truck",
  },
  {
    name: "Klasse CE",
    description: "LKW mit Anhänger (Sattelzug).",
    price: "2.800",
    minAge: 21,
    features: [
      "4 Theoriestunden",
      "8 Pflichtfahrstunden",
      "Vorbesitz Klasse C",
      "Praktische Prüfung",
    ],
    category: "truck",
  },
  {
    name: "Klasse C1",
    description: "LKW bis 7.500 kg zulässiges Gesamtgewicht.",
    price: "2.800",
    minAge: 18,
    features: [
      "6 Theoriestunden",
      "8 Pflichtfahrstunden",
      "Vorbesitz Klasse B",
      "Prüfungsvorbereitung",
    ],
    category: "truck",
  },
  {
    name: "Klasse D",
    description: "Busse mit mehr als 8 Fahrgastplätzen.",
    price: "4.500",
    minAge: 24,
    features: [
      "18 Theoriestunden",
      "22 Pflichtfahrstunden",
      "Vorbesitz Klasse B",
      "Berufskraftfahrer-Qualifikation",
    ],
    category: "bus",
  },
  {
    name: "Klasse D1",
    description: "Kleinbusse bis 16 Fahrgastplätze.",
    price: "3.500",
    minAge: 21,
    features: [
      "10 Theoriestunden",
      "16 Pflichtfahrstunden",
      "Vorbesitz Klasse B",
      "Prüfungsvorbereitung",
    ],
    category: "bus",
  },
];

const categories = ["car", "motorcycle", "truck", "bus"] as const;

export function CourseTabs() {
  const t = useTranslations("courses");

  return (
    <Tabs defaultValue="car">
      <AnimatedSection className="flex justify-center">
        <TabsList className="h-auto flex-wrap gap-1 p-1">
          {categories.map((cat) => (
            <TabsTrigger key={cat} value={cat} className="px-4 py-2 text-sm">
              {t(`categories.${cat}`)}
            </TabsTrigger>
          ))}
        </TabsList>
      </AnimatedSection>

      {categories.map((cat) => (
        <TabsContent key={cat} value={cat} className="mt-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses
              .filter((c) => c.category === cat)
              .map((course, index) => (
                <AnimatedSection key={course.name} delay={0.1 * index}>
                  <Card className="flex h-full flex-col">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg">
                          {course.name}
                        </CardTitle>
                        <Badge variant="secondary">
                          {t("minAge")}: {course.minAge} {t("years")}
                        </Badge>
                      </div>
                      <CardDescription className="mt-2">
                        {course.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <div className="mb-4">
                        <span className="text-sm text-muted-foreground">
                          {t("basePrice")}
                        </span>
                        <p className="text-2xl font-bold text-foreground">
                          {course.price} &euro;
                        </p>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-foreground">
                          {t("includes")}:
                        </span>
                        <ul className="mt-2 space-y-1.5">
                          {course.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-center gap-2 text-sm text-muted-foreground"
                            >
                              <Check className="size-4 shrink-0 text-primary" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Link href="/anmeldung" className="w-full">
                        <Button className="w-full">
                          {t("register")}
                          <ArrowRight className="ml-2 size-4" />
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
                </AnimatedSection>
              ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
