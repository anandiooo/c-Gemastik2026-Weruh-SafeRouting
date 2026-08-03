export type AppErrorCode =
  | "NETWORK_ERROR"
  | "TIMEOUT"
  | "PERMISSION_DENIED"
  | "LOCATION_UNAVAILABLE"
  | "ROUTE_NOT_FOUND"
  | "VALIDATION_ERROR"
  | "UPLOAD_FAILED"
  | "NOT_FOUND"
  | "UNAUTHORIZED"
  | "PROVIDER_UNAVAILABLE"
  | "OFFLINE"
  | "UNKNOWN";

export interface Coordinate {
  latitude: number;
  longitude: number;
}

export type RiskLevel = "low" | "medium" | "high" | "critical";
export type VerificationStatus = "pending" | "review" | "verified" | "rejected" | "expired";
export type IncidentSource = "citizen" | "news" | "cctv" | "official" | "simulation";
export type IncidentCategory = "begal" | "tawuran" | "theft" | "harassment" | "suspicious_activity" | "other";

export interface Incident {
  id: string;
  category: IncidentCategory;
  categoryLabel: string;
  title: string;
  description: string;
  sourceType: IncidentSource;
  coordinate: Coordinate;
  address: string;
  eventTime: string;
  publishedTime?: string;
  receivedTime: string;
  severity: 1 | 2 | 3 | 4 | 5;
  confidence: number;
  validationStatus: VerificationStatus;
  evidenceUrls: string[];
  reporterName?: string;
  isAnonymous: boolean;
  expiresAt?: string;
  confirmations: number;
  risk: RiskLevel;
  location: string;
  timeLabel: string;
  status: VerificationStatus;
  latitude: number;
  longitude: number;
}

export interface RiskZone {
  id: string;
  center: Coordinate;
  radiusMeters: number;
  historicalRisk: number;
  liveRisk: number;
  cctvRisk: number;
  finalRisk: number;
  level: RiskLevel;
  updatedAt: string;
}

export type RoutePreference = "fastest" | "balanced" | "safest";

export interface RawRouteCandidate {
  id: string;
  coordinates: Coordinate[];
  distanceMeters: number;
  durationSeconds: number;
}

export interface RouteCandidate extends RawRouteCandidate {
  name: string;
  preference: RoutePreference;
  riskScore: number;
  maximumSegmentRisk: number;
  travelTimeOverheadPercent: number;
  avoidedIncidentIds: string[];
  avoidedHighRiskZoneIds: string[];
  explanation: string[];
  generalizedCost: number;
  label: string;
  duration: number;
  distance: number;
  risk: RiskLevel;
  riskReduction?: number;
  incidentCount: number;
  recommended?: boolean;
}

export type RouteOption = RouteCandidate;

export interface Place {
  id: string;
  name: string;
  address: string;
  district: string;
  category: string;
  coordinate: Coordinate;
  savedLabel?: string;
}

export interface ReportEvidence {
  id: string;
  uri: string;
  type: "image" | "video";
  fileName?: string;
  progress: number;
  status: "local" | "uploading" | "ready" | "failed";
  errorMessage?: string;
}

export interface ReportDraft {
  category: IncidentCategory;
  categoryLabel: string;
  eventStatus: "active" | "completed";
  eventDate: string;
  eventTime: string;
  description: string;
  severity: 1 | 2 | 3 | 4 | 5;
  coordinate?: Coordinate;
  address: string;
  evidence: ReportEvidence[];
  additionalInformation: string;
  isAnonymous: boolean;
  accuracyConfirmed: boolean;
  updatedAt: string;
}

export type ReportStatus = "draft" | "pending" | "review" | "verified" | "rejected" | "expired" | "cancelled";

export interface ReportStatusHistory {
  status: ReportStatus;
  label: string;
  timestamp: string;
  note?: string;
}

export interface CreateReportInput extends ReportDraft {}

export interface SubmittedReport extends ReportDraft {
  id: string;
  publicId: string;
  status: ReportStatus;
  submittedAt: string;
  updatedAt: string;
  statusHistory: ReportStatusHistory[];
  moderatorMessage?: string;
}

export interface AlertItem {
  id: string;
  incidentId: string;
  category: IncidentCategory;
  title: string;
  body: string;
  coordinate: Coordinate;
  distanceMeters: number;
  createdAt: string;
  expiresAt: string;
  recommendedAction: string;
  risk: RiskLevel;
  read: boolean;
  timeLabel: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  avatarUri?: string;
  verified: boolean;
}

export interface MockSession {
  userId: string;
  email: string;
  createdAt: string;
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: string;
}

export interface NotificationSettings {
  masterEnabled: boolean;
  criticalEvents: boolean;
  nearbyIncidents: boolean;
  reportStatus: boolean;
  routeRiskChanges: boolean;
  categories: IncidentCategory[];
  radiusMeters: number;
  quietHoursEnabled: boolean;
  quietHoursStart: string;
  quietHoursEnd: string;
  devicePermission: "unknown" | "granted" | "denied";
}

export interface ActiveTrip {
  routeId: string;
  startedAt: string;
  progress: number;
  paused: boolean;
  alertsReceived: number;
  rerouteCount: number;
  completedAt?: string;
  feedback?: "helpful" | "not_helpful" | "comment";
}

export interface LocationPermissionResult {
  status: "granted" | "denied" | "blocked";
  canAskAgain: boolean;
}
