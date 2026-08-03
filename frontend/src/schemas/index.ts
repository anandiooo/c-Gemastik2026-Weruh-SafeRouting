import { z } from "zod";

const email = z.string().trim().email("Masukkan alamat email yang valid.");
const password = z.string().min(8, "Kata sandi minimal 8 karakter.");

export const loginSchema = z.object({ email, password });
export const registrationSchema = z.object({
  fullName: z.string().trim().min(3, "Nama lengkap minimal 3 karakter."), email, password,
  confirmation: z.string(), termsAccepted: z.boolean().refine(Boolean, "Anda perlu menyetujui syarat dan kebijakan privasi."),
}).refine((value) => value.password === value.confirmation, { path: ["confirmation"], message: "Konfirmasi kata sandi belum sama." });
export const forgotPasswordSchema = z.object({ email });
export const reportStepOneSchema = z.object({
  category: z.enum(["begal", "tawuran", "theft", "harassment", "suspicious_activity", "other"]), eventStatus: z.enum(["active", "completed"]), eventDate: z.string().min(1, "Tanggal kejadian wajib diisi."),
  eventTime: z.string().regex(/^\d{2}:\d{2}$/, "Gunakan format waktu HH:mm."), description: z.string().trim().min(20, "Deskripsi minimal 20 karakter.").max(500, "Deskripsi maksimal 500 karakter."),
  severity: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]), address: z.string().trim().min(3, "Pilih lokasi kejadian."),
});
export const reportStepTwoSchema = z.object({ accuracyConfirmed: z.literal(true, { message: "Konfirmasi keakuratan informasi sebelum melanjutkan." }), additionalInformation: z.string().max(300) });
export const profileSchema = z.object({ fullName: z.string().trim().min(3, "Nama minimal 3 karakter."), email });
export const notificationSettingsSchema = z.object({ quietHoursStart: z.string().regex(/^\d{2}:\d{2}$/), quietHoursEnd: z.string().regex(/^\d{2}:\d{2}$/), radiusMeters: z.number().min(100).max(10_000) });

export type LoginInput = z.infer<typeof loginSchema>;
export type RegistrationInput = z.infer<typeof registrationSchema>;
