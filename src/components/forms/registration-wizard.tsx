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
  PiAnchor,
  PiDrone,
  PiTractor,
  PiChalkboardTeacher,
  PiCertificate,
  PiDotsThree,
  PiArrowLeft,
  PiArrowRight,
  PiCheckCircle,
  PiHouse,
  PiCaretDown,
  PiCheck,
  PiMapPin,
  PiShieldCheck,
  PiBookOpen,
  PiDeviceMobile,
  PiClipboardText,
  PiWarning,
  PiUpload,
} from "react-icons/pi";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { cn, formatPrice } from "@/lib/utils";
import { submitRegistration, uploadRegistrationFile } from "@/lib/actions";
import type { CourseDisplay } from "@/lib/course-mapper";
import {
  DocumentUploadField,
  type UploadedFile,
} from "@/components/forms/document-upload-field";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type BranchOption = { value: string; label: string };

type Step2FormData = {
  salutation: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  email: string;
  phone: string;
  birthday: string;
  placeOfBirth: string;
  address: string;
  city: string;
  postcode: string;
  country: string;
  guardianName?: string;
  guardianPhone?: string;
  guardianEmail?: string;
  guardianRelationship?: string;
  message?: string;
};

type DocumentIds = {
  id_card: UploadedFile | null;
  eye_test: UploadedFile | null;
  first_aid: UploadedFile | null;
  biometric_photo: UploadedFile | null;
  current_license: UploadedFile | null;
  medical_exam: UploadedFile | null;
  group2_eye_test: UploadedFile | null;
  training_record: UploadedFile | null;
};

/** Classes that require medical exam + Group 2 eye test */
const TRUCK_BUS_CLASSES = ["C", "C1", "CE", "C1E", "D", "D1", "DE", "D1E"];

/** Get list of missing document labels based on issue type and class */
function getMissingDocLabels(
  documents: DocumentIds,
  issueType: string,
  licenseClass: string,
  t: (key: string) => string
): string[] {
  const missing: string[] = [];
  const isTruckBus = TRUCK_BUS_CLASSES.includes(licenseClass);

  // Always relevant
  if (!documents.id_card) missing.push(t("step3.idCard"));
  if (!documents.eye_test) missing.push(t("step3.eyeTest"));
  if (!documents.first_aid) missing.push(t("step3.firstAid"));
  if (!documents.biometric_photo) missing.push(t("step3.biometricPhoto"));

  // Conditional by issue type
  if (issueType === "EXTENSION" && !documents.current_license) {
    missing.push(t("step3.currentLicense"));
  }
  if (issueType === "SCHOOL_TRANSFER" && !documents.training_record) {
    missing.push(t("step3.trainingRecord"));
  }

  // Conditional by class
  if (isTruckBus) {
    if (!documents.medical_exam) missing.push(t("step3.medicalExam"));
    if (!documents.group2_eye_test) missing.push(t("step3.group2EyeTest"));
  }

  return missing;
}


const LANGUAGE_OPTIONS = [
  { value: "DE", label: "Deutsch" },
  { value: "EN", label: "English" },
  { value: "TR", label: "Türkçe" },
  { value: "AR", label: "العربية" },
  { value: "RU", label: "Русский" },
  { value: "UK", label: "Українська" },
  { value: "FR", label: "Français" },
  { value: "PL", label: "Polski" },
  { value: "RO", label: "Română" },
];

function calculateAge(birthday: string): number {
  const [year, month, day] = birthday.split("-").map(Number);
  if (!year || !month || !day) return 99;
  const today = new Date();
  const birthDate = new Date(year, month - 1, day);
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
  return age;
}

interface RegistrationWizardProps {
  branches?: BranchOption[];
  courses?: CourseDisplay[];
  /** Pre-select a license class (classId from query param) */
  initialClass?: string;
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
  boat: PiAnchor,
  drone: PiDrone,
  tractor: PiTractor,
  seminar: PiChalkboardTeacher,
  qualification: PiCertificate,
  other: PiDotsThree,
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
  id,
}: {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  id?: string;
}) {
  const [open, setOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);
  const listboxId = id ? `${id}-listbox` : undefined;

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

  const openDropdown = useCallback(() => {
    const selectedIdx = options.findIndex((o) => o.value === value);
    setFocusedIndex(selectedIdx >= 0 ? selectedIdx : 0);
    setOpen(true);
  }, [options, value]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case "Escape":
        setOpen(false);
        break;
      case "ArrowDown":
        e.preventDefault();
        if (!open) {
          openDropdown();
        } else {
          setFocusedIndex((prev) => Math.min(prev + 1, options.length - 1));
        }
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!open) {
          openDropdown();
        } else {
          setFocusedIndex((prev) => Math.max(prev - 1, 0));
        }
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (open && focusedIndex >= 0) {
          onChange(options[focusedIndex].value);
          setOpen(false);
        } else {
          openDropdown();
        }
        break;
      case "Home":
        if (open) {
          e.preventDefault();
          setFocusedIndex(0);
        }
        break;
      case "End":
        if (open) {
          e.preventDefault();
          setFocusedIndex(options.length - 1);
        }
        break;
    }
  };

  const focusedOptionId = focusedIndex >= 0 && listboxId ? `${listboxId}-option-${focusedIndex}` : undefined;

  return (
    <div ref={ref} className="relative" onKeyDown={handleKeyDown}>
      <motion.button
        type="button"
        id={id}
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={open ? listboxId : undefined}
        aria-activedescendant={open ? focusedOptionId : undefined}
        onClick={() => (open ? setOpen(false) : openDropdown())}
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
          aria-hidden="true"
        >
          <PiCaretDown className="size-4 text-muted-foreground" />
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={listboxId}
            role="listbox"
            aria-label={placeholder}
            initial={{ opacity: 0, y: -4, scaleY: 0.96 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -4, scaleY: 0.96 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute left-0 top-full z-50 mt-1.5 max-h-60 w-full origin-top overflow-auto rounded-lg border border-border bg-card p-1 shadow-lg"
          >
            {options.map((option, index) => {
              const isActive = value === option.value;
              const isFocused = focusedIndex === index;
              return (
                <motion.button
                  key={option.value}
                  id={listboxId ? `${listboxId}-option-${index}` : undefined}
                  type="button"
                  role="option"
                  aria-selected={isActive}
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
                      : "text-foreground hover:bg-accent",
                    isFocused && "ring-2 ring-primary/50"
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
                      aria-hidden="true"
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

/* eslint-disable react-hooks/static-components -- Icon from getClassIcon is a stable ref */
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
            {course.baseFee > 0 ? formatPrice(course.baseFee) : "\u2014"}
          </span>
        </div>
      </div>
    </motion.label>
  );
}

/* ------------------------------------------------------------------ */
/* Sidebar                                                             */
/* ------------------------------------------------------------------ */

/* eslint-disable react-hooks/static-components -- ClassIcon from getClassIcon is a stable ref */
function Sidebar({
  selectedClass,
  selectedBranch,
  branches,
  isSuccess,
  t,
}: {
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
                  ? formatPrice(selectedClass.baseFee)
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
                  ? formatPrice(selectedClass.baseFee)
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
  initialClass,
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

  // Pre-select license class if passed via query param and valid
  const validInitialClass =
    initialClass && courses.some((c) => c.classId === initialClass)
      ? initialClass
      : "";

  // Step 1 state
  const [branch, setBranch] = useState("");
  const [licenseClass, setLicenseClass] = useState(validInitialClass);
  const [issueType, setIssueType] = useState("");
  const [step1Error, setStep1Error] = useState("");

  // Step 3 state
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [step3Error, setStep3Error] = useState("");
  const [showMissingDocsModal, setShowMissingDocsModal] = useState(false);
  const [missingDocLabels, setMissingDocLabels] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(["DE"]);
  const [documents, setDocuments] = useState<DocumentIds>({
    id_card: null,
    eye_test: null,
    first_aid: null,
    biometric_photo: null,
    current_license: null,
    medical_exam: null,
    group2_eye_test: null,
    training_record: null,
  });

  // Step 2 form
  const step2Schema = z.object({
    salutation: z.string().min(1, t("validation.salutationRequired")),
    firstName: z.string().min(1, t("validation.firstNameRequired")),
    lastName: z.string().min(1, t("validation.lastNameRequired")),
    middleName: z.string().optional(),
    email: z
      .string()
      .min(1, t("validation.emailRequired"))
      .email(t("validation.emailInvalid")),
    phone: z
      .string()
      .min(1, t("validation.phoneRequired"))
      .regex(/^[+\d\s\-/()]{6,20}$/, t("validation.phoneInvalid")),
    birthday: z.string().min(1, t("validation.birthdayRequired")),
    placeOfBirth: z.string().min(1, t("validation.placeOfBirthRequired")),
    address: z.string().min(1, t("validation.addressRequired")),
    city: z.string().min(1, t("validation.cityRequired")),
    postcode: z
      .string()
      .min(1, t("validation.postcodeRequired"))
      .regex(/^\d{4,5}$/, t("validation.postcodeInvalid")),
    country: z.string().min(1, t("validation.countryRequired")),
    guardianName: z.string().optional(),
    guardianPhone: z.string().regex(/^[+\d\s\-/()]{6,20}$/, t("validation.phoneInvalid")).optional().or(z.literal("")),
    guardianEmail: z.string().email(t("validation.emailInvalid")).optional().or(z.literal("")),
    guardianRelationship: z.string().optional(),
    message: z.string().optional(),
  }).superRefine((data, ctx) => {
    const isMinor = data.birthday && calculateAge(data.birthday) < 18;
    if (isMinor) {
      if (!data.guardianName) {
        ctx.addIssue({ code: "custom", path: ["guardianName"], message: t("validation.guardianNameRequired") });
      }
      if (!data.guardianPhone) {
        ctx.addIssue({ code: "custom", path: ["guardianPhone"], message: t("validation.guardianPhoneRequired") });
      }
      if (!data.guardianRelationship) {
        ctx.addIssue({ code: "custom", path: ["guardianRelationship"], message: t("validation.guardianRelationshipRequired") });
      }
    }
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
    defaultValues: {
      salutation: "",
      firstName: "",
      lastName: "",
      middleName: "",
      email: "",
      phone: "",
      birthday: "",
      placeOfBirth: "",
      address: "",
      city: "",
      postcode: "",
      country: "Deutschland",
      guardianName: "",
      guardianPhone: "",
      guardianEmail: "",
      guardianRelationship: "",
      message: "",
    },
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
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    []
  );

  const goBack = useCallback(
    (prevStep: number) => {
      setDirection(-1);
      setStep(prevStep);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    []
  );

  const handleStep1Next = () => {
    if (!branch || !licenseClass || !issueType) {
      setStep1Error(
        !branch
          ? t("validation.branchRequired")
          : !licenseClass
            ? t("validation.classRequired")
            : t("validation.issueTypeRequired")
      );
      return;
    }
    setStep1Error("");
    goForward(2);
  };

  const handleStep2Next = handleSubmit(() => {
    goForward(3);
  });

  const handleSubmitClick = () => {
    // Validate step 3 requirements
    if (!privacyAccepted) {
      setStep3Error(t("validation.privacyRequired"));
      return;
    }
    if (selectedLanguages.length === 0) {
      setStep3Error(t("validation.languagesRequired"));
      return;
    }
    setStep3Error("");

    // Check for missing docs
    const missing = getMissingDocLabels(documents, issueType, licenseClass, t);
    if (missing.length > 0) {
      setMissingDocLabels(missing);
      setShowMissingDocsModal(true);
      return;
    }

    // All docs present — submit directly
    handleSubmitRegistration();
  };

  const handleSubmitRegistration = async () => {
    setShowMissingDocsModal(false);
    setIsSubmitting(true);

    const formData = getValues();

    try {
      const result = await submitRegistration({
        salutation: formData.salutation,
        first_name: formData.firstName,
        last_name: formData.lastName,
        middle_name: formData.middleName || undefined,
        email: formData.email,
        phone: formData.phone,
        birthday: formData.birthday,
        place_of_birth: formData.placeOfBirth,
        address: formData.address,
        city: formData.city,
        postcode: formData.postcode,
        country: formData.country,
        languages: selectedLanguages,
        document_ids: {
          id_card: documents.id_card?.file_id,
          eye_test: documents.eye_test?.file_id,
          first_aid: documents.first_aid?.file_id,
          biometric_photo: documents.biometric_photo?.file_id,
          current_license: documents.current_license?.file_id,
          medical_exam: documents.medical_exam?.file_id,
          group2_eye_test: documents.group2_eye_test?.file_id,
          training_record: documents.training_record?.file_id,
        },
        class_id: licenseClass || undefined,
        branch_id: branch || undefined,
        issue_type: issueType || undefined,
        guardian_name: formData.guardianName || undefined,
        guardian_phone: formData.guardianPhone || undefined,
        guardian_email: formData.guardianEmail || undefined,
        guardian_relationship: formData.guardianRelationship || undefined,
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
                issueType={issueType}
                setIssueType={setIssueType}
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
                selectedLanguages={selectedLanguages}
                setSelectedLanguages={setSelectedLanguages}
                documents={documents}
                setDocuments={setDocuments}
                step3Error={step3Error}
                isSubmitting={isSubmitting}
                issueType={issueType}
                licenseClass={licenseClass}
                showMissingDocsModal={showMissingDocsModal}
                setShowMissingDocsModal={setShowMissingDocsModal}
                missingDocLabels={missingDocLabels}
                onSubmit={handleSubmitClick}
                onConfirmSubmit={handleSubmitRegistration}
                onBack={() => goBack(2)}
              />
            )}

            {step === 4 && <Step4Success t={t} />}
          </StepTransition>
        </div>

        {/* Sidebar */}
        <Sidebar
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
  boat: { icon: PiAnchor, labelKey: "step1.filterBoat" },
  drone: { icon: PiDrone, labelKey: "step1.filterDrone" },
  tractor: { icon: PiTractor, labelKey: "step1.filterTractor" },
  seminar: { icon: PiChalkboardTeacher, labelKey: "step1.filterSeminar" },
  qualification: { icon: PiCertificate, labelKey: "step1.filterQualification" },
  other: { icon: PiDotsThree, labelKey: "step1.filterOther" },
};

function Step1CourseSelection({
  t,
  branch,
  setBranch,
  licenseClass,
  setLicenseClass,
  issueType,
  setIssueType,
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
  issueType: string;
  setIssueType: (v: string) => void;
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
          id="reg-branch"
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

      {/* Issue Type (optional) */}
      <div className="space-y-1.5">
        <Label>{t("step1.issueType")}</Label>
        <AnimatedSelect
          id="reg-issueType"
          options={[
            { value: "FIRST_ISSUE", label: t("step1.issueTypeFirstIssue") },
            { value: "EXTENSION", label: t("step1.issueTypeExtension") },
            { value: "SCHOOL_TRANSFER", label: t("step1.issueTypeSchoolTransfer") },
            { value: "OTHER", label: t("step1.issueTypeOther") },
          ]}
          value={issueType}
          onChange={setIssueType}
          placeholder={t("step1.issueTypePlaceholder")}
        />
        <p className="text-xs text-muted-foreground">{t("step1.issueTypeHint")}</p>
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
  const birthday = watch("birthday") || "";
  const isMinor = birthday ? calculateAge(birthday) < 18 : false;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-foreground sm:text-3xl">
          {t("step2.title")}
        </h2>
        <p className="mt-1.5 text-muted-foreground">{t("step2.subtitle")}</p>
        <p className="mt-1 text-xs text-muted-foreground/70">{t("step2.requiredNote")}</p>
      </div>

      {/* Salutation */}
      <div className="space-y-1.5">
        <Label>{t("step2.salutation")} *</Label>
        <AnimatedSelect
          id="reg-salutation"
          options={[
            { value: "Herr", label: t("step2.salutationMr") },
            { value: "Frau", label: t("step2.salutationMs") },
          ]}
          value={watch("salutation") || ""}
          onChange={(v) => setValue("salutation", v)}
          placeholder={t("step2.salutationPlaceholder")}
        />
        {errors.salutation && (
          <p id="reg-salutation-error" className="text-xs text-destructive">{errors.salutation.message}</p>
        )}
      </div>

      {/* First Name + Last Name */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="reg-firstName">{t("step2.firstName")} *</Label>
          <Input
            id="reg-firstName"
            {...register("firstName")}
            aria-invalid={!!errors.firstName}
            aria-describedby={errors.firstName ? "reg-firstName-error" : undefined}
            className="h-12"
          />
          {errors.firstName && (
            <p id="reg-firstName-error" className="text-xs text-destructive">{errors.firstName.message}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="reg-lastName">{t("step2.lastName")} *</Label>
          <Input
            id="reg-lastName"
            {...register("lastName")}
            aria-invalid={!!errors.lastName}
            aria-describedby={errors.lastName ? "reg-lastName-error" : undefined}
            className="h-12"
          />
          {errors.lastName && (
            <p id="reg-lastName-error" className="text-xs text-destructive">{errors.lastName.message}</p>
          )}
        </div>
      </div>

      {/* Middle Name */}
      <div className="space-y-1.5">
        <Label htmlFor="reg-middleName">{t("step2.middleName")}</Label>
        <Input
          id="reg-middleName"
          {...register("middleName")}
          className="h-12"
        />
        <p className="text-xs text-muted-foreground">{t("step2.middleNameHint")}</p>
      </div>

      {/* Email */}
      <div className="space-y-1.5">
        <Label htmlFor="reg-email">{t("step2.email")} *</Label>
        <Input
          id="reg-email"
          type="email"
          {...register("email")}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "reg-email-error" : undefined}
          className="h-12"
        />
        {errors.email && (
          <p id="reg-email-error" className="text-xs text-destructive">{errors.email.message}</p>
        )}
      </div>

      {/* Phone */}
      <div className="space-y-1.5">
        <Label htmlFor="reg-phone">{t("step2.phone")} *</Label>
        <Input
          id="reg-phone"
          type="tel"
          inputMode="tel"
          placeholder="+49 123 4567890"
          maxLength={20}
          {...register("phone")}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "reg-phone-error" : undefined}
          className="h-12"
        />
        {errors.phone && (
          <p id="reg-phone-error" className="text-xs text-destructive">{errors.phone.message}</p>
        )}
      </div>

      {/* Birthday + Place of Birth */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="reg-birthday">{t("step2.birthday")} *</Label>
          <DatePicker
            id="reg-birthday"
            value={birthday}
            onChange={(val) => setValue("birthday", val)}
            placeholder="TT.MM.JJJJ"
            maxDate={new Date().toISOString().split("T")[0]}
            error={errors.birthday?.message}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="reg-placeOfBirth">{t("step2.placeOfBirth")} *</Label>
          <Input
            id="reg-placeOfBirth"
            {...register("placeOfBirth")}
            aria-invalid={!!errors.placeOfBirth}
            aria-describedby={errors.placeOfBirth ? "reg-placeOfBirth-error" : undefined}
            className="h-12"
          />
          {errors.placeOfBirth && (
            <p id="reg-placeOfBirth-error" className="text-xs text-destructive">{errors.placeOfBirth.message}</p>
          )}
        </div>
      </div>

      {/* Address Section */}
      <div className="space-y-4 border-t border-border pt-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
          {t("step2.addressSection")}
        </h3>

        {/* Address */}
        <div className="space-y-1.5">
          <Label htmlFor="reg-address">{t("step2.address")} *</Label>
          <Input
            id="reg-address"
            {...register("address")}
            aria-invalid={!!errors.address}
            aria-describedby={errors.address ? "reg-address-error" : undefined}
            className="h-12"
          />
          {errors.address && (
            <p id="reg-address-error" className="text-xs text-destructive">{errors.address.message}</p>
          )}
        </div>

        {/* City + Postcode */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="reg-city">{t("step2.city")} *</Label>
            <Input
              id="reg-city"
              {...register("city")}
              aria-invalid={!!errors.city}
              aria-describedby={errors.city ? "reg-city-error" : undefined}
              className="h-12"
            />
            {errors.city && (
              <p id="reg-city-error" className="text-xs text-destructive">{errors.city.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="reg-postcode">{t("step2.postcode")} *</Label>
            <Input
              id="reg-postcode"
              inputMode="numeric"
              placeholder="z.B. 99084"
              maxLength={5}
              {...register("postcode")}
              aria-invalid={!!errors.postcode}
              aria-describedby={errors.postcode ? "reg-postcode-error" : undefined}
              className="h-12"
            />
            {errors.postcode && (
              <p id="reg-postcode-error" className="text-xs text-destructive">{errors.postcode.message}</p>
            )}
          </div>
        </div>

        {/* Country */}
        <div className="space-y-1.5">
          <Label htmlFor="reg-country">{t("step2.country")} *</Label>
          <Input
            id="reg-country"
            {...register("country")}
            aria-invalid={!!errors.country}
            aria-describedby={errors.country ? "reg-country-error" : undefined}
            className="h-12"
          />
          {errors.country && (
            <p id="reg-country-error" className="text-xs text-destructive">{errors.country.message}</p>
          )}
        </div>
      </div>

      {/* Guardian Section (conditional for minors) */}
      <AnimatePresence>
        {isMinor && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="space-y-4 rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/30">
              <div>
                <h3 className="text-sm font-bold text-amber-900 dark:text-amber-100">
                  {t("step2.guardianSection")}
                </h3>
                <p className="mt-1 text-xs text-amber-700 dark:text-amber-300">
                  {t("step2.guardianInfo")}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="reg-guardianName">{t("step2.guardianName")} *</Label>
                  <Input
                    id="reg-guardianName"
                    {...register("guardianName")}
                    aria-invalid={!!errors.guardianName}
                    aria-describedby={errors.guardianName ? "reg-guardianName-error" : undefined}
                    className="h-12 border-amber-200 bg-background dark:border-amber-900"
                  />
                  {errors.guardianName && (
                    <p id="reg-guardianName-error" className="text-xs text-destructive">{errors.guardianName.message}</p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="reg-guardianPhone">{t("step2.guardianPhone")} *</Label>
                  <Input
                    id="reg-guardianPhone"
                    type="tel"
                    inputMode="tel"
                    placeholder="+49 123 4567890"
                    maxLength={20}
                    {...register("guardianPhone")}
                    aria-invalid={!!errors.guardianPhone}
                    aria-describedby={errors.guardianPhone ? "reg-guardianPhone-error" : undefined}
                    className="h-12 border-amber-200 bg-background dark:border-amber-900"
                  />
                  {errors.guardianPhone && (
                    <p id="reg-guardianPhone-error" className="text-xs text-destructive">{errors.guardianPhone.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>{t("step2.guardianRelationship")} *</Label>
                <AnimatedSelect
                  id="reg-guardianRelationship"
                  options={[
                    { value: "Mutter", label: t("step2.guardianRelationshipMother") },
                    { value: "Vater", label: t("step2.guardianRelationshipFather") },
                    { value: "Sorgeberechtigte/r", label: t("step2.guardianRelationshipLegalGuardian") },
                    { value: "Sonstige", label: t("step2.guardianRelationshipOther") },
                  ]}
                  value={watch("guardianRelationship") || ""}
                  onChange={(v) => setValue("guardianRelationship", v)}
                  placeholder={t("step2.guardianRelationshipPlaceholder")}
                />
                {errors.guardianRelationship && (
                  <p id="reg-guardianRelationship-error" className="text-xs text-destructive">{errors.guardianRelationship.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="reg-guardianEmail">{t("step2.guardianEmail")}</Label>
                <Input
                  id="reg-guardianEmail"
                  type="email"
                  {...register("guardianEmail")}
                  aria-invalid={!!errors.guardianEmail}
                  aria-describedby={errors.guardianEmail ? "reg-guardianEmail-error" : undefined}
                  className="h-12 border-amber-200 bg-background dark:border-amber-900"
                />
                {errors.guardianEmail && (
                  <p id="reg-guardianEmail-error" className="text-xs text-destructive">{errors.guardianEmail.message}</p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
  selectedLanguages,
  setSelectedLanguages,
  documents,
  setDocuments,
  step3Error,
  isSubmitting,
  issueType,
  licenseClass,
  showMissingDocsModal,
  setShowMissingDocsModal,
  missingDocLabels,
  onSubmit,
  onConfirmSubmit,
  onBack,
}: {
  t: ReturnType<typeof useTranslations>;
  privacyAccepted: boolean;
  setPrivacyAccepted: (v: boolean) => void;
  selectedLanguages: string[];
  setSelectedLanguages: (v: string[]) => void;
  documents: DocumentIds;
  setDocuments: (v: DocumentIds) => void;
  step3Error: string;
  isSubmitting: boolean;
  issueType: string;
  licenseClass: string;
  showMissingDocsModal: boolean;
  setShowMissingDocsModal: (v: boolean) => void;
  missingDocLabels: string[];
  onSubmit: () => void;
  onConfirmSubmit: () => void;
  onBack: () => void;
}) {
  const uploadT = {
    dropzone: t("step3.uploadDropzone"),
    uploading: t("step3.uploading"),
    uploadError: t("step3.uploadError"),
    fileTooLarge: t("step3.fileTooLarge"),
    invalidType: t("step3.invalidFileType"),
    remove: t("step3.removeFile"),
  };

  const isExtension = issueType === "EXTENSION";
  const isSchoolTransfer = issueType === "SCHOOL_TRANSFER";
  const isTruckBus = TRUCK_BUS_CLASSES.includes(licenseClass);

  const toggleLanguage = (code: string, checked: boolean) => {
    if (checked) {
      setSelectedLanguages([...selectedLanguages, code]);
    } else {
      setSelectedLanguages(selectedLanguages.filter((l) => l !== code));
    }
  };

  const updateDocument = (key: keyof DocumentIds, file: UploadedFile | null) => {
    setDocuments({ ...documents, [key]: file });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-foreground sm:text-3xl">
          {t("step3.title")}
        </h2>
        <p className="mt-1.5 text-muted-foreground">{t("step3.subtitle")}</p>
      </div>

      {/* Info banner — docs are optional, school will request them */}
      <div className="flex items-start gap-3 rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950/30">
        <PiUpload className="mt-0.5 size-5 shrink-0 text-blue-600 dark:text-blue-400" />
        <div>
          <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
            {t("step3.docsOptionalTitle")}
          </p>
          <p className="mt-1 text-xs text-blue-700 dark:text-blue-300">
            {t("step3.docsOptionalHint")}
          </p>
        </div>
      </div>

      {/* Document Uploads */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
          {t("step3.documentsSection")}
        </h3>

        {/* Current license — shown for EXTENSION */}
        {isExtension && (
          <DocumentUploadField
            label={t("step3.currentLicense")}
            hint={t("step3.currentLicenseHint")}
            value={documents.current_license}
            onUploaded={(file) => updateDocument("current_license", file)}
            onRemove={() => updateDocument("current_license", null)}
            uploadFn={uploadRegistrationFile}
            t={uploadT}
          />
        )}

        {/* Training record — shown for SCHOOL_TRANSFER */}
        {isSchoolTransfer && (
          <DocumentUploadField
            label={t("step3.trainingRecord")}
            hint={t("step3.trainingRecordHint")}
            value={documents.training_record}
            onUploaded={(file) => updateDocument("training_record", file)}
            onRemove={() => updateDocument("training_record", null)}
            uploadFn={uploadRegistrationFile}
            t={uploadT}
          />
        )}

        <DocumentUploadField
          label={t("step3.idCard")}
          hint={t("step3.idCardHint")}
          value={documents.id_card}
          onUploaded={(file) => updateDocument("id_card", file)}
          onRemove={() => updateDocument("id_card", null)}
          uploadFn={uploadRegistrationFile}
          t={uploadT}
        />

        <DocumentUploadField
          label={t("step3.eyeTest")}
          hint={isTruckBus ? t("step3.eyeTestHintGroup2") : t("step3.eyeTestHint")}
          value={documents.eye_test}
          onUploaded={(file) => updateDocument("eye_test", file)}
          onRemove={() => updateDocument("eye_test", null)}
          uploadFn={uploadRegistrationFile}
          t={uploadT}
        />

        <DocumentUploadField
          label={t("step3.firstAid")}
          hint={t("step3.firstAidHint")}
          value={documents.first_aid}
          onUploaded={(file) => updateDocument("first_aid", file)}
          onRemove={() => updateDocument("first_aid", null)}
          uploadFn={uploadRegistrationFile}
          t={uploadT}
        />

        <DocumentUploadField
          label={t("step3.biometricPhoto")}
          hint={t("step3.biometricPhotoHint")}
          accept="image/*"
          maxSize={5 * 1024 * 1024}
          value={documents.biometric_photo}
          onUploaded={(file) => updateDocument("biometric_photo", file)}
          onRemove={() => updateDocument("biometric_photo", null)}
          uploadFn={uploadRegistrationFile}
          t={uploadT}
        />

        {/* Medical exam + Group 2 eye test — shown for truck/bus classes */}
        {isTruckBus && (
          <>
            <DocumentUploadField
              label={t("step3.medicalExam")}
              hint={t("step3.medicalExamHint")}
              value={documents.medical_exam}
              onUploaded={(file) => updateDocument("medical_exam", file)}
              onRemove={() => updateDocument("medical_exam", null)}
              uploadFn={uploadRegistrationFile}
              t={uploadT}
            />
            <DocumentUploadField
              label={t("step3.group2EyeTest")}
              hint={t("step3.group2EyeTestHint")}
              value={documents.group2_eye_test}
              onUploaded={(file) => updateDocument("group2_eye_test", file)}
              onRemove={() => updateDocument("group2_eye_test", null)}
              uploadFn={uploadRegistrationFile}
              t={uploadT}
            />
          </>
        )}
      </div>

      {/* Languages */}
      <div className="space-y-3 border-t border-border pt-4">
        <div>
          <Label className="mb-1 block">{t("step3.languagesSection")} *</Label>
          <p className="text-xs text-muted-foreground">{t("step3.languagesHint")}</p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {LANGUAGE_OPTIONS.map((lang) => (
            <label
              key={lang.value}
              className={cn(
                "flex cursor-pointer items-center gap-2.5 rounded-lg border p-3 transition-colors",
                selectedLanguages.includes(lang.value)
                  ? "border-primary/50 bg-primary/5"
                  : "border-border hover:border-primary/30"
              )}
            >
              <Checkbox
                checked={selectedLanguages.includes(lang.value)}
                onCheckedChange={(checked) => toggleLanguage(lang.value, checked === true)}
              />
              <span className="text-sm text-foreground">{lang.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Privacy Checkbox */}
      <div className="flex items-start gap-3 border-t border-border pt-4">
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

      {/* Missing documents confirmation modal */}
      <Dialog open={showMissingDocsModal} onOpenChange={setShowMissingDocsModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-950/30">
              <PiWarning className="size-6 text-amber-600 dark:text-amber-400" />
            </div>
            <DialogTitle className="text-center">
              {t("step3.missingDocsModalTitle")}
            </DialogTitle>
            <DialogDescription className="text-center">
              {t("step3.missingDocsModalDescription")}
            </DialogDescription>
          </DialogHeader>

          <ul className="space-y-1.5 rounded-lg border border-border bg-muted/50 p-3">
            {missingDocLabels.map((label) => (
              <li key={label} className="flex items-center gap-2 text-sm text-foreground">
                <span className="size-1.5 shrink-0 rounded-full bg-amber-500" />
                {label}
              </li>
            ))}
          </ul>

          <p className="text-xs text-muted-foreground">
            {t("step3.missingDocsModalNote")}
          </p>

          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              {t("step3.missingDocsModalCancel")}
            </DialogClose>
            <Button
              onClick={onConfirmSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? t("step3.submitting") : t("step3.missingDocsModalSubmit")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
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
