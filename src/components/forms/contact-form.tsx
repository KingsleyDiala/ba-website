"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

const subjects = [
  "general",
  "registration",
  "pricing",
  "lesson",
  "other",
] as const;

const branches = [
  { value: "erfurt", label: "Erfurt" },
  { value: "artern", label: "Artern" },
  { value: "soemmerda", label: "Sömmerda" },
  { value: "bad-frankenhausen", label: "Bad Frankenhausen" },
];

export function ContactForm() {
  const t = useTranslations("contact.form");
  const tv = useTranslations("validation");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [selectedBranch, setSelectedBranch] = useState<string>("");

  const schema = z.object({
    name: z.string().min(1, tv("nameRequired")),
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
      const res = await fetch(`${API_BASE}/website/public/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          subject: selectedSubject,
          branch: selectedBranch,
        }),
      });

      if (res.ok) {
        toast.success(t("success"));
        reset();
        setSelectedSubject("");
        setSelectedBranch("");
      } else {
        toast.error(t("error"));
      }
    } catch {
      toast.error(t("error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Name */}
      <div className="space-y-1.5">
        <Label htmlFor="contact-name">{t("name")} *</Label>
        <Input
          id="contact-name"
          {...register("name", { required: tv("nameRequired") })}
          aria-invalid={!!errors.name}
          className="h-10"
        />
        {errors.name && (
          <p className="text-xs text-destructive">{errors.name.message}</p>
        )}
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
          className="h-10"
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
          className="h-10"
        />
      </div>

      {/* Subject */}
      <div className="space-y-1.5">
        <Label>{t("subject")}</Label>
        <Select value={selectedSubject} onValueChange={(v) => setSelectedSubject(v ?? "")}>
          <SelectTrigger className="h-10 w-full">
            <SelectValue placeholder={t("subject")} />
          </SelectTrigger>
          <SelectContent>
            {subjects.map((subject) => (
              <SelectItem key={subject} value={subject}>
                {t(`subjects.${subject}`)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Branch */}
      <div className="space-y-1.5">
        <Label>{t("branch")}</Label>
        <Select value={selectedBranch} onValueChange={(v) => setSelectedBranch(v ?? "")}>
          <SelectTrigger className="h-10 w-full">
            <SelectValue placeholder={t("branch")} />
          </SelectTrigger>
          <SelectContent>
            {branches.map((branch) => (
              <SelectItem key={branch.value} value={branch.value}>
                {branch.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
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
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          t("sending")
        ) : (
          <>
            <Send className="mr-2 size-4" />
            {t("submit")}
          </>
        )}
      </Button>
    </form>
  );
}
