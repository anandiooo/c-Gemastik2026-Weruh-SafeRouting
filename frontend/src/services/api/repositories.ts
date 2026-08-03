import * as ImagePicker from "expo-image-picker";
import type { AlertRepository, AuthRepository, IncidentRepository, MediaRepository, ProfileRepository, ReportRepository, RouteRepository, SettingsRepository } from "@/services/contracts";
import { apiRequest, applyAuthPayload, type AuthPayload } from "@/services/api/client";
import { useAppStore } from "@/store/useAppStore";
import type { AlertItem, CreateReportInput, Incident, NotificationSettings, ReportEvidence, RiskZone, RouteCandidate, SubmittedReport, UserProfile } from "@/types";
import { AppError } from "@/utils/errors";

const json = (body: unknown): RequestInit => ({ method: "POST", body: JSON.stringify(body) });

export class ApiAuthRepository implements AuthRepository {
  async login(input: { email: string; password: string }) { applyAuthPayload(await apiRequest<AuthPayload>("/auth/login", json(input))); }
  async register(input: { fullName: string; email: string; password: string }) { applyAuthPayload(await apiRequest<AuthPayload>("/auth/register", json({ ...input, termsAccepted: true }))); }
  async forgotPassword(email: string) { await apiRequest("/auth/forgot-password", json({ email })); }
  async logout() {
    const refreshToken = useAppStore.getState().session?.refreshToken;
    try { await apiRequest("/auth/logout", json({ refreshToken }), undefined, false); }
    finally { useAppStore.getState().setSession(null); }
  }
}

export class ApiIncidentRepository implements IncidentRepository {
  list() { return apiRequest<Incident[]>("/incidents"); }
  getById(id: string) { return apiRequest<Incident>(`/incidents/${encodeURIComponent(id)}`); }
  listRiskZones() { return apiRequest<RiskZone[]>("/risk/cells"); }
  async reportIncorrect(id: string, reason: string) { await apiRequest(`/incidents/${encodeURIComponent(id)}/feedback`, json({ reason })); }
}

export class ApiRouteRepository implements RouteRepository {
  async recommend(origin: Parameters<RouteRepository["recommend"]>[0], destination: Parameters<RouteRepository["recommend"]>[1], preference: Parameters<RouteRepository["recommend"]>[2], signal?: AbortSignal) {
    const result = await apiRequest<{ routes: RouteCandidate[] }>("/routes/recommend", json({ origin, destination, preference }), signal);
    return result.routes;
  }
}

export class ApiReportRepository implements ReportRepository {
  listMine() { return apiRequest<SubmittedReport[]>("/reports/me"); }
  getMineById(id: string) { return apiRequest<SubmittedReport>(`/reports/me/${encodeURIComponent(id)}`); }
  async create(input: CreateReportInput) {
    if (!input.coordinate) throw new AppError("VALIDATION_ERROR", "Tentukan lokasi kejadian sebelum mengirim laporan.");
    const { evidence, ...reportBody } = input;
    const report = await apiRequest<SubmittedReport>("/reports", { ...json({ ...reportBody, evidence: [] }), headers: { "Idempotency-Key": `weruh-${input.updatedAt}` } });
    const uploaded: ReportEvidence[] = [];
    const failed: ReportEvidence[] = [];
    for (const item of evidence) {
      const form = new FormData();
      const mime = item.type === "video" ? "video/mp4" : "image/jpeg";
      form.append("file", { uri: item.uri, name: item.fileName ?? `${item.id}.${item.type === "video" ? "mp4" : "jpg"}`, type: mime } as unknown as Blob);
      try { uploaded.push(await apiRequest<ReportEvidence>(`/reports/me/${report.id}/evidence`, { method: "POST", body: form })); }
      catch (error) { failed.push({ ...item, status: "failed", progress: 0, errorMessage: error instanceof Error ? error.message : "Unggah gagal." }); }
    }
    if (failed.length) {
      useAppStore.getState().updateReportDraft({ evidence: [...uploaded, ...failed] });
      throw new AppError("UPLOAD_FAILED", `${failed.length} bukti gagal diunggah; bukti yang berhasil tetap tersimpan.`);
    }
    return apiRequest<SubmittedReport>(`/reports/me/${report.id}`);
  }
  async update(id: string, patch: Partial<CreateReportInput>) {
    const allowed = { description: patch.description, additionalInformation: patch.additionalInformation, severity: patch.severity, address: patch.address, coordinate: patch.coordinate };
    const body = Object.fromEntries(Object.entries(allowed).filter(([, value]) => value !== undefined));
    return apiRequest<SubmittedReport>(`/reports/me/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(body) });
  }
  cancel(id: string) { return apiRequest<SubmittedReport>(`/reports/me/${encodeURIComponent(id)}/cancel`, { method: "POST" }); }
}

export class ApiAlertRepository implements AlertRepository {
  list() { return apiRequest<AlertItem[]>("/alerts"); }
  getById(id: string) { return apiRequest<AlertItem>(`/alerts/${encodeURIComponent(id)}`); }
  async markRead(id: string) { await apiRequest(`/alerts/${encodeURIComponent(id)}/read`, { method: "POST" }); }
  async markAllRead() { await apiRequest("/alerts/read-all", { method: "POST" }); }
  async dismiss(id: string) { await apiRequest(`/alerts/${encodeURIComponent(id)}/dismiss`, { method: "POST" }); }
}

export class ApiProfileRepository implements ProfileRepository {
  get() { return apiRequest<UserProfile>("/profile"); }
  async update(patch: Partial<UserProfile>) {
    const profile = await apiRequest<UserProfile>("/profile", { method: "PATCH", body: JSON.stringify(patch) });
    useAppStore.getState().updateProfile(profile);
    return profile;
  }
}

export class DeviceMediaRepository implements MediaRepository {
  async pick(): Promise<ReportEvidence[]> {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) throw new AppError("PERMISSION_DENIED", "Izin galeri diperlukan untuk memilih foto atau video.");
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images", "videos"], allowsMultipleSelection: true, selectionLimit: 5, quality: 0.75, videoMaxDuration: 30 });
    if (result.canceled) return [];
    return result.assets.map((asset, index) => ({ id: `media-${Date.now()}-${index}`, uri: asset.uri, type: asset.type === "video" ? "video" : "image", fileName: asset.fileName ?? undefined, progress: 100, status: "ready" }));
  }
}

export class ApiSettingsRepository implements SettingsRepository {
  async getNotifications() {
    const remote = await apiRequest<NotificationSettings>("/settings/notifications");
    const merged = { ...remote, devicePermission: useAppStore.getState().notificationSettings.devicePermission };
    useAppStore.getState().updateNotificationSettings(merged);
    return merged;
  }
  async updateNotifications(patch: Partial<NotificationSettings>) {
    const { devicePermission: _, ...remotePatch } = patch;
    const remote = await apiRequest<NotificationSettings>("/settings/notifications", { method: "PATCH", body: JSON.stringify(remotePatch) });
    const merged = { ...remote, devicePermission: patch.devicePermission ?? useAppStore.getState().notificationSettings.devicePermission };
    useAppStore.getState().updateNotificationSettings(merged);
    return merged;
  }
}
