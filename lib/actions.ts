"use server";

import { appointmentSchema, contactSchema, type AppointmentInput, type ContactInput } from "./validation";
import { createAppointment, createContact, type AppointmentRequest, type ContactMessage } from "./db";

export type FormState =
  | { ok: false; error: string; fieldErrors?: Record<string, string> }
  | { ok: true; record: AppointmentRequest | ContactMessage };

export async function submitAppointment(
  _prev: FormState | null,
  formData: FormData
): Promise<FormState> {
  const raw = {
    name: String(formData.get("name") || ""),
    surname: String(formData.get("surname") || ""),
    email: String(formData.get("email") || ""),
    phone: String(formData.get("phone") || ""),
    preferred_date: String(formData.get("preferred_date") || ""),
    session_type: String(formData.get("session_type") || ""),
    message: String(formData.get("message") || ""),
    kvkk_consent: formData.get("kvkk_consent") === "on" || formData.get("kvkk_consent") === "true",
  };

  const parsed = appointmentSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = issue.path[0];
      if (typeof k === "string" && !fieldErrors[k]) fieldErrors[k] = issue.message;
    }
    return {
      ok: false,
      error: "Lütfen formdaki hataları düzeltiniz.",
      fieldErrors,
    };
  }

  const data: AppointmentInput = parsed.data;
  const record = createAppointment({
    name: data.name,
    surname: data.surname,
    email: data.email,
    phone: data.phone,
    preferred_date: data.preferred_date,
    session_type: data.session_type,
    message: data.message,
    kvkk_consent: data.kvkk_consent,
  });

  return { ok: true, record };
}

export async function submitContact(
  _prev: FormState | null,
  formData: FormData
): Promise<FormState> {
  const raw = {
    name: String(formData.get("name") || ""),
    email: String(formData.get("email") || ""),
    subject: String(formData.get("subject") || ""),
    message: String(formData.get("message") || ""),
    kvkk_consent: formData.get("kvkk_consent") === "on" || formData.get("kvkk_consent") === "true",
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = issue.path[0];
      if (typeof k === "string" && !fieldErrors[k]) fieldErrors[k] = issue.message;
    }
    return {
      ok: false,
      error: "Lütfen formdaki hataları düzeltiniz.",
      fieldErrors,
    };
  }

  const data: ContactInput = parsed.data;
  const record = createContact({
    name: data.name,
    email: data.email,
    subject: data.subject,
    message: data.message,
    kvkk_consent: data.kvkk_consent,
  });

  return { ok: true, record };
}
