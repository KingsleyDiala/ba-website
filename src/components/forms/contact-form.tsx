"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { motion, AnimatePresence } from "motion/react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  PiPaperPlaneTilt,
  PiCaretDown,
  PiCheck,
  PiCheckCircle,
  PiArrowLeft,
} from "react-icons/pi";
import { cn } from "@/lib/utils";
import { submitContactForm } from "@/lib/actions";

/* ------------------------------------------------------------------ */
/* Custom animated select (accessible)                                 */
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
    setOpen(true);
    const selectedIdx = options.findIndex((o) => o.value === value);
    setFocusedIndex(selectedIdx >= 0 ? selectedIdx : 0);
  }, [options, value]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case "Escape":
        setOpen(false);
        break;
      case "ArrowDown":
        e.preventDefault();
        if (!open) openDropdown();
        else setFocusedIndex((prev) => Math.min(prev + 1, options.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!open) openDropdown();
        else setFocusedIndex((prev) => Math.max(prev - 1, 0));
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
            className="absolute left-0 top-full z-50 mt-1.5 w-full origin-top overflow-hidden rounded-lg border border-border bg-card p-1 shadow-lg"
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
                      transition={{ type: "spring", stiffness: 500, damping: 25 }}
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
/* Success State                                                       */
/* ------------------------------------------------------------------ */

function SuccessState({
  t,
  onReset,
}: {
  t: (key: string) => string;
  onReset: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex flex-col items-center py-8 text-center sm:py-12"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
        className="flex size-16 items-center justify-center rounded-full bg-green-100 sm:size-20 dark:bg-green-950/30"
      >
        <PiCheckCircle className="size-8 text-green-600 sm:size-10 dark:text-green-400" />
      </motion.div>
      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mt-5 text-xl font-bold text-foreground sm:mt-6 sm:text-2xl"
      >
        {t("successTitle")}
      </motion.h3>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground sm:mt-3 sm:text-base"
      >
        {t("successMessage")}
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
      >
        <Button
          variant="outline"
          onClick={onReset}
          className="mt-6 sm:mt-8"
        >
          <PiArrowLeft className="mr-2 size-4" />
          {t("sendAnother")}
        </Button>
      </motion.div>
    </motion.div>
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
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [selectedBranch, setSelectedBranch] = useState<string>("");

  const branchOptions =
    branches && branches.length > 0 ? branches : FALLBACK_BRANCHES;

  const subjectOptions: SelectOption[] = subjects.map((s) => ({
    value: s,
    label: t(`subjects.${s}`),
  }));

  type FormData = {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    message: string;
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const resetForm = () => {
    reset();
    setSelectedSubject("");
    setSelectedBranch("");
    setIsSuccess(false);
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const fullName = `${data.firstName} ${data.lastName}`.trim();
      const response = await submitContactForm({
        name: fullName,
        email: data.email,
        phone: data.phone || undefined,
        message: data.message,
        subject: selectedSubject || undefined,
        branch_id: selectedBranch || undefined,
      });

      if (response.success) {
        setIsSuccess(true);
        reset();
        setSelectedSubject("");
        setSelectedBranch("");
      } else {
        toast.error(response.message || t("error"));
      }
    } catch {
      toast.error(t("error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return <SuccessState t={t} onReset={resetForm} />;
  }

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
            aria-describedby={errors.firstName ? "contact-firstName-error" : undefined}
            className="h-12"
          />
          {errors.firstName && (
            <p id="contact-firstName-error" className="text-xs text-destructive">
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
            aria-describedby={errors.lastName ? "contact-lastName-error" : undefined}
            className="h-12"
          />
          {errors.lastName && (
            <p id="contact-lastName-error" className="text-xs text-destructive">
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
          inputMode="email"
          {...register("email", {
            required: tv("required"),
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: tv("emailInvalid"),
            },
          })}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className="h-12"
        />
        {errors.email && (
          <p id="contact-email-error" className="text-xs text-destructive">{errors.email.message}</p>
        )}
      </div>

      {/* Phone */}
      <div className="space-y-1.5">
        <Label htmlFor="contact-phone">{t("phone")}</Label>
        <Input
          id="contact-phone"
          type="tel"
          inputMode="tel"
          placeholder="+49 123 4567890"
          maxLength={20}
          {...register("phone")}
          aria-describedby={errors.phone ? "contact-phone-error" : undefined}
          className="h-12"
        />
        {errors.phone && (
          <p id="contact-phone-error" className="text-xs text-destructive">{errors.phone.message}</p>
        )}
      </div>

      {/* Subject + Branch — stacked on mobile, side by side on desktop */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>{t("subject")}</Label>
          <AnimatedSelect
            id="contact-subject"
            options={subjectOptions}
            value={selectedSubject}
            onChange={setSelectedSubject}
            placeholder={t("subject")}
          />
        </div>
        <div className="space-y-1.5">
          <Label>{t("branch")}</Label>
          <AnimatedSelect
            id="contact-branch"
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
          aria-describedby={errors.message ? "contact-message-error" : undefined}
        />
        {errors.message && (
          <p id="contact-message-error" className="text-xs text-destructive">{errors.message.message}</p>
        )}
      </div>

      {/* Submit — full width on mobile */}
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
