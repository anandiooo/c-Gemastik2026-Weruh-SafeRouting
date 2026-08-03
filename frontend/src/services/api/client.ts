import { appConfig } from "@/config/env";
import { useAppStore } from "@/store/useAppStore";
import type { AppErrorCode, MockSession, UserProfile } from "@/types";
import { AppError } from "@/utils/errors";

type AuthPayload = {
  session: { accessToken: string; refreshToken: string; expiresAt: string };
  profile: UserProfile;
};

const knownCodes = new Set<AppErrorCode>([
  "NETWORK_ERROR", "TIMEOUT", "PERMISSION_DENIED", "LOCATION_UNAVAILABLE", "ROUTE_NOT_FOUND", "VALIDATION_ERROR",
  "UPLOAD_FAILED", "NOT_FOUND", "UNAUTHORIZED", "PROVIDER_UNAVAILABLE", "OFFLINE", "UNKNOWN",
]);

function apiUrl(path: string) {
  if (!appConfig.apiBaseUrl) throw new AppError("PROVIDER_UNAVAILABLE", "Isi EXPO_PUBLIC_API_BASE_URL untuk menggunakan mode API.");
  return `${appConfig.apiBaseUrl.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}

function mapCode(code?: string): AppErrorCode {
  if (code && knownCodes.has(code as AppErrorCode)) return code as AppErrorCode;
  if (code === "CONFLICT" || code === "FORBIDDEN" || code === "RATE_LIMITED") return "VALIDATION_ERROR";
  return "UNKNOWN";
}

function mergeSignal(controller: AbortController, signal?: AbortSignal) {
  if (!signal) return;
  if (signal.aborted) controller.abort();
  else signal.addEventListener("abort", () => controller.abort(), { once: true });
}

async function parseResponse<T>(response: Response): Promise<T> {
  if (response.status === 204) return undefined as T;
  const body = await response.json().catch(() => undefined) as { error?: { code?: string; message?: string } } | T | undefined;
  if (!response.ok) {
    const error = body && typeof body === "object" && "error" in body ? body.error : undefined;
    throw new AppError(mapCode(error?.code), error?.message);
  }
  return body as T;
}

async function rawRequest<T>(path: string, init: RequestInit = {}, signal?: AbortSignal): Promise<T> {
  const controller = new AbortController();
  mergeSignal(controller, signal);
  const timeout = setTimeout(() => controller.abort(), appConfig.requestTimeoutMs);
  try {
    const response = await fetch(apiUrl(path), { ...init, signal: controller.signal });
    return await parseResponse<T>(response);
  } catch (error) {
    if (error instanceof AppError) throw error;
    if (controller.signal.aborted) throw new AppError("TIMEOUT");
    throw new AppError("NETWORK_ERROR", undefined, error);
  } finally {
    clearTimeout(timeout);
  }
}

function saveAuth(payload: AuthPayload) {
  const session: MockSession = {
    userId: payload.profile.id,
    email: payload.profile.email,
    createdAt: new Date().toISOString(),
    accessToken: payload.session.accessToken,
    refreshToken: payload.session.refreshToken,
    expiresAt: payload.session.expiresAt,
  };
  useAppStore.getState().setSession(session);
  useAppStore.getState().updateProfile(payload.profile);
}

let refreshPromise: Promise<void> | undefined;

async function renewSession() {
  if (refreshPromise) return refreshPromise;
  const refreshToken = useAppStore.getState().session?.refreshToken;
  if (!refreshToken) throw new AppError("UNAUTHORIZED");
  refreshPromise = rawRequest<AuthPayload>("/auth/refresh", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ refreshToken }),
  }).then(saveAuth).finally(() => { refreshPromise = undefined; });
  return refreshPromise;
}

export async function apiRequest<T>(path: string, init: RequestInit = {}, signal?: AbortSignal, retry = true): Promise<T> {
  const accessToken = useAppStore.getState().session?.accessToken;
  const headers = new Headers(init.headers);
  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);
  if (init.body && !(init.body instanceof FormData) && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  try {
    return await rawRequest<T>(path, { ...init, headers }, signal);
  } catch (error) {
    if (retry && error instanceof AppError && error.code === "UNAUTHORIZED" && useAppStore.getState().session?.refreshToken) {
      try {
        await renewSession();
        return apiRequest<T>(path, init, signal, false);
      } catch (refreshError) {
        useAppStore.getState().setSession(null);
        throw refreshError;
      }
    }
    throw error;
  }
}

export function applyAuthPayload(payload: AuthPayload) {
  saveAuth(payload);
}

export type { AuthPayload };
