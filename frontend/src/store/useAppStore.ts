import AsyncStorage from "@react-native-async-storage/async-storage";
import { appConfig, SEMARANG_CENTER } from "@/config/env";
import { seedAlerts, seedProfile, seedReports } from "@/data/mock/seeds";
import type { ActiveTrip, Coordinate, IncidentCategory, MockSession, NotificationSettings, Place, ReportDraft, SubmittedReport, UserProfile } from "@/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const STORE_VERSION = 4;

const today = () => new Date().toISOString().slice(0, 10);
const currentTime = () => new Date().toTimeString().slice(0, 5);

export const createDefaultDraft = (): ReportDraft => ({
  category: "tawuran",
  categoryLabel: "Tawuran",
  eventStatus: "active",
  eventDate: today(),
  eventTime: currentTime(),
  description: "",
  severity: 5,
  coordinate: undefined,
  address: "",
  evidence: [],
  additionalInformation: "",
  isAnonymous: false,
  accuracyConfirmed: false,
  updatedAt: new Date().toISOString(),
});

export const defaultNotificationSettings: NotificationSettings = {
  masterEnabled: true,
  criticalEvents: true,
  nearbyIncidents: true,
  reportStatus: true,
  routeRiskChanges: true,
  categories: ["begal", "tawuran", "theft", "harassment", "suspicious_activity", "other"],
  radiusMeters: 1000,
  quietHoursEnabled: true,
  quietHoursStart: "22:00",
  quietHoursEnd: "06:00",
  devicePermission: "unknown",
};

export type MapFilters = {
  categories: IncidentCategory[];
  validation: "all" | "verified" | "unverified";
  hours: 1 | 6 | 24 | 168;
  minimumRisk: "all" | "medium" | "high";
  showIncidents: boolean;
  showRiskZones: boolean;
};

export type AppState = {
  hasHydrated: boolean;
  onboardingCompleted: boolean;
  session: MockSession | null;
  profile: UserProfile;
  locationMode: "real" | "manual" | "demo";
  locationPermission: "unknown" | "granted" | "denied" | "blocked";
  currentCoordinate?: Coordinate;
  manualCoordinate?: Coordinate;
  reportDraft: ReportDraft;
  anonymousReportDefault: boolean;
  submittedReports: SubmittedReport[];
  alertReadIds: string[];
  dismissedAlertIds: string[];
  selectedRouteId?: string;
  selectedRoutePreference: "fastest" | "balanced" | "safest";
  origin?: Place;
  destination?: Place;
  activeTrip?: ActiveTrip;
  mapFilters: MapFilters;
  demoMode: boolean;
  notificationSettings: NotificationSettings;
  savedLocations: Place[];
  recentLocations: Place[];
  lastSubmittedReportId?: string;
  setHasHydrated: (value: boolean) => void;
  completeOnboarding: () => void;
  setSession: (session: MockSession | null) => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  setLocationMode: (mode: AppState["locationMode"]) => void;
  setLocationPermission: (permission: AppState["locationPermission"]) => void;
  setCurrentCoordinate: (coordinate?: Coordinate) => void;
  setManualCoordinate: (coordinate?: Coordinate) => void;
  updateReportDraft: (patch: Partial<ReportDraft>) => void;
  resetReportDraft: () => void;
  saveSubmittedReport: (report: SubmittedReport) => void;
  updateSubmittedReport: (id: string, patch: Partial<SubmittedReport>) => void;
  clearDrafts: () => void;
  setAnonymousReportDefault: (value: boolean) => void;
  markAlertRead: (id: string) => void;
  markAllAlertsRead: () => void;
  dismissAlert: (id: string) => void;
  setSelectedRouteId: (id?: string) => void;
  setRoutePreference: (preference: AppState["selectedRoutePreference"]) => void;
  setOrigin: (place?: Place) => void;
  setDestination: (place?: Place) => void;
  setActiveTrip: (trip?: ActiveTrip) => void;
  updateActiveTrip: (patch: Partial<ActiveTrip>) => void;
  updateMapFilters: (patch: Partial<MapFilters>) => void;
  setDemoMode: (value: boolean) => void;
  updateNotificationSettings: (patch: Partial<NotificationSettings>) => void;
  addSavedLocation: (place: Place) => void;
  removeSavedLocation: (id: string) => void;
  addRecentLocation: (place: Place) => void;
  clearRecentLocations: () => void;
  clearLocalData: () => void;
};

const initialMapFilters: MapFilters = {
  categories: [], validation: "all", hours: 24, minimumRisk: "all", showIncidents: true, showRiskZones: true,
};

const savedDefaults: Place[] = [
  { id: "saved-home", name: "Rumah", savedLabel: "Rumah", address: "Semarang Tengah", district: "Semarang Tengah", category: "Tersimpan", coordinate: SEMARANG_CENTER },
];

export function migratePersistedState(persisted: unknown, version: number) {
  const state = (persisted && typeof persisted === "object" ? persisted : {}) as Partial<AppState> & { alerts?: { id: string; read: boolean }[] };
  if (version < 4) {
    return {
      ...state,
      reportDraft: createDefaultDraft(),
      alertReadIds: state.alertReadIds ?? state.alerts?.filter((alert) => alert.read).map((alert) => alert.id) ?? [],
      notificationSettings: { ...defaultNotificationSettings, ...(state.notificationSettings ?? {}) },
      submittedReports: state.submittedReports ?? seedReports,
      profile: state.profile ?? seedProfile,
      anonymousReportDefault: state.anonymousReportDefault ?? false,
    };
  }
  return state;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      hasHydrated: false,
      onboardingCompleted: false,
      session: null,
      profile: seedProfile,
      locationMode: appConfig.demoModeDefault ? "demo" : "real",
      locationPermission: "unknown",
      currentCoordinate: undefined,
      manualCoordinate: undefined,
      reportDraft: createDefaultDraft(),
      anonymousReportDefault: false,
      submittedReports: seedReports,
      alertReadIds: seedAlerts.filter((alert) => alert.read).map((alert) => alert.id),
      dismissedAlertIds: [],
      selectedRouteId: undefined,
      selectedRoutePreference: "balanced",
      origin: undefined,
      destination: undefined,
      activeTrip: undefined,
      mapFilters: initialMapFilters,
      demoMode: appConfig.demoModeDefault,
      notificationSettings: defaultNotificationSettings,
      savedLocations: savedDefaults,
      recentLocations: [],
      lastSubmittedReportId: undefined,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      completeOnboarding: () => set({ onboardingCompleted: true }),
      setSession: (session) => set({ session }),
      updateProfile: (patch) => set((state) => ({ profile: { ...state.profile, ...patch } })),
      setLocationMode: (locationMode) => set({ locationMode, demoMode: locationMode === "demo" }),
      setLocationPermission: (locationPermission) => set({ locationPermission }),
      setCurrentCoordinate: (currentCoordinate) => set({ currentCoordinate }),
      setManualCoordinate: (manualCoordinate) => set({ manualCoordinate }),
      updateReportDraft: (patch) => set((state) => ({ reportDraft: { ...state.reportDraft, ...patch, updatedAt: new Date().toISOString() } })),
      resetReportDraft: () => set((state) => ({ reportDraft: { ...createDefaultDraft(), isAnonymous: state.anonymousReportDefault } })),
      saveSubmittedReport: (report) => set((state) => ({ submittedReports: [report, ...state.submittedReports.filter((item) => item.id !== report.id)], lastSubmittedReportId: report.id })),
      updateSubmittedReport: (id, patch) => set((state) => ({ submittedReports: state.submittedReports.map((report) => report.id === id ? { ...report, ...patch, updatedAt: new Date().toISOString() } : report) })),
      clearDrafts: () => set((state) => ({ reportDraft: { ...createDefaultDraft(), isAnonymous: state.anonymousReportDefault } })),
      setAnonymousReportDefault: (anonymousReportDefault) => set((state) => ({ anonymousReportDefault, reportDraft: { ...state.reportDraft, isAnonymous: anonymousReportDefault } })),
      markAlertRead: (id) => set((state) => ({ alertReadIds: Array.from(new Set([...state.alertReadIds, id])) })),
      markAllAlertsRead: () => set({ alertReadIds: seedAlerts.map((alert) => alert.id) }),
      dismissAlert: (id) => set((state) => ({ dismissedAlertIds: Array.from(new Set([...state.dismissedAlertIds, id])) })),
      setSelectedRouteId: (selectedRouteId) => set({ selectedRouteId }),
      setRoutePreference: (selectedRoutePreference) => set({ selectedRoutePreference }),
      setOrigin: (origin) => set({ origin }),
      setDestination: (destination) => set({ destination }),
      setActiveTrip: (activeTrip) => set({ activeTrip }),
      updateActiveTrip: (patch) => set((state) => ({ activeTrip: state.activeTrip ? { ...state.activeTrip, ...patch } : undefined })),
      updateMapFilters: (patch) => set((state) => ({ mapFilters: { ...state.mapFilters, ...patch } })),
      setDemoMode: (demoMode) => set({ demoMode, locationMode: demoMode ? "demo" : "real" }),
      updateNotificationSettings: (patch) => set((state) => ({ notificationSettings: { ...state.notificationSettings, ...patch } })),
      addSavedLocation: (place) => set((state) => ({ savedLocations: [place, ...state.savedLocations.filter((item) => item.id !== place.id)].slice(0, 20) })),
      removeSavedLocation: (id) => set((state) => ({ savedLocations: state.savedLocations.filter((item) => item.id !== id) })),
      addRecentLocation: (place) => set((state) => ({ recentLocations: [place, ...state.recentLocations.filter((item) => item.id !== place.id)].slice(0, 10) })),
      clearRecentLocations: () => set({ recentLocations: [] }),
      clearLocalData: () => set({
        onboardingCompleted: false, session: null, profile: seedProfile, locationMode: "real", locationPermission: "unknown",
        currentCoordinate: undefined, manualCoordinate: undefined, reportDraft: createDefaultDraft(), anonymousReportDefault: false, submittedReports: seedReports,
        alertReadIds: [], dismissedAlertIds: [], selectedRouteId: undefined, origin: undefined, destination: undefined, activeTrip: undefined,
        mapFilters: initialMapFilters, demoMode: false, notificationSettings: defaultNotificationSettings, savedLocations: savedDefaults,
        recentLocations: [], lastSubmittedReportId: undefined,
      }),
    }),
    {
      name: "weruh-app-state",
      version: STORE_VERSION,
      storage: createJSONStorage(() => AsyncStorage),
      migrate: migratePersistedState,
      partialize: (state) => ({
        onboardingCompleted: state.onboardingCompleted, session: state.session, profile: state.profile, locationMode: state.locationMode,
        locationPermission: state.locationPermission, manualCoordinate: state.manualCoordinate, reportDraft: state.reportDraft, anonymousReportDefault: state.anonymousReportDefault,
        submittedReports: state.submittedReports, alertReadIds: state.alertReadIds, dismissedAlertIds: state.dismissedAlertIds,
        selectedRouteId: state.selectedRouteId, selectedRoutePreference: state.selectedRoutePreference, origin: state.origin, destination: state.destination, activeTrip: state.activeTrip, mapFilters: state.mapFilters,
        demoMode: state.demoMode, notificationSettings: state.notificationSettings, savedLocations: state.savedLocations,
        recentLocations: state.recentLocations, lastSubmittedReportId: state.lastSubmittedReportId,
      }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    },
  ),
);
