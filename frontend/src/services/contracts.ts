import type { AlertItem, Coordinate, CreateReportInput, Incident, LocationPermissionResult, NotificationSettings, Place, RawRouteCandidate, ReportEvidence, RiskZone, RouteCandidate, RoutePreference, SubmittedReport, UserProfile } from "@/types";

export interface AuthRepository {
  login(input: { email: string; password: string }): Promise<void>;
  register(input: { fullName: string; email: string; password: string }): Promise<void>;
  forgotPassword(email: string): Promise<void>;
  logout(): Promise<void>;
}

export interface IncidentRepository {
  list(): Promise<Incident[]>;
  getById(id: string): Promise<Incident>;
  listRiskZones(): Promise<RiskZone[]>;
  reportIncorrect(id: string, reason: string): Promise<void>;
}

export interface RouteRepository {
  recommend(origin: Coordinate, destination: Coordinate, preference: RoutePreference, signal?: AbortSignal): Promise<RouteCandidate[]>;
}

export interface ReportRepository {
  listMine(): Promise<SubmittedReport[]>;
  getMineById(id: string): Promise<SubmittedReport>;
  create(input: CreateReportInput): Promise<SubmittedReport>;
  update(id: string, patch: Partial<CreateReportInput>): Promise<SubmittedReport>;
  cancel(id: string): Promise<SubmittedReport>;
}

export interface AlertRepository {
  list(): Promise<AlertItem[]>;
  getById(id: string): Promise<AlertItem>;
  markRead(id: string): Promise<void>;
  markAllRead(): Promise<void>;
  dismiss(id: string): Promise<void>;
}

export interface ProfileRepository {
  get(): Promise<UserProfile>;
  update(patch: Partial<UserProfile>): Promise<UserProfile>;
}

export interface MediaRepository {
  pick(): Promise<ReportEvidence[]>;
}

export interface SettingsRepository {
  getNotifications(): Promise<NotificationSettings>;
  updateNotifications(patch: Partial<NotificationSettings>): Promise<NotificationSettings>;
}

export interface LocationProvider {
  requestForegroundPermission(): Promise<LocationPermissionResult>;
  getCurrentPosition(): Promise<Coordinate>;
  watchPosition(callback: (coordinate: Coordinate) => void): Promise<() => void>;
  reverseGeocode(coordinate: Coordinate): Promise<string>;
  openSettings(): Promise<void>;
}

export interface PlaceSearchProvider {
  search(query: string): Promise<Place[]>;
}

export interface RoutingProvider {
  getCandidateRoutes(origin: Coordinate, destination: Coordinate, signal?: AbortSignal): Promise<RawRouteCandidate[]>;
}

export interface RouteRiskScorer {
  rank(routes: RawRouteCandidate[], incidents: Incident[], zones: RiskZone[], preference: RoutePreference): RouteCandidate[];
}

export type RepositoryBundle = {
  mode: "mock" | "api";
  auth: AuthRepository;
  incidents: IncidentRepository;
  routes: RouteRepository;
  reports: ReportRepository;
  alerts: AlertRepository;
  profile: ProfileRepository;
  media: MediaRepository;
  settings: SettingsRepository;
};
