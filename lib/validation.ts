import { z } from "zod";

export const sessionTypeValues = ["online", "in_person", "first_meeting"] as const;
export type SessionTypeInput = (typeof sessionTypeValues)[number];

export const appointmentSchema = z.object({
  name: z.string().trim().min(2, "Ad en az 2 karakter olmalıdır").max(60),
  surname: z.string().trim().min(2, "Soyad en az 2 karakter olmalıdır").max(60),
  email: z.string().trim().email("Geçerli bir e-posta adresi giriniz").max(120),
  phone: z
    .string()
    .trim()
    .min(10, "Telefon numarası en az 10 karakter olmalıdır")
    .max(20)
    .regex(/^[0-9+\s()-]+$/, "Geçersiz telefon formatı"),
  preferred_date: z
    .string()
    .min(1, "Tercih edilen tarih seçilmelidir")
    .refine((v) => {
      const d = new Date(v);
      return !Number.isNaN(d.getTime());
    }, "Geçerli bir tarih giriniz"),
  session_type: z.enum(sessionTypeValues, {
    message: "Lütfen bir oturum tipi seçiniz",
  }),
  message: z.string().trim().min(10, "Mesaj en az 10 karakter olmalıdır").max(2000),
  kvkk_consent: z.literal(true, {
    message: "Devam etmek için KVKK aydınlatma metnini onaylamanız gerekmektedir",
  }),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Ad en az 2 karakter olmalıdır").max(60),
  email: z.string().trim().email("Geçerli bir e-posta adresi giriniz").max(120),
  subject: z.string().trim().min(3, "Konu en az 3 karakter olmalıdır").max(120),
  message: z.string().trim().min(10, "Mesaj en az 10 karakter olmalıdır").max(2000),
  kvkk_consent: z.literal(true, {
    message: "Devam etmek için KVKK aydınlatma metnini onaylamanız gerekmektedir",
  }),
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;
export type ContactInput = z.infer<typeof contactSchema>;

export const sessionTypeLabel: Record<SessionTypeInput, string> = {
  online: "Online (görüntülü)",
  in_person: "Yüz yüze",
  first_meeting: "İlk tanışma görüşmesi",
};
