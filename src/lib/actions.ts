"use server";

import { postPublic } from "./api";

/**
 * Submit the contact form via Server Action.
 * Runs on the server — backend URL is never exposed to the client.
 */
export async function submitContactForm(data: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  branch_id?: string;
}) {
  return postPublic("/contact", data);
}

/**
 * Submit the registration form via Server Action.
 * Runs on the server — backend URL is never exposed to the client.
 */
export async function submitRegistration(data: {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  birthday?: string;
  address?: string;
  city?: string;
  postcode?: string;
  class_id?: string;
  branch_id?: string;
  message?: string;
  privacy_accepted: boolean;
  language?: string;
}) {
  return postPublic("/register", data);
}
