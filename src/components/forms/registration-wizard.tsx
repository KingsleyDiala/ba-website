"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Link } from "@/i18n/navigation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import {
  PiArrowLeft,
  PiArrowRight,
  PiUpload,
  PiCheckCircle,
  PiHouse,
} from "react-icons/pi";
import { cn } from "@/lib/utils";
import { submitRegistration } from "@/lib/actions";

const branchOptions = [
  { value: "erfurt", label: "Erfurt" },
  { value: "artern", label: "Artern" },
  { value: "soemmerda", label: "Sömmerda" },
  { value: "bad-frankenhausen", label: "Bad Frankenhausen" },
];

const classOptions = [
  { value: "B", label: "Klasse B (PKW)" },
  { value: "B197", label: "Klasse B197 (PKW Automatik)" },
  { value: "BF17", label: "Klasse BF17 (Begleitetes Fahren)" },
  { value: "BE", label: "Klasse BE (PKW + Anhänger)" },
  { value: "A", label: "Klasse A (Motorrad)" },
  { value: "A2", label: "Klasse A2 (Motorrad bis 35 kW)" },
  { value: "A1", label: "Klasse A1 (Leichtkraftrad)" },
  { value: "AM", label: "Klasse AM (Moped)" },
  { value: "C", label: "Klasse C (LKW)" },
  { value: "CE", label: "Klasse CE (LKW + Anhänger)" },
  { value: "C1", label: "Klasse C1 (LKW bis 7,5t)" },
  { value: "D", label: "Klasse D (Bus)" },
  { value: "D1", label: "Klasse D1 (Kleinbus)" },
];

export function RegistrationWizard() {
  const t = useTranslations("registration");
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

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

  type Step2Data = z.infer<typeof step2Schema>;

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
  });

  const progressValue = step === 1 ? 33 : step === 2 ? 66 : 100;

  const stepLabels = [
    t("steps.course"),
    t("steps.personal"),
    t("steps.documents"),
  ];

  const handleStep1Next = () => {
    if (!branch || !licenseClass) {
      setStep1Error(
        !branch ? t("validation.branchRequired") : t("validation.classRequired")
      );
      return;
    }
    setStep1Error("");
    setStep(2);
  };

  const handleStep2Next = handleSubmit(() => {
    setStep(3);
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
        language: "de",
      });

      if (result.success) {
        setIsSuccess(true);
      } else {
        toast.error(result.message || t("validation.emailInvalid"));
      }
    } catch {
      toast.error(t("validation.emailInvalid"));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center py-16 text-center">
        <div className="flex size-20 items-center justify-center rounded-full bg-primary/10">
          <PiCheckCircle className="size-10 text-primary" />
        </div>
        <h2 className="mt-6 text-2xl font-bold text-foreground">
          {t("success.title")}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-base text-muted-foreground">
          {t("success.message")}
        </p>
        <Link href="/" className="mt-8">
          <Button variant="outline">
            <PiHouse className="mr-2 size-4" />
            {t("success.backHome")}
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Progress */}
      <div>
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-foreground">
            {t("progress")}
          </span>
          <span className="text-muted-foreground">{step}/3</span>
        </div>
        <Progress value={progressValue} className="mt-2" />
        <div className="mt-3 flex justify-between">
          {stepLabels.map((label, index) => (
            <span
              key={label}
              className={cn(
                "text-xs",
                index + 1 <= step
                  ? "font-medium text-primary"
                  : "text-muted-foreground"
              )}
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Step 1: Course Selection */}
      {step === 1 && (
        <Card>
          <CardContent className="space-y-6 pt-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                {t("step1.title")}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {t("step1.subtitle")}
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>{t("step1.branch")} *</Label>
                <Select value={branch} onValueChange={(v) => setBranch(v ?? "")}>
                  <SelectTrigger className="h-10 w-full">
                    <SelectValue placeholder={t("step1.branchPlaceholder")} />
                  </SelectTrigger>
                  <SelectContent>
                    {branchOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label>{t("step1.class")} *</Label>
                <Select value={licenseClass} onValueChange={(v) => setLicenseClass(v ?? "")}>
                  <SelectTrigger className="h-10 w-full">
                    <SelectValue placeholder={t("step1.classPlaceholder")} />
                  </SelectTrigger>
                  <SelectContent>
                    {classOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {step1Error && (
              <p className="text-sm text-destructive">{step1Error}</p>
            )}

            <div className="flex justify-end">
              <Button onClick={handleStep1Next}>
                {t("next")}
                <PiArrowRight className="ml-2 size-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Personal Details */}
      {step === 2 && (
        <Card>
          <CardContent className="space-y-6 pt-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                {t("step2.title")}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {t("step2.subtitle")}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="reg-firstName">{t("step2.firstName")} *</Label>
                <Input
                  id="reg-firstName"
                  {...register("firstName", {
                    required: t("validation.firstNameRequired"),
                  })}
                  aria-invalid={!!errors.firstName}
                  className="h-10"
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
                  {...register("lastName", {
                    required: t("validation.lastNameRequired"),
                  })}
                  aria-invalid={!!errors.lastName}
                  className="h-10"
                />
                {errors.lastName && (
                  <p className="text-xs text-destructive">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="reg-email">{t("step2.email")} *</Label>
                <Input
                  id="reg-email"
                  type="email"
                  {...register("email", {
                    required: t("validation.emailRequired"),
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: t("validation.emailInvalid"),
                    },
                  })}
                  aria-invalid={!!errors.email}
                  className="h-10"
                />
                {errors.email && (
                  <p className="text-xs text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="reg-phone">{t("step2.phone")} *</Label>
                <Input
                  id="reg-phone"
                  type="tel"
                  {...register("phone", {
                    required: t("validation.phoneRequired"),
                  })}
                  aria-invalid={!!errors.phone}
                  className="h-10"
                />
                {errors.phone && (
                  <p className="text-xs text-destructive">
                    {errors.phone.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="reg-birthday">{t("step2.birthday")}</Label>
              <Input
                id="reg-birthday"
                type="date"
                {...register("birthday")}
                className="h-10"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="reg-address">{t("step2.address")}</Label>
              <Input
                id="reg-address"
                {...register("address")}
                className="h-10"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="reg-city">{t("step2.city")}</Label>
                <Input
                  id="reg-city"
                  {...register("city")}
                  className="h-10"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="reg-postcode">{t("step2.postcode")}</Label>
                <Input
                  id="reg-postcode"
                  {...register("postcode")}
                  className="h-10"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="reg-message">{t("step2.message")}</Label>
              <Textarea
                id="reg-message"
                rows={3}
                {...register("message")}
              />
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>
                <PiArrowLeft className="mr-2 size-4" />
                {t("back")}
              </Button>
              <Button onClick={handleStep2Next}>
                {t("next")}
                <PiArrowRight className="ml-2 size-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Documents & Confirmation */}
      {step === 3 && (
        <Card>
          <CardContent className="space-y-6 pt-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                {t("step3.title")}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {t("step3.subtitle")}
              </p>
            </div>

            {/* File Upload Dropzone (placeholder) */}
            <div>
              <Label>{t("step3.upload")}</Label>
              <div className="mt-2 flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/20 bg-muted/30 p-6 transition-colors hover:border-primary/30 hover:bg-muted/50">
                <PiUpload className="size-8 text-muted-foreground/40" />
                <p className="mt-2 text-sm text-muted-foreground">
                  {t("step3.dropzone")}
                </p>
                <p className="mt-1 text-xs text-muted-foreground/60">
                  {t("step3.uploadHint")}
                </p>
              </div>
            </div>

            {/* Summary */}
            <div>
              <h3 className="text-base font-semibold text-foreground">
                {t("step3.summary")}
              </h3>
              <div className="mt-3 space-y-2 rounded-lg bg-muted/50 p-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {t("step1.branch")}:
                  </span>
                  <span className="font-medium text-foreground">
                    {branchOptions.find((b) => b.value === branch)?.label}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {t("step1.class")}:
                  </span>
                  <span className="font-medium text-foreground">
                    {classOptions.find((c) => c.value === licenseClass)?.label}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {t("step2.firstName")}:
                  </span>
                  <span className="font-medium text-foreground">
                    {getValues("firstName")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {t("step2.lastName")}:
                  </span>
                  <span className="font-medium text-foreground">
                    {getValues("lastName")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {t("step2.email")}:
                  </span>
                  <span className="font-medium text-foreground">
                    {getValues("email")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {t("step2.phone")}:
                  </span>
                  <span className="font-medium text-foreground">
                    {getValues("phone")}
                  </span>
                </div>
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
              />
              <Label htmlFor="privacy" className="text-sm leading-relaxed">
                {t("step3.privacy")}
              </Label>
            </div>

            {step3Error && (
              <p className="text-sm text-destructive">{step3Error}</p>
            )}

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(2)}>
                <PiArrowLeft className="mr-2 size-4" />
                {t("back")}
              </Button>
              <Button onClick={handleSubmitRegistration} disabled={isSubmitting}>
                {isSubmitting ? t("step3.submitting") : t("step3.submit")}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
