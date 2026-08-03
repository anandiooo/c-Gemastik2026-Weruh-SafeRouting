import { describe, expect, it } from "vitest";
import { loginSchema, registrationSchema, reportStepOneSchema } from "./index";

describe("form schemas", () => {
  it("rejects malformed login input", () => expect(loginSchema.safeParse({ email: "salah", password: "pendek" }).success).toBe(false));
  it("rejects mismatched registration passwords", () => expect(registrationSchema.safeParse({ fullName: "Bagas Pratama", email: "bagas@example.com", password: "demo12345", confirmation: "berbeda1", termsAccepted: true }).success).toBe(false));
  it("accepts a complete report step", () => expect(reportStepOneSchema.safeParse({ category: "tawuran", eventStatus: "active", eventDate: "2026-08-02", eventTime: "14:30", description: "Keributan terlihat di simpang jalan utama.", severity: 5, address: "Jl. Pemuda, Semarang" }).success).toBe(true));
});
