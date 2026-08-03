import * as ImagePicker from "expo-image-picker";
import { appConfig } from "@/config/env";
import { clone, seedAlerts, seedIncidents, seedRiskZones } from "@/data/mock/seeds";
import type { AlertRepository, AuthRepository, IncidentRepository, MediaRepository, ProfileRepository, ReportRepository, RepositoryBundle, RouteRepository, RouteRiskScorer, SettingsRepository } from "@/services/contracts";
import { mockRoutingProvider, osrmRoutingProvider } from "@/services/providers/routing";
import { withLatency } from "@/services/mock/latency";
import { useAppStore } from "@/store/useAppStore";
import type { CreateReportInput, ReportEvidence, SubmittedReport } from "@/types";
import { AppError } from "@/utils/errors";
import { rankRoutes } from "@/utils/risk";
import { ApiAlertRepository, ApiAuthRepository, ApiIncidentRepository, ApiProfileRepository, ApiReportRepository, ApiRouteRepository, ApiSettingsRepository, DeviceMediaRepository } from "@/services/api/repositories";

class MockAuthRepository implements AuthRepository {
  async login({ email, password }: { email: string; password: string }) {
    await withLatency(() => undefined, { key: email });
    if (email.toLowerCase() === "salah@weruh.id" || password === "salah123") throw new AppError("UNAUTHORIZED", "Email atau kata sandi tidak cocok.");
    useAppStore.getState().setSession({ userId: "user-demo", email, createdAt: new Date().toISOString() });
    useAppStore.getState().updateProfile({ email });
  }
  async register({ fullName, email }: { fullName: string; email: string; password: string }) {
    await withLatency(() => undefined, { key: email });
    if (email.toLowerCase() === "bagas@example.com") throw new AppError("VALIDATION_ERROR", "Email tersebut sudah terdaftar.");
    useAppStore.getState().updateProfile({ fullName, email });
    useAppStore.getState().setSession({ userId: "user-demo", email, createdAt: new Date().toISOString() });
  }
  async forgotPassword(email: string) {
    await withLatency(() => undefined, { key: email });
    if (email.toLowerCase() === "tidakada@weruh.id") throw new AppError("NOT_FOUND", "Email belum terdaftar.");
  }
  async logout() {
    await withLatency(() => useAppStore.getState().setSession(null), { min: 180 });
  }
}

class MockIncidentRepository implements IncidentRepository {
  list() { return withLatency(() => clone(seedIncidents)); }
  getById(id: string) {
    return withLatency(() => {
      const incident = seedIncidents.find((item) => item.id === id);
      if (!incident) throw new AppError("NOT_FOUND");
      return clone(incident);
    });
  }
  listRiskZones() { return withLatency(() => clone(seedRiskZones), { min: 180 }); }
  reportIncorrect(id: string, reason: string) {
    return withLatency(() => {
      if (!seedIncidents.some((item) => item.id === id)) throw new AppError("NOT_FOUND");
      if (reason.trim().length < 5) throw new AppError("VALIDATION_ERROR", "Tuliskan alasan singkat agar dapat ditinjau.");
    }, { key: reason });
  }
}

class DeterministicRouteRiskScorer implements RouteRiskScorer {
  rank(routes: Parameters<RouteRiskScorer["rank"]>[0], incidents: Parameters<RouteRiskScorer["rank"]>[1], zones: Parameters<RouteRiskScorer["rank"]>[2], preference: Parameters<RouteRiskScorer["rank"]>[3]) {
    return rankRoutes(routes, incidents, zones, preference);
  }
}

class MockRouteRepository implements RouteRepository {
  private scorer = new DeterministicRouteRiskScorer();
  async recommend(origin: Parameters<RouteRepository["recommend"]>[0], destination: Parameters<RouteRepository["recommend"]>[1], preference: Parameters<RouteRepository["recommend"]>[2], signal?: AbortSignal) {
    const provider = appConfig.routingProvider === "mock" || useAppStore.getState().demoMode ? mockRoutingProvider : osrmRoutingProvider;
    const [raw, incidents, zones] = await Promise.all([
      provider.getCandidateRoutes(origin, destination, signal),
      Promise.resolve(clone(seedIncidents)),
      Promise.resolve(clone(seedRiskZones)),
    ]);
    return this.scorer.rank(raw, incidents, zones, preference);
  }
}

class MockReportRepository implements ReportRepository {
  listMine() { return withLatency(() => clone(useAppStore.getState().submittedReports)); }
  getMineById(id: string) {
    return withLatency(() => {
      const report = useAppStore.getState().submittedReports.find((item) => item.id === id || item.publicId === id);
      if (!report) throw new AppError("NOT_FOUND");
      return clone(report);
    });
  }
  async create(input: CreateReportInput) {
    return withLatency(() => {
      if (input.description.includes("[FAIL_UPLOAD]")) throw new AppError("UPLOAD_FAILED");
      const now = new Date().toISOString();
      const suffix = `${Date.now()}`.slice(-6);
      const report: SubmittedReport = {
        ...clone(input), id: `rep-${Date.now()}`, publicId: `RSP-2026-${suffix}`, status: "pending", submittedAt: now, updatedAt: now,
        statusHistory: [{ status: "pending", label: "Laporan dibuat dan menunggu validasi", timestamp: now }],
      };
      useAppStore.getState().saveSubmittedReport(report);
      return clone(report);
    }, { min: 850, key: input.description });
  }
  async update(id: string, patch: Partial<CreateReportInput>) {
    return withLatency(() => {
      const report = useAppStore.getState().submittedReports.find((item) => item.id === id);
      if (!report) throw new AppError("NOT_FOUND");
      if (report.status !== "pending" && report.status !== "review") throw new AppError("VALIDATION_ERROR", "Laporan yang sudah selesai diperiksa tidak dapat diubah.");
      useAppStore.getState().updateSubmittedReport(id, patch);
      return clone({ ...report, ...patch, updatedAt: new Date().toISOString() });
    });
  }
  async cancel(id: string) {
    return withLatency(() => {
      const report = useAppStore.getState().submittedReports.find((item) => item.id === id);
      if (!report) throw new AppError("NOT_FOUND");
      if (report.status !== "pending") throw new AppError("VALIDATION_ERROR", "Hanya laporan berstatus menunggu yang dapat dibatalkan.");
      const timestamp = new Date().toISOString();
      const updated: SubmittedReport = { ...report, status: "cancelled", updatedAt: timestamp, statusHistory: [...report.statusHistory, { status: "cancelled", label: "Laporan dibatalkan oleh pengguna", timestamp }] };
      useAppStore.getState().updateSubmittedReport(id, updated);
      return clone(updated);
    });
  }
}

class MockAlertRepository implements AlertRepository {
  list() {
    return withLatency(() => {
      const state = useAppStore.getState();
      const settings = state.notificationSettings;
      if (!settings.masterEnabled) return [];
      const now = new Date();
      const currentTime = now.toTimeString().slice(0, 5);
      const inQuietHours = settings.quietHoursEnabled && (settings.quietHoursStart > settings.quietHoursEnd
        ? currentTime >= settings.quietHoursStart || currentTime < settings.quietHoursEnd
        : currentTime >= settings.quietHoursStart && currentTime < settings.quietHoursEnd);
      return clone(seedAlerts
        .filter((item) => !state.dismissedAlertIds.includes(item.id) && new Date(item.expiresAt) > now)
        .filter((item) => settings.categories.includes(item.category) && item.distanceMeters <= settings.radiusMeters)
        .filter((item) => !inQuietHours || item.risk === "high" || item.risk === "critical")
        .map((item) => ({ ...item, read: state.alertReadIds.includes(item.id) })));
    });
  }
  getById(id: string) {
    return this.list().then((items) => {
      const alert = items.find((item) => item.id === id);
      if (!alert) throw new AppError("NOT_FOUND");
      return alert;
    });
  }
  async markRead(id: string) { await withLatency(() => useAppStore.getState().markAlertRead(id), { min: 100 }); }
  async markAllRead() { await withLatency(() => useAppStore.getState().markAllAlertsRead(), { min: 150 }); }
  async dismiss(id: string) { await withLatency(() => useAppStore.getState().dismissAlert(id), { min: 150 }); }
}

class MockProfileRepository implements ProfileRepository {
  get() { return withLatency(() => clone(useAppStore.getState().profile), { min: 180 }); }
  update(patch: Parameters<ProfileRepository["update"]>[0]) {
    return withLatency(() => {
      useAppStore.getState().updateProfile(patch);
      return clone(useAppStore.getState().profile);
    });
  }
}

class LocalMediaRepository implements MediaRepository {
  async pick(): Promise<ReportEvidence[]> {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) throw new AppError("PERMISSION_DENIED", "Izin galeri diperlukan untuk memilih foto atau video.");
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images", "videos"], allowsMultipleSelection: true, selectionLimit: 5, quality: 0.75, videoMaxDuration: 30 });
    if (result.canceled) return [];
    return result.assets.map((asset, index) => ({
      id: `media-${Date.now()}-${index}`, uri: asset.uri, type: asset.type === "video" ? "video" : "image", fileName: asset.fileName ?? undefined, progress: 100, status: "ready",
    }));
  }
}

class LocalSettingsRepository implements SettingsRepository {
  getNotifications() { return withLatency(() => clone(useAppStore.getState().notificationSettings), { min: 100 }); }
  updateNotifications(patch: Parameters<SettingsRepository["updateNotifications"]>[0]) {
    return withLatency(() => { useAppStore.getState().updateNotificationSettings(patch); return clone(useAppStore.getState().notificationSettings); }, { min: 100 });
  }
}

export function createRepositoryBundle(mode: "mock" | "api" = appConfig.dataSource): RepositoryBundle {
  if (mode === "api") {
    return {
      mode,
      auth: new ApiAuthRepository(), incidents: new ApiIncidentRepository(), routes: new ApiRouteRepository(), reports: new ApiReportRepository(),
      alerts: new ApiAlertRepository(), profile: new ApiProfileRepository(), media: new DeviceMediaRepository(), settings: new ApiSettingsRepository(),
    };
  }
  return {
    mode, auth: new MockAuthRepository(), incidents: new MockIncidentRepository(), routes: new MockRouteRepository(), reports: new MockReportRepository(),
    alerts: new MockAlertRepository(), profile: new MockProfileRepository(), media: new LocalMediaRepository(), settings: new LocalSettingsRepository(),
  };
}

export const repositories = createRepositoryBundle();
