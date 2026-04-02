"use server";

import { z } from "zod";
import { postPublic } from "./api";

const rawUrl = process.env.API_URL || "http://localhost:8000/api/v1";
const API_BASE = rawUrl.startsWith("http") ? rawUrl : `https://${rawUrl}`;

const contactFormSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email().max(100),
  phone: z.string().max(20).optional(),
  subject: z.string().max(200).optional(),
  message: z.string().min(1).max(5000),
  branch_id: z.string().max(100).optional().or(z.literal("")),
});

const registrationSchema = z.object({
  salutation: z.enum(["Herr", "Frau"]),
  first_name: z.string().min(1).max(50),
  last_name: z.string().min(1).max(50),
  middle_name: z.string().max(50).optional(),
  email: z.string().email().max(100),
  phone: z.string().min(1).max(20),
  birthday: z.string().min(1).max(10),
  place_of_birth: z.string().min(1).max(100),
  address: z.string().min(1).max(200),
  city: z.string().min(1).max(100),
  postcode: z.string().min(1).max(10),
  country: z.string().min(1).max(100),
  languages: z.array(z.string().max(50)).max(10),
  document_ids: z.object({
    id_card: z.string().uuid().optional(),
    eye_test: z.string().uuid().optional(),
    first_aid: z.string().uuid().optional(),
    biometric_photo: z.string().uuid().optional(),
    current_license: z.string().uuid().optional(),
    medical_exam: z.string().uuid().optional(),
    group2_eye_test: z.string().uuid().optional(),
    training_record: z.string().uuid().optional(),
  }),
  class_id: z.string().max(100).optional(),
  branch_id: z.string().max(100).optional(),
  issue_type: z.string().max(50).optional(),
  guardian_name: z.string().max(100).optional(),
  guardian_phone: z.string().max(20).optional(),
  guardian_email: z.string().email().max(100).optional(),
  guardian_relationship: z.string().max(50).optional(),
  message: z.string().max(2000).optional(),
  privacy_accepted: z.literal(true),
  language: z.string().max(5).optional(),
});

/**
 * Submit the contact form via Server Action.
 * Runs on the server — backend URL is never exposed to the client.
 */
export async function submitContactForm(data: unknown) {
  const result = contactFormSchema.safeParse(data);
  if (!result.success) {
    return { success: false, message: "" };
  }
  return postPublic("/contact", result.data);
}

/**
 * Submit the registration form via Server Action.
 * Runs on the server — backend URL is never exposed to the client.
 */
export async function submitRegistration(data: unknown) {
  const validated = registrationSchema.parse(data);
  return postPublic("/register", validated);
}

/**
 * Upload a file for the registration form via Server Action.
 * Uses multipart/form-data since we're uploading a binary file.
 */
export async function uploadRegistrationFile(
  formData: FormData
): Promise<{ success: boolean; data?: { file_id: string; url: string; original_name: string }; message?: string }> {
  try {
    const file = formData.get("file") as File;
    if (!file || file.size === 0) return { success: false, message: "No file provided" };
    if (file.size > 10 * 1024 * 1024) return { success: false, message: "File too large (max 10MB)" };
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/heic", "application/pdf"];
    if (!allowedTypes.includes(file.type)) return { success: false, message: "Invalid file type" };

    const res = await fetch(`${API_BASE}/website/public/register/upload`, {
      method: "POST",
      body: formData,
    });
    const json = await res.json();
    return {
      success: res.ok,
      data: json.data,
      message: json.message,
    };
  } catch (error) {
    console.error("[API] Failed to upload registration file:", error instanceof Error ? error.message : error);
    return { success: false, message: "Network error uploading file" };
  }
}
