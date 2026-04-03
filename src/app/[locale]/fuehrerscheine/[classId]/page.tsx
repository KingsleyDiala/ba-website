import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { AnimatedSection } from "@/components/shared/animated-section";
import { Button } from "@/components/ui/button";
import { fetchPublic } from "@/lib/api";
import { buildMetadata, buildOgImageUrl } from "@/lib/seo";
import { StructuredData, BreadcrumbStructuredData } from "@/components/shared/structured-data";
import { getRequirements } from "@/lib/license-requirements";
import { formatPrice } from "@/lib/utils";
import {
  PiArrowLeft,
  PiArrowRight,
  PiCar,
  PiMotorcycle,
  PiTruck,
  PiBus,
  PiAnchor,
  PiDrone,
  PiTractor,
  PiChalkboardTeacher,
  PiCertificate,
  PiDotsThree,
  PiClock,
  PiIdentificationCard,
  PiFirstAid,
  PiEye,
  PiCamera,
  PiStethoscope,
  PiInfo,
  PiCalendarCheck,
  PiBookOpen,
} from "react-icons/pi";
import type { CourseDetail } from "@/types/api";

/** Map German API entry-type names to i18n keys under courseDetail.entryTypes */
const ENTRY_TYPE_KEY_MAP: Record<string, string> = {
  "Grundbetrag": "grundbetrag",
  "Grundbetrag Erweiterung": "grundbetragErweiterung",
  "Grundbetrag Umschreibung": "grundbetragUmschreibung",
  "Grundbetrag Aufstieg": "grundbetragAufstieg",
  "Grundbetrag Wiedererteilung": "grundbetragWiedererteilung",
  "Lehrmaterial": "lehrmaterial",
  "Übungsfahrt": "uebungsfahrt",
  "Überlandfahrt": "ueberlandfahrt",
  "Autobahnfahrt": "autobahnfahrt",
  "Nachtfahrt/Beleuchtungsfahrt": "nachtfahrt",
  "Prüfungsfahrt": "pruefungsfahrt",
  "Theoretische Prüfung": "theoretischePruefung",
  "Praktische Prüfung": "praktischePruefung",
  "TÜV Gebühr Theorie": "tuevTheorie",
  "TÜV Gebühr Praxis": "tuevPraxis",
  "Schaltstunde": "schaltstunde",
  "Schaltkompetenz": "schaltkompetenz",
  "Simulatorstunde": "simulatorstunde",
  "Unterweisung": "unterweisung",
  "Beobachtungsfahrt": "beobachtungsfahrt",
  "Sonstige/Fehlstunde": "sonstigeFehlstunde",
};

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  PKW: PiCar,
  Motorrad: PiMotorcycle,
  LKW: PiTruck,
  Bus: PiBus,
  Boot: PiAnchor,
  Drohne: PiDrone,
  Traktor: PiTractor,
  Seminar: PiChalkboardTeacher,
  Qualifikation: PiCertificate,
  Sonstiges: PiDotsThree,
};

const TRAINING_TYPE_ORDER = [
  "THEORY",
  "PRACTICAL",
  "SPECIAL_RURAL",
  "SPECIAL_HIGHWAY",
  "SPECIAL_NIGHT",
  "SIMULATOR",
  "MANUAL_TRANSMISSION",
  "MANUAL_COMPETENCY",
  "BASIC_DRIVING_TASK",
  "OBSERVATION",
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; classId: string }>;
}) {
  const { locale, classId } = await params;
  if (!/^[a-zA-Z0-9\-]+$/.test(classId)) return {};
  const t = await getTranslations({ locale, namespace: "courseDetail" });
  const course = await fetchPublic<CourseDetail>(
    `/courses/${encodeURIComponent(classId)}`,
    { tags: ["courses"] },
  );
  const name = course ? t("classLabel", { name: course.name }) : t("classLabel", { name: classId });
  return buildMetadata({
    title: t("meta.title", { name }),
    description: course?.description || t("meta.description", { name }),
    locale,
    path: `/fuehrerscheine/${encodeURIComponent(classId)}`,
    ogImage: buildOgImageUrl({
      title: name,
      subtitle: course?.description,
      type: "course",
      category: course?.category,
    }),
  });
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ locale: string; classId: string }>;
}) {
  const { locale, classId } = await params;
  if (!/^[a-zA-Z0-9\-]+$/.test(classId)) notFound();
  setRequestLocale(locale);

  const [course, t, tCourses] = await Promise.all([
    fetchPublic<CourseDetail>(
      `/courses/${encodeURIComponent(classId)}`,
      { tags: ["courses"] },
    ),
    getTranslations({ locale, namespace: "courseDetail" }),
    getTranslations({ locale, namespace: "courses" }),
  ]);

  if (!course) notFound();

  const requirements = getRequirements(course.name);
  const CatIcon = CATEGORY_ICONS[course.category] || PiCar;
  const isDE = locale === "de";

  /** Translate an entry type name via i18n, falling back to the raw name */
  const translateEntryType = (name: string | undefined): string => {
    if (!name) return "";
    const key = ENTRY_TYPE_KEY_MAP[name];
    if (!key) return name;
    return t.has(`entryTypes.${key}`) ? t(`entryTypes.${key}`) : name;
  };

  // Sort training hours by predefined order
  const sortedTrainingHours = [...(course.training_hours || [])].sort(
    (a, b) =>
      TRAINING_TYPE_ORDER.indexOf(a.type) - TRAINING_TYPE_ORDER.indexOf(b.type)
  );

  // Filter out training types with 0 mandatory hours
  const visibleTrainingHours = sortedTrainingHours.filter(
    (th) => th.mandatory_hours > 0
  );

  // Group price items by entry_type category
  const pricesByCategory = course.price_items.reduce(
    (acc, item) => {
      const cat = item.entry_type?.category || "OTHER";
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(item);
      return acc;
    },
    {} as Record<string, typeof course.price_items>
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: t("classLabel", { name: course.name }),
    description: tCourses.has(`classDetails.${course.name}`) ? tCourses(`classDetails.${course.name}`) : course.description,
    provider: {
      "@type": "DrivingSchool",
      name: "BA Fahrschule",
      url: "https://ba-fahrschule.de",
    },
  };

  return (
    <>
      <StructuredData data={schema} />
      <BreadcrumbStructuredData
        items={[
          { name: "Home", href: "/" },
          { name: t("backToAll"), href: "/fuehrerscheine" },
          { name: t("classLabel", { name: course.name }) },
        ]}
      />

      {/* Hero */}
      <section className="bg-linear-to-br from-foreground/90 to-primary/80 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <Link
              href="/fuehrerscheine"
              className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white sm:mb-6"
            >
              <PiArrowLeft className="size-4" />
              {t("backToAll")}
            </Link>
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm sm:size-16 lg:size-20 sm:rounded-2xl">
                <CatIcon className="size-6 text-white sm:size-8 lg:size-10" />
              </div>
              <div className="min-w-0">
                <h1 className="text-2xl font-black text-white sm:text-3xl lg:text-5xl">
                  {t("classLabel", { name: course.name })}
                </h1>
                <p className="mt-1 text-sm font-medium text-white/80 sm:mt-2 sm:text-base lg:text-lg">
                  {tCourses.has(`classDetails.${course.name}`)
                    ? tCourses(`classDetails.${course.name}`).split(".")[0] + "."
                    : course.description}
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Content */}
      <section className="py-8 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-3">
            {/* Main content */}
            <div className="space-y-6 sm:space-y-10 lg:col-span-2">
              {/* Detailed class description */}
              {tCourses.has(`classDetails.${course.name}`) && (
                <AnimatedSection>
                  <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
                    <h2 className="flex items-center gap-2 text-base font-bold text-foreground sm:text-lg">
                      <PiInfo className="size-5 text-primary" />
                      {t("aboutThisClass")}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {tCourses(`classDetails.${course.name}`)}
                    </p>
                  </div>
                </AnimatedSection>
              )}

              {/* Vehicle description */}
              {requirements && (
                <AnimatedSection>
                  <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
                    <h2 className="flex items-center gap-2 text-base font-bold text-foreground sm:text-lg">
                      <PiCar className="size-5 text-primary" />
                      {t("vehicleDescription")}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {isDE
                        ? requirements.vehicles.de
                        : requirements.vehicles.en}
                    </p>
                  </div>
                </AnimatedSection>
              )}

              {/* Training hours */}
              {visibleTrainingHours.length > 0 && (
                <AnimatedSection delay={0.1}>
                  <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
                    <h2 className="flex items-center gap-2 text-base font-bold text-foreground sm:text-lg">
                      <PiClock className="size-5 text-primary" />
                      {t("trainingHours")}
                    </h2>
                    {/* Mobile: card list layout */}
                    <div className="mt-4 space-y-3 sm:hidden">
                      {visibleTrainingHours.map((th, i) => (
                        <div
                          key={`${th.type}-${i}`}
                          className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5"
                        >
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {t(`trainingTypes.${th.type}`)}
                            </p>
                            {th.grundstoff_hours !== null &&
                              th.grundstoff_hours !== undefined &&
                              th.type === "THEORY" && (
                                <p className="text-xs text-muted-foreground">
                                  {th.grundstoff_hours} {t("grundstoff")}
                                  {th.zusatzstoff_hours
                                    ? ` + ${th.zusatzstoff_hours} ${t("zusatzstoff")}`
                                    : ""}
                                </p>
                              )}
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-foreground">
                              {th.mandatory_hours}h
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {th.mins_per_hour} {t("minutes")}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* Desktop: table layout */}
                    <div className="mt-4 hidden overflow-hidden rounded-lg border border-border sm:block">
                      <table className="w-full text-sm">
                        <caption className="sr-only">{t("trainingHours")}</caption>
                        <thead>
                          <tr className="border-b border-border bg-muted/50">
                            <th scope="col" className="px-4 py-3 text-left font-semibold text-foreground">
                              {t("trainingType")}
                            </th>
                            <th scope="col" className="px-4 py-3 text-right font-semibold text-foreground">
                              {t("mandatoryHours")}
                            </th>
                            <th scope="col" className="px-4 py-3 text-right font-semibold text-foreground">
                              {t("duration")}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {visibleTrainingHours.map((th, i) => (
                            <tr
                              key={`${th.type}-${i}`}
                              className="border-b border-border last:border-0"
                            >
                              <td className="px-4 py-3 text-foreground">
                                {t(`trainingTypes.${th.type}`)}
                                {th.grundstoff_hours !== null &&
                                  th.grundstoff_hours !== undefined &&
                                  th.type === "THEORY" && (
                                    <span className="ml-2 text-xs text-muted-foreground">
                                      ({th.grundstoff_hours}{" "}
                                      {t("grundstoff")}
                                      {th.zusatzstoff_hours
                                        ? ` + ${th.zusatzstoff_hours} ${t("zusatzstoff")}`
                                        : ""}
                                      )
                                    </span>
                                  )}
                              </td>
                              <td className="px-4 py-3 text-right font-medium text-foreground">
                                {th.mandatory_hours}
                              </td>
                              <td className="px-4 py-3 text-right text-muted-foreground">
                                {th.mins_per_hour} {t("minutes")}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </AnimatedSection>
              )}

              {/* Price breakdown */}
              {course.price_items.length > 0 && (
                <AnimatedSection delay={0.2}>
                  <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
                    <h2 className="flex items-center gap-2 text-base font-bold text-foreground sm:text-lg">
                      <PiBookOpen className="size-5 text-primary" />
                      {t("priceBreakdown")}
                    </h2>
                    {/* Mobile: card list layout */}
                    <div className="mt-4 space-y-2 sm:hidden">
                      {Object.entries(pricesByCategory).map(
                        ([, items]) =>
                          items
                            .filter((item) => item.main_class_price > 0)
                            .map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5"
                              >
                                <span className="text-sm text-foreground">
                                  {translateEntryType(item.entry_type?.name)}
                                </span>
                                <span className="text-sm font-semibold text-foreground">
                                  {formatPrice(item.main_class_price)}
                                </span>
                              </div>
                            ))
                      )}
                    </div>
                    {/* Desktop: table layout */}
                    <div className="mt-4 hidden overflow-hidden rounded-lg border border-border sm:block">
                      <table className="w-full text-sm">
                        <caption className="sr-only">{t("priceBreakdown")}</caption>
                        <thead>
                          <tr className="border-b border-border bg-muted/50">
                            <th scope="col" className="px-4 py-3 text-left font-semibold text-foreground">
                              {t("priceItem")}
                            </th>
                            <th scope="col" className="px-4 py-3 text-right font-semibold text-foreground">
                              {t("priceMain")}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {Object.entries(pricesByCategory).map(
                            ([, items]) =>
                              items
                                .filter((item) => item.main_class_price > 0)
                                .map((item) => (
                                  <tr
                                    key={item.id}
                                    className="border-b border-border last:border-0"
                                  >
                                    <td className="px-4 py-3 text-foreground">
                                      {translateEntryType(item.entry_type?.name)}
                                    </td>
                                    <td className="px-4 py-3 text-right font-medium text-foreground">
                                      {formatPrice(item.main_class_price)}
                                    </td>
                                  </tr>
                                ))
                          )}
                        </tbody>
                      </table>
                    </div>
                    <p className="mt-3 text-xs text-muted-foreground">
                      {t("priceNote")}
                    </p>
                  </div>
                </AnimatedSection>
              )}

              {/* Special notes */}
              {requirements && requirements.notes.length > 0 && (
                <AnimatedSection delay={0.3}>
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 sm:p-6 dark:border-blue-900 dark:bg-blue-950/30">
                    <h2 className="flex items-center gap-2 text-base font-bold text-blue-900 sm:text-lg dark:text-blue-100">
                      <PiInfo className="size-5 text-blue-600 dark:text-blue-400" />
                      {t("importantNotes")}
                    </h2>
                    <ul className="mt-3 space-y-2">
                      {requirements.notes.map((note, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-blue-800 dark:text-blue-200"
                        >
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-blue-500" />
                          {isDE ? note.de : note.en}
                        </li>
                      ))}
                    </ul>
                  </div>
                </AnimatedSection>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick facts */}
              {requirements && (
                <AnimatedSection delay={0.1}>
                  <div className="lg:sticky lg:top-24 space-y-6">
                    <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                        {t("quickFacts")}
                      </h3>
                      <dl className="mt-4 space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
                            <PiCalendarCheck className="size-4.5 text-primary" />
                          </div>
                          <div>
                            <dt className="text-xs text-muted-foreground">
                              {t("minAge")}
                            </dt>
                            <dd className="text-sm font-semibold text-foreground">
                              {requirements.minAge} {t("years")}
                              {requirements.applyAge && (
                                <span className="ml-1 font-normal text-muted-foreground">
                                  ({t("applyFrom")} {requirements.applyAge})
                                </span>
                              )}
                            </dd>
                          </div>
                        </div>

                        {requirements.prerequisites.length > 0 && (
                          <div className="flex items-center gap-3">
                            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
                              <PiCertificate className="size-4.5 text-primary" />
                            </div>
                            <div>
                              <dt className="text-xs text-muted-foreground">
                                {t("prerequisites")}
                              </dt>
                              <dd className="text-sm font-semibold text-foreground">
                                {t("class")}{" "}
                                {requirements.prerequisites.join(", ")}
                              </dd>
                            </div>
                          </div>
                        )}

                        {requirements.validityYears && (
                          <div className="flex items-center gap-3">
                            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
                              <PiClock className="size-4.5 text-primary" />
                            </div>
                            <div>
                              <dt className="text-xs text-muted-foreground">
                                {t("validity")}
                              </dt>
                              <dd className="text-sm font-semibold text-foreground">
                                {requirements.validityYears} {t("years")}
                              </dd>
                            </div>
                          </div>
                        )}
                      </dl>
                    </div>

                    {/* Required documents */}
                    <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                        {t("requiredDocuments")}
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {requirements.documents.eyeTest && (
                          <li className="flex items-center gap-2.5 text-sm text-foreground">
                            <PiEye className="size-4 shrink-0 text-primary" />
                            {t("docEyeTest")}
                          </li>
                        )}
                        {requirements.documents.eyeTestGroup2 && (
                          <li className="flex items-center gap-2.5 text-sm text-foreground">
                            <PiEye className="size-4 shrink-0 text-primary" />
                            {t("docEyeTestGroup2")}
                          </li>
                        )}
                        {requirements.documents.firstAid && (
                          <li className="flex items-center gap-2.5 text-sm text-foreground">
                            <PiFirstAid className="size-4 shrink-0 text-primary" />
                            {t("docFirstAid")}
                          </li>
                        )}
                        <li className="flex items-center gap-2.5 text-sm text-foreground">
                          <PiIdentificationCard className="size-4 shrink-0 text-primary" />
                          {t("docIdCard")}
                        </li>
                        {requirements.documents.biometricPhoto && (
                          <li className="flex items-center gap-2.5 text-sm text-foreground">
                            <PiCamera className="size-4 shrink-0 text-primary" />
                            {t("docBiometricPhoto")}
                          </li>
                        )}
                        {requirements.documents.medicalExam && (
                          <li className="flex items-center gap-2.5 text-sm text-foreground">
                            <PiStethoscope className="size-4 shrink-0 text-primary" />
                            {t("docMedicalExam")}
                          </li>
                        )}
                      </ul>
                    </div>

                    {/* CTA */}
                    <Link
                      href={{
                        pathname: "/anmeldung",
                        query: { class: course.name },
                      }}
                      className="block"
                    >
                      <Button className="w-full rounded-lg bg-primary py-6 text-base font-bold text-primary-foreground shadow-lg shadow-primary/30 hover:bg-primary/90">
                        {t("registerNow")}
                        <PiArrowRight className="ml-2 size-4" />
                      </Button>
                    </Link>
                  </div>
                </AnimatedSection>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
