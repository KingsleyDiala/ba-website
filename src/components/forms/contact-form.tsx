"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { motion, AnimatePresence } from "motion/react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { PiPaperPlaneTilt, PiCaretDown, PiCheck } from "react-icons/pi";
import { cn } from "@/lib/utils";
import { submitContactForm } from "@/lib/actions";

/* ------------------------------------------------------------------ */
/* Custom animated select                                              */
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
            ? "border-primary ring-1 ring-primary/20"
            : "border-input hover:border-primary/40",
          selected ? "text-foreground" : "text-muted-foreground"
        )}
        whileTap={{ scale: 0.995 }}
      >
        <span className="truncate">{selected ? selected.label : placeholder}</span>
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
            className="absolute left-0 top-full z-50 mt-1.5 w-full origin-top overflow-hidden rounded-lg border border-border bg-card p-1 shadow-lg"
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
                      transition={{ type: "spring", stiffness: 500, damping: 25 }}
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
/* Contact Form                                                        */
/* ------------------------------------------------------------------ */

const subjects = [
  "general",
  "registration",
  "pricing",
  "lesson",
  "other",
] as const;

const FALLBACK_BRANCHES = [
  { value: "erfurt", label: "Erfurt" },
  { value: "artern", label: "Artern" },
  { value: "soemmerda", label: "Soemmerda" },
  { value: "bad-frankenhausen", label: "Bad Frankenhausen" },
];

export function ContactForm({
  branches,
}: {
  branches?: { value: string; label: string }[];
}) {
  const t = useTranslations("contact.form");
  const tv = useTranslations("validation");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [selectedBranch, setSelectedBranch] = useState<string>("");

  const branchOptions =
    branches && branches.length > 0 ? branches : FALLBACK_BRANCHES;

  const subjectOptions: SelectOption[] = subjects.map((s) => ({
    value: s,
    label: t(`subjects.${s}`),
  }));

  const schema = z.object({
    firstName: z.string().min(1, tv("firstNameRequired")),
    lastName: z.string().min(1, tv("lastNameRequired")),
    email: z.string().min(1, tv("required")).email(tv("emailInvalid")),
    phone: z.string().optional(),
    message: z.string().min(1, tv("messageRequired")),
  });

  type FormData = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    const result = schema.safeParse(data);
    if (!result.success) return;

    setIsSubmitting(true);
    try {
      const fullName = `${data.firstName} ${data.lastName}`.trim();
      const result2 = await submitContactForm({
        name: fullName,
        email: data.email,
        phone: data.phone,
        message: data.message,
        subject: selectedSubject || undefined,
        branch_id: selectedBranch || undefined,
      });

      if (result2.success) {
        toast.success(result2.message || t("success"));
        reset();
        setSelectedSubject("");
        setSelectedBranch("");
      } else {
        toast.error(result2.message || t("error"));
      }
    } catch {
      toast.error(t("error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
      {/* First Name + Last Name */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="contact-firstName">{t("firstName")} *</Label>
          <Input
            id="contact-firstName"
            {...register("firstName", { required: tv("firstNameRequired") })}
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
          <Label htmlFor="contact-lastName">{t("lastName")} *</Label>
          <Input
            id="contact-lastName"
            {...register("lastName", { required: tv("lastNameRequired") })}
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
        <Label htmlFor="contact-email">{t("email")} *</Label>
        <Input
          id="contact-email"
          type="email"
          {...register("email", {
            required: tv("required"),
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: tv("emailInvalid"),
            },
          })}
          aria-invalid={!!errors.email}
          className="h-12"
        />
        {errors.email && (
          <p className="text-xs text-destructive">{errors.email.message}</p>
        )}
      </div>

      {/* Phone */}
      <div className="space-y-1.5">
        <Label htmlFor="contact-phone">{t("phone")}</Label>
        <Input
          id="contact-phone"
          type="tel"
          {...register("phone")}
          className="h-12"
        />
      </div>

      {/* Subject + Branch in a row on desktop */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>{t("subject")}</Label>
          <AnimatedSelect
            options={subjectOptions}
            value={selectedSubject}
            onChange={setSelectedSubject}
            placeholder={t("subject")}
          />
        </div>
        <div className="space-y-1.5">
          <Label>{t("branch")}</Label>
          <AnimatedSelect
            options={branchOptions}
            value={selectedBranch}
            onChange={setSelectedBranch}
            placeholder={t("branch")}
          />
        </div>
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <Label htmlFor="contact-message">{t("message")} *</Label>
        <Textarea
          id="contact-message"
          rows={5}
          {...register("message", { required: tv("messageRequired") })}
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <p className="text-xs text-destructive">{errors.message.message}</p>
        )}
      </div>

      {/* Submit */}
      <Button
        type="submit"
        size="lg"
        className="w-full shadow-lg shadow-primary/20 sm:w-auto"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          t("sending")
        ) : (
          <>
            <PiPaperPlaneTilt className="mr-2 size-4" />
            {t("submit")}
          </>
        )}
      </Button>
    </form>
  );
}
