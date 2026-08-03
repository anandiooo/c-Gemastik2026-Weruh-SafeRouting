import type { AppErrorCode } from "@/types";

const messages: Record<AppErrorCode, string> = {
  NETWORK_ERROR: "Koneksi bermasalah. Periksa internet lalu coba lagi.",
  TIMEOUT: "Permintaan terlalu lama. Silakan coba lagi.",
  PERMISSION_DENIED: "Izin belum diberikan. Anda dapat memilih lokasi secara manual.",
  LOCATION_UNAVAILABLE: "Lokasi belum dapat ditemukan. Coba lagi di area terbuka.",
  ROUTE_NOT_FOUND: "Rute jalan tidak ditemukan untuk lokasi ini.",
  VALIDATION_ERROR: "Periksa kembali data yang belum lengkap.",
  UPLOAD_FAILED: "Sebagian bukti gagal diproses. Coba lagi atau hapus bukti tersebut.",
  NOT_FOUND: "Data yang diminta tidak ditemukan.",
  UNAUTHORIZED: "Sesi Anda berakhir. Silakan masuk kembali.",
  PROVIDER_UNAVAILABLE: "Layanan sedang tidak tersedia. Silakan coba lagi.",
  OFFLINE: "Anda sedang offline. Data tersimpan tetap dapat digunakan.",
  UNKNOWN: "Terjadi kendala. Silakan coba lagi.",
};

export class AppError extends Error {
  constructor(public readonly code: AppErrorCode, message = messages[code], public readonly cause?: unknown) {
    super(message);
    this.name = "AppError";
  }
}

export function toAppError(error: unknown, fallback: AppErrorCode = "UNKNOWN") {
  if (error instanceof AppError) return error;
  if (error instanceof Error && error.name === "AbortError") return new AppError("TIMEOUT");
  return new AppError(fallback, messages[fallback], error);
}

export function getErrorMessage(error: unknown) {
  return toAppError(error).message;
}
