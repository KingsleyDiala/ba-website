"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useForm, type UseFormRegister, type FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "@/i18n/navigation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { DatePicker } from "@/components/ui/date-picker";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  PiCar,
  PiCarSimple,
  PiMotorcycle,
  PiTruck,
  PiBus,
  PiArrowLeft,
  PiArrowRight,
  PiUpload,
  PiCheckCircle,
  PiHouse,
  PiCaretDown,
  PiCheck,
  PiMapPin,
  PiShieldCheck,
  PiBookOpen,
  PiDeviceMobile,
  PiClipboardText,
} from "react-icons/pi";
import { cn } from "@/lib/utils";
import { submitRegistration } from "@/lib/actions";
import type { CourseDisplay } from "@/lib/course-mapper";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type BranchOption = { value: string; label: string };

type Step2FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthday?: string;
  address?: string;
  city?: string;
  postcode?: string;
  message?: string;
};

interface RegistrationWizardProps {
  branches?: BranchOption[];
  courses?: CourseDisplay[];
}

/* ------------------------------------------------------------------ */
/* Fallback data                                                       */
/* ------------------------------------------------------------------ */

const FALLBACK_BRANCHES: BranchOption[] = [
  { value: "erfurt", label: "Erfurt" },
  { value: "artern", label: "Artern" },
  { value: "soemmerda", label: "Soemmerda" },
  { value: "bad-frankenhausen", label: "Bad Frankenhausen" },
];

const FALLBACK_CLASSES: CourseDisplay[] = [
  { classId: "B", name: "Klasse B", description: "PKW-Fuhrerschein", category: "car", baseFee: 299, perLesson: 65, theory: 14, highway: 4, rural: 5, night: 3, transmission: "manual", popular: true },
  { classId: "BA", name: "Klasse BA", description: "PKW mit Automatikgetriebe", category: "car", baseFee: 299, perLesson: 65, theory: 14, highway: 4, rural: 5, night: 3, transmission: "automatic" },
  { classId: "B197", name: "Klasse B197", description: "PKW mit Schalt- und Automatikgetriebe", category: "car", baseFee: 299, perLesson: 65, theory: 14, highway: 4, rural: 5, night: 3, transmission: "both" },
  { classId: "BF17", name: "Klasse BF17", description: "Begleitetes Fahren ab 17", category: "car", baseFee: 299, perLesson: 65, theory: 14, highway: 4, rural: 5, night: 3, transmission: "manual" },
  { classId: "A", name: "Klasse A", description: "Motorrad unbegrenzt", category: "motorcycle", baseFee: 299, perLesson: 65, theory: 16, highway: 4, rural: 5, night: 3 },
  { classId: "A2", name: "Klasse A2", description: "Motorrad bis 35 kW", category: "motorcycle", baseFee: 299, perLesson: 65, theory: 16, highway: 4, rural: 5, night: 3 },
  { classId: "A1", name: "Klasse A1", description: "Leichtkraftrad bis 125 cm3", category: "motorcycle", baseFee: 299, perLesson: 65, theory: 16, highway: 4, rural: 5, night: 3 },
  { classId: "AM", name: "Klasse AM", description: "Roller bis 45 km/h", category: "motorcycle", baseFee: 299, perLesson: 65, theory: 14, highway: 0, rural: 0, night: 0 },
];

/* ------------------------------------------------------------------ */
/* Icon mapper for categories                                          */
/* ------------------------------------------------------------------ */

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  car: PiCar,
  motorcycle: PiMotorcycle,
  truck: PiTruck,
  bus: PiBus,
};

function getClassIcon(classId: string, category: string) {
  if (classId === "B197" || classId === "BA") return PiCarSimple;
  return CATEGORY_ICONS[category] || PiCar;
}

/* ------------------------------------------------------------------ */
/* AnimatedSelect (from contact form pattern)                          */
/* ------------------------------------------------------------------ */

interface SelectOption {
  value: string;
  label: string;
}

function AnimatedSelect({
  options,
  value,
  onChange,
  placeholder,
}: {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [open]);

  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <motion.button
        type="button"
        onClick={() => setOpen(!open)}
        className={cn(
          "flex h-12 w-full items-center justify-between rounded-md border bg-transparent px-3 text-sm shadow-xs transition-colors",
          open
            ? "border-primary ring-0"
            : "border-input hover:border-primary/40",
          selected ? "text-foreground" : "text-muted-foreground"
        )}
        whileTap={{ scale: 0.995 }}
      >
        <span className="truncate">
          {selected ? selected.label : placeholder}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <PiCaretDown className="size-4 text-muted-foreground" />
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scaleY: 0.96 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -4, scaleY: 0.96 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute left-0 top-full z-50 mt-1.5 max-h-60 w-full origin-top overflow-auto rounded-lg border border-border bg-card p-1 shadow-lg"
          >
            {options.map((option, index) => {
              const isActive = value === option.value;
              return (
                <motion.button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.02, duration: 0.12 }}
                  className={cn(
                    "flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm transition-colors",
                    isActive
                      ? "bg-primary/10 font-medium text-primary"
                      : "text-foreground hover:bg-accent"
                  )}
                >
                  <span>{option.label}</span>
                  {isActive && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 25,
                      }}
                    >
                      <PiCheck className="size-4 text-primary" />
                    </motion.span>
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* License Class Card                                                  */
/* ------------------------------------------------------------------ */

function LicenseClassCard({
  course,
  isSelected,
  onSelect,
  t,
}: {
  course: CourseDisplay;
  isSelected: boolean;
  onSelect: () => void;
  t: ReturnType<typeof useTranslations>;
}) {
  const Icon = getClassIcon(course.classId, course.category);

  return (
    <motion.label
      className={cn(
        "group relative flex cursor-pointer flex-col rounded-xl border-2 p-5 transition-colors",
        isSelected
          ? "border-primary bg-primary/5"
          : "border-border hover:border-muted-foreground/30"
      )}
      whileTap={{ scale: 0.98 }}
    >
      <input
        type="radio"
        name="licenseClass"
        value={course.classId}
        checked={isSelected}
        onChange={onSelect}
        className="sr-only"
      />

      {/* Checkmark */}
      <AnimatePresence>
        {isSelected && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="absolute right-3 top-3 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground"
          >
            <PiCheck className="size-3.5" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Icon + Name */}
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "flex size-10 items-center justify-center rounded-lg",
            isSelected ? "bg-primary/10" : "bg-muted"
          )}
        >
          <Icon
            className={cn(
              "size-5",
              isSelected ? "text-primary" : "text-muted-foreground"
            )}
          />
        </div>
        <div>
          <p className="text-sm font-bold text-foreground">{course.name}</p>
          <p className="text-xs text-muted-foreground">{course.description}</p>
        </div>
      </div>

      {/* Divider + Price */}
      <div className="mt-4 border-t border-border pt-3">
        <div className="flex items-baseline justify-between">
          <span className="text-xs text-muted-foreground">
            {t("sidebar.baseRegistration")}
          </span>
          <span className="text-sm font-bold text-foreground">
            {course.baseFee > 0 ? `${course.baseFee} \u20AC` : "\u2014"}
          </span>
        </div>
      </div>
    </motion.label>
  );
}

/* ------------------------------------------------------------------ */
/* Sidebar                                                             */
/* ------------------------------------------------------------------ */

function Sidebar({
  step,
  selectedClass,
  selectedBranch,
  branches,
  isSuccess,
  t,
}: {
  step: number;
  selectedClass: CourseDisplay | null;
  selectedBranch: string;
  branches: BranchOption[];
  isSuccess: boolean;
  t: ReturnType<typeof useTranslations>;
}) {
  const branchLabel = branches.find((b) => b.value === selectedBranch)?.label;
  const ClassIcon = selectedClass
    ? getClassIcon(selectedClass.classId, selectedClass.category)
    : null;

  return (
    <div className="top-24 h-fit w-full rounded-2xl border border-border bg-card lg:sticky lg:w-80">
      {/* Header */}
      <div className="rounded-t-2xl bg-muted/50 px-5 py-4">
        <h3 className="text-sm font-bold uppercase tracking-wide text-foreground">
          {t("sidebar.title")}
        </h3>
      </div>

      <div className="space-y-5 p-5">
        {/* Selected Class */}
        <div>
          <p className="mb-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {t("sidebar.selectedClass")}
          </p>
          {selectedClass ? (
            <div className="flex items-center gap-2.5">
              {ClassIcon && (
                <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
                  <ClassIcon className="size-4 text-primary" />
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {selectedClass.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {selectedClass.description}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-sm italic text-muted-foreground">
              {t("sidebar.notSelected")}
            </p>
          )}
        </div>

        {/* Selected Branch */}
        <div>
          <p className="mb-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {t("sidebar.selectedBranch")}
          </p>
          {branchLabel ? (
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
                <PiMapPin className="size-4 text-primary" />
              </div>
              <p className="text-sm font-semibold text-foreground">
                {branchLabel}
              </p>
            </div>
          ) : (
            <p className="text-sm italic text-muted-foreground">
              {t("sidebar.notSelected")}
            </p>
          )}
        </div>

        {/* Included Services */}
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {t("sidebar.includedServices")}
          </p>
          <ul className="space-y-2">
            {[
              { icon: PiBookOpen, label: t("sidebar.theoryInstruction") },
              { icon: PiDeviceMobile, label: t("sidebar.learningApp") },
              { icon: PiClipboardText, label: t("sidebar.adminHandling") },
            ].map((item) => (
              <li key={item.label} className="flex items-center gap-2 text-sm">
                <PiCheck className="size-4 shrink-0 text-primary" />
                <span className="text-muted-foreground">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pricing Breakdown */}
        <div className="border-t border-border pt-4">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {t("sidebar.pricing")}
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">
                {t("sidebar.baseRegistration")}
              </span>
              <span className="font-medium text-foreground">
                {selectedClass && selectedClass.baseFee > 0
                  ? `${selectedClass.baseFee} \u20AC`
                  : "\u2014"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">
                {t("sidebar.studyMaterials")}
              </span>
              <span className="font-medium text-foreground">
                {t("sidebar.included")}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-border pt-2">
              <span className="font-semibold text-foreground">
                {t("sidebar.total")}
              </span>
              <span className="text-lg font-bold text-primary">
                {selectedClass && selectedClass.baseFee > 0
                  ? `${selectedClass.baseFee} \u20AC`
                  : "\u2014"}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {t("sidebar.drivingHoursNote")}
            </p>
          </div>
        </div>

        {/* Price Guarantee */}
        {!isSuccess && (
          <div className="flex items-start gap-2.5 rounded-lg bg-green-50 p-3 dark:bg-green-950/30">
            <PiShieldCheck className="mt-0.5 size-5 shrink-0 text-green-600 dark:text-green-400" />
            <p className="text-xs font-medium text-green-700 dark:text-green-300">
              {t("sidebar.priceGuarantee")}
            </p>
          </div>
        )}

        {/* Completion Summary on success */}
        {isSuccess && (
          <div className="flex items-start gap-2.5 rounded-lg bg-green-50 p-3 dark:bg-green-950/30">
            <PiCheckCircle className="mt-0.5 size-5 shrink-0 text-green-600 dark:text-green-400" />
            <p className="text-xs font-medium text-green-700 dark:text-green-300">
              {t("sidebar.registrationComplete")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Step transition wrapper                                             */
/* ------------------------------------------------------------------ */

function StepTransition({
  step,
  direction,
  children,
}: {
  step: number;
  direction: number;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={step}
        custom={direction}
        initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Main Wizard                                                         */
/* ------------------------------------------------------------------ */

const TOTAL_STEPS = 4;

export function RegistrationWizard({
  branches: propBranches,
  courses: propCourses,
}: RegistrationWizardProps) {
  const t = useTranslations("registration");
  const locale = useLocale();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const branches =
    propBranches && propBranches.length > 0 ? propBranches : FALLBACK_BRANCHES;
  const courses =
    propCourses && propCourses.length > 0 ? propCourses : FALLBACK_CLASSES;

  // Step 1 state
  const [branch, setBranch] = useState("");
  const [licenseClass, setLicenseClass] = useState("");
  const [step1Error, setStep1Error] = useState("");

  // Step 3 state
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [step3Error, setStep3Error] = useState("");

  // Step 2 form
  const step2Schema = z.object({
    firstName: z.string().min(1, t("validation.firstNameRequired")),
    lastName: z.string().min(1, t("validation.lastNameRequired")),
    email: z
      .string()
      .min(1, t("validation.emailRequired"))
      .email(t("validation.emailInvalid")),
    phone: z.string().min(1, t("validation.phoneRequired")),
    birthday: z.string().optional(),
    address: z.string().optional(),
    city: z.string().optional(),
    postcode: z.string().optional(),
    message: z.string().optional(),
  });

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    watch,
    formState: { errors },
  } = useForm<Step2FormData>({
    resolver: zodResolver(step2Schema),
  });

  const selectedClass = courses.find((c) => c.classId === licenseClass) || null;

  const progressPercent = isSuccess
    ? 100
    : Math.round(((step - 1) / (TOTAL_STEPS - 1)) * 100);

  const stepLabels = [
    t("steps.course"),
    t("steps.personal"),
    t("steps.documents"),
    t("steps.confirmation"),
  ];

  const goForward = useCallback(
    (nextStep: number) => {
      setDirection(1);
      setStep(nextStep);
    },
    []
  );

  const goBack = useCallback(
    (prevStep: number) => {
      setDirection(-1);
      setStep(prevStep);
    },
    []
  );

  const handleStep1Next = () => {
    if (!branch || !licenseClass) {
      setStep1Error(
        !branch
          ? t("validation.branchRequired")
          : t("validation.classRequired")
      );
      return;
    }
    setStep1Error("");
    goForward(2);
  };

  const handleStep2Next = handleSubmit(() => {
    goForward(3);
  });

  const handleSubmitRegistration = async () => {
    if (!privacyAccepted) {
      setStep3Error(t("validation.privacyRequired"));
      return;
    }
    setStep3Error("");
    setIsSubmitting(true);

    const formData = getValues();

    try {
      const result = await submitRegistration({
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        birthday: formData.birthday || undefined,
        address: formData.address || undefined,
        city: formData.city || undefined,
        postcode: formData.postcode || undefined,
        class_id: licenseClass || undefined,
        branch_id: branch || undefined,
        message: formData.message || undefined,
        privacy_accepted: privacyAccepted,
        language: locale,
      });

      if (result.success) {
        setDirection(1);
        setStep(4);
        setIsSuccess(true);
      } else {
        toast.error(t("validation.submitError"));
      }
    } catch {
      toast.error(t("validation.networkError"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Progress Stepper */}
      <div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            {t("stepper.stepOf", { current: step, total: TOTAL_STEPS })}
          </span>
          <span className="text-xs font-medium text-muted-foreground">
            {progressPercent}% {t("stepper.complete")}
          </span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-border">
          <motion.div
            className="h-full rounded-full bg-primary"
            initial={false}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
        <div className="mt-3 grid grid-cols-4 gap-1">
          {stepLabels.map((label, index) => (
            <span
              key={label}
              className={cn(
                "text-center text-[11px] sm:text-xs",
                index + 1 <= step
                  ? "font-semibold text-primary"
                  : "text-muted-foreground"
              )}
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Two-column layout */}
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Main content */}
        <div className="min-w-0 flex-1">
          <StepTransition step={step} direction={direction}>
            {step === 1 && (
              <Step1CourseSelection
                t={t}
                branch={branch}
                setBranch={setBranch}
                licenseClass={licenseClass}
                setLicenseClass={setLicenseClass}
                step1Error={step1Error}
                branches={branches}
                courses={courses}
                onNext={handleStep1Next}
              />
            )}

            {step === 2 && (
              <Step2PersonalData
                t={t}
                register={register}
                errors={errors}
                setValue={setValue}
                watch={watch}
                onNext={handleStep2Next}
                onBack={() => goBack(1)}
              />
            )}

            {step === 3 && (
              <Step3Documents
                t={t}
                privacyAccepted={privacyAccepted}
                setPrivacyAccepted={setPrivacyAccepted}
                step3Error={step3Error}
                isSubmitting={isSubmitting}
                onSubmit={handleSubmitRegistration}
                onBack={() => goBack(2)}
              />
            )}

            {step === 4 && <Step4Success t={t} />}
          </StepTransition>
        </div>

        {/* Sidebar */}
        <Sidebar
          step={step}
          selectedClass={selectedClass}
          selectedBranch={branch}
          branches={branches}
          isSuccess={isSuccess}
          t={t}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Step 1: Course Selection                                            */
/* ------------------------------------------------------------------ */

const CATEGORY_LABELS: Record<string, { icon: React.ComponentType<{ className?: string }>; labelKey: string }> = {
  car: { icon: PiCar, labelKey: "step1.filterPKW" },
  motorcycle: { icon: PiMotorcycle, labelKey: "step1.filterMotorcycle" },
  truck: { icon: PiTruck, labelKey: "step1.filterTruck" },
  bus: { icon: PiBus, labelKey: "step1.filterBus" },
};

function Step1CourseSelection({
  t,
  branch,
  setBranch,
  licenseClass,
  setLicenseClass,
  step1Error,
  branches,
  courses,
  onNext,
}: {
  t: ReturnType<typeof useTranslations>;
  branch: string;
  setBranch: (v: string) => void;
  licenseClass: string;
  setLicenseClass: (v: string) => void;
  step1Error: string;
  branches: BranchOption[];
  courses: CourseDisplay[];
  onNext: () => void;
}) {
  const [activeCategory, setActiveCategory] = useState("all");

  // Get unique categories from courses
  const categories = Array.from(new Set(courses.map((c) => c.category)));

  const filteredCourses =
    activeCategory === "all"
      ? courses
      : courses.filter((c) => c.category === activeCategory);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-foreground sm:text-3xl">
          {t("step1.title")}
        </h2>
        <p className="mt-1.5 text-muted-foreground">{t("step1.subtitle")}</p>
      </div>

      {/* Branch selector */}
      <div className="space-y-1.5">
        <Label>{t("step1.branch")} *</Label>
        <AnimatedSelect
          options={branches}
          value={branch}
          onChange={setBranch}
          placeholder={t("step1.branchPlaceholder")}
        />
      </div>

      {/* License class with category filter */}
      <div>
        <Label className="mb-3 block">{t("step1.class")} *</Label>

        {/* Category filter chips */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <motion.button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={cn(
              "relative flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-sm font-medium transition-colors",
              activeCategory === "all"
                ? "text-primary-foreground"
                : "border border-border bg-card text-foreground hover:border-primary/40"
            )}
            whileTap={{ scale: 0.97 }}
          >
            {activeCategory === "all" && (
              <motion.div
                layoutId="reg-category-filter"
                className="absolute inset-0 rounded-lg bg-primary shadow-sm"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{t("step1.filterAll")}</span>
          </motion.button>
          {categories.map((cat) => {
            const info = CATEGORY_LABELS[cat];
            if (!info) return null;
            const Icon = info.icon;
            return (
              <motion.button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "relative flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-sm font-medium transition-colors",
                  activeCategory === cat
                    ? "text-primary-foreground"
                    : "border border-border bg-card text-foreground hover:border-primary/40"
                )}
                whileTap={{ scale: 0.97 }}
              >
                {activeCategory === cat && (
                  <motion.div
                    layoutId="reg-category-filter"
                    className="absolute inset-0 rounded-lg bg-primary shadow-sm"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon className="relative z-10 size-4" />
                <span className="relative z-10">{t(info.labelKey)}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Course cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course) => (
              <motion.div
                key={course.classId}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <LicenseClassCard
                  course={course}
                  isSelected={licenseClass === course.classId}
                  onSelect={() => setLicenseClass(course.classId)}
                  t={t}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {step1Error && (
        <p className="text-sm text-destructive">{step1Error}</p>
      )}

      {/* Navigation */}
      <div className="flex justify-end pt-2">
        <Button
          onClick={onNext}
          className="w-full shadow-lg shadow-primary/20 sm:w-auto"
        >
          {t("next")}
          <PiArrowRight className="ml-2 size-4" />
        </Button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Step 2: Personal Data                                               */
/* ------------------------------------------------------------------ */

function Step2PersonalData({
  t,
  register,
  errors,
  setValue,
  watch,
  onNext,
  onBack,
}: {
  t: ReturnType<typeof useTranslations>;
  register: UseFormRegister<Step2FormData>;
  errors: FieldErrors<Step2FormData>;
  setValue: (name: keyof Step2FormData, value: string | undefined) => void;
  watch: (name: keyof Step2FormData) => string | undefined;
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-extrabold text-foreground">
          {t("step2.title")}
        </h2>
        <p className="mt-1.5 text-muted-foreground">{t("step2.subtitle")}</p>
      </div>

      {/* First Name + Last Name */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="reg-firstName">{t("step2.firstName")} *</Label>
          <Input
            id="reg-firstName"
            {...register("firstName")}
            aria-invalid={!!errors.firstName}
            className="h-12"
          />
          {errors.firstName && (
            <p className="text-xs text-destructive">
              {errors.firstName.message}
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="reg-lastName">{t("step2.lastName")} *</Label>
          <Input
            id="reg-lastName"
            {...register("lastName")}
            aria-invalid={!!errors.lastName}
            className="h-12"
          />
          {errors.lastName && (
            <p className="text-xs text-destructive">
              {errors.lastName.message}
            </p>
          )}
        </div>
      </div>

      {/* Email */}
      <div className="space-y-1.5">
        <Label htmlFor="reg-email">{t("step2.email")} *</Label>
        <Input
          id="reg-email"
          type="email"
          {...register("email")}
          aria-invalid={!!errors.email}
          className="h-12"
        />
        {errors.email && (
          <p className="text-xs text-destructive">{errors.email.message}</p>
        )}
      </div>

      {/* Phone */}
      <div className="space-y-1.5">
        <Label htmlFor="reg-phone">{t("step2.phone")} *</Label>
        <Input
          id="reg-phone"
          type="tel"
          {...register("phone")}
          aria-invalid={!!errors.phone}
          className="h-12"
        />
        {errors.phone && (
          <p className="text-xs text-destructive">{errors.phone.message}</p>
        )}
      </div>

      {/* Birthday */}
      <div className="space-y-1.5">
        <Label htmlFor="reg-birthday">{t("step2.birthday")}</Label>
        <DatePicker
          id="reg-birthday"
          value={watch("birthday") || ""}
          onChange={(val) => setValue("birthday", val)}
          placeholder="TT.MM.JJJJ"
          maxDate={new Date().toISOString().split("T")[0]}
          error={errors.birthday?.message}
        />
      </div>

      {/* Address */}
      <div className="space-y-1.5">
        <Label htmlFor="reg-address">{t("step2.address")}</Label>
        <Input
          id="reg-address"
          {...register("address")}
          className="h-12"
        />
      </div>

      {/* City + Postcode */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="reg-city">{t("step2.city")}</Label>
          <Input id="reg-city" {...register("city")} className="h-12" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="reg-postcode">{t("step2.postcode")}</Label>
          <Input
            id="reg-postcode"
            {...register("postcode")}
            className="h-12"
          />
        </div>
      </div>

      {/* Message / Notes */}
      <div className="space-y-1.5">
        <Label htmlFor="reg-message">{t("step2.message")}</Label>
        <Textarea id="reg-message" rows={3} {...register("message")} />
      </div>

      {/* Navigation */}
      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-between">
        <Button
          variant="outline"
          onClick={onBack}
          className="w-full sm:w-auto"
        >
          <PiArrowLeft className="mr-2 size-4" />
          {t("back")}
        </Button>
        <Button
          onClick={onNext}
          className="w-full shadow-lg shadow-primary/20 sm:w-auto"
        >
          {t("next")}
          <PiArrowRight className="ml-2 size-4" />
        </Button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Step 3: Documents & Privacy                                         */
/* ------------------------------------------------------------------ */

function Step3Documents({
  t,
  privacyAccepted,
  setPrivacyAccepted,
  step3Error,
  isSubmitting,
  onSubmit,
  onBack,
}: {
  t: ReturnType<typeof useTranslations>;
  privacyAccepted: boolean;
  setPrivacyAccepted: (v: boolean) => void;
  step3Error: string;
  isSubmitting: boolean;
  onSubmit: () => void;
  onBack: () => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-extrabold text-foreground">
          {t("step3.title")}
        </h2>
        <p className="mt-1.5 text-muted-foreground">{t("step3.subtitle")}</p>
      </div>

      {/* File Upload Dropzone (placeholder) */}
      <div>
        <Label>{t("step3.upload")}</Label>
        <div className="mt-2 flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/20 bg-muted/30 p-6 transition-colors hover:border-primary/30 hover:bg-muted/50 sm:min-h-50">
          <PiUpload className="size-8 text-muted-foreground/40" />
          <p className="mt-2 text-sm text-muted-foreground">
            {t("step3.dropzone")}
          </p>
          <p className="mt-1 text-xs text-muted-foreground/60">
            {t("step3.uploadHint")}
          </p>
        </div>
      </div>

      {/* Privacy Checkbox */}
      <div className="flex items-start gap-3">
        <Checkbox
          id="privacy"
          checked={privacyAccepted}
          onCheckedChange={(checked) =>
            setPrivacyAccepted(checked === true)
          }
          className="mt-0.5"
        />
        <Label htmlFor="privacy" className="text-sm leading-relaxed">
          {t.rich("step3.privacyRich", {
            link: (chunks) => (
              <Link
                href="/datenschutz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2 hover:text-primary/80"
              >
                {chunks}
              </Link>
            ),
          })}
        </Label>
      </div>

      {/* Terms text */}
      <p className="text-xs text-muted-foreground">{t("step3.termsNote")}</p>

      {step3Error && (
        <p className="text-sm text-destructive">{step3Error}</p>
      )}

      {/* Navigation */}
      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-between">
        <Button
          variant="outline"
          onClick={onBack}
          className="w-full sm:w-auto"
        >
          <PiArrowLeft className="mr-2 size-4" />
          {t("back")}
        </Button>
        <Button
          onClick={onSubmit}
          disabled={isSubmitting}
          className="w-full shadow-lg shadow-primary/20 sm:w-auto"
        >
          {isSubmitting ? t("step3.submitting") : t("step3.submit")}
        </Button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Step 4: Success / Confirmation                                      */
/* ------------------------------------------------------------------ */

function Step4Success({
  t,
}: {
  t: ReturnType<typeof useTranslations>;
}) {
  return (
    <div className="flex flex-col items-center py-12 text-center sm:py-16">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
        className="flex size-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-950/30"
      >
        <PiCheckCircle className="size-10 text-green-600 dark:text-green-400" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mt-6 text-2xl font-bold text-foreground sm:text-3xl"
      >
        {t("success.title")}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mx-auto mt-3 max-w-md text-base text-muted-foreground"
      >
        {t("success.message")}
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
      >
        <Link href="/" className="mt-8 inline-block">
          <Button variant="outline">
            <PiHouse className="mr-2 size-4" />
            {t("success.backHome")}
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
