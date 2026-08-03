import type { AlertItem, Incident, RiskZone, SubmittedReport, UserProfile } from "@/types";

const minutesAgo = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();
const hoursFromNow = (hours: number) => new Date(Date.now() + hours * 3_600_000).toISOString();

export const seedIncidents: Incident[] = [
  {
    id: "inc-1", category: "tawuran", categoryLabel: "Tawuran", title: "Tawuran di Jalan Pemuda",
    description: "Keributan antarkelompok dilaporkan dekat simpang jalan. Disarankan menghindari area sementara; informasi dapat berubah.",
    sourceType: "citizen", coordinate: { latitude: -6.982, longitude: 110.409 }, address: "Jl. Pemuda, Semarang Tengah",
    eventTime: minutesAgo(25), receivedTime: minutesAgo(21), severity: 5, confidence: 0.88, validationStatus: "verified",
    evidenceUrls: [], reporterName: "Warga terverifikasi", isAnonymous: false, expiresAt: hoursFromNow(2), confirmations: 12,
    risk: "high", location: "Jl. Pemuda, Semarang Tengah", timeLabel: "25 menit lalu", status: "verified", latitude: -6.982, longitude: 110.409,
  },
  {
    id: "inc-2", category: "theft", categoryLabel: "Pencurian", title: "Pencurian kendaraan",
    description: "Laporan kehilangan kendaraan di area parkir. Tetap waspada dan gunakan pengamanan tambahan.",
    sourceType: "citizen", coordinate: { latitude: -6.994, longitude: 110.421 }, address: "Jl. Ahmad Yani, Semarang Selatan",
    eventTime: minutesAgo(60), receivedTime: minutesAgo(52), severity: 3, confidence: 0.67, validationStatus: "review",
    evidenceUrls: [], isAnonymous: true, expiresAt: hoursFromNow(10), confirmations: 5,
    risk: "medium", location: "Jl. Ahmad Yani, Semarang Selatan", timeLabel: "1 jam lalu", status: "review", latitude: -6.994, longitude: 110.421,
  },
  {
    id: "inc-3", category: "suspicious_activity", categoryLabel: "Aktivitas mencurigakan", title: "Aktivitas mencurigakan",
    description: "Beberapa warga melaporkan aktivitas mencurigakan di sekitar area. Informasi belum terverifikasi.",
    sourceType: "citizen", coordinate: { latitude: -6.99, longitude: 110.423 }, address: "Simpang Lima, Semarang Selatan",
    eventTime: minutesAgo(120), receivedTime: minutesAgo(110), severity: 2, confidence: 0.42, validationStatus: "pending",
    evidenceUrls: [], isAnonymous: true, expiresAt: hoursFromNow(3), confirmations: 2,
    risk: "low", location: "Simpang Lima, Semarang Selatan", timeLabel: "2 jam lalu", status: "pending", latitude: -6.99, longitude: 110.423,
  },
  {
    id: "inc-4", category: "begal", categoryLabel: "Begal", title: "Perampasan di sekitar Kaligawe",
    description: "Laporan terverifikasi mengenai perampasan pada malam hari. Pengguna disarankan memilih ruas utama.",
    sourceType: "official", coordinate: { latitude: -6.9548, longitude: 110.4545 }, address: "Jl. Kaligawe Raya, Gayamsari",
    eventTime: minutesAgo(45), receivedTime: minutesAgo(40), severity: 4, confidence: 0.94, validationStatus: "verified",
    evidenceUrls: [], isAnonymous: false, expiresAt: hoursFromNow(5), confirmations: 8,
    risk: "high", location: "Jl. Kaligawe Raya, Gayamsari", timeLabel: "45 menit lalu", status: "verified", latitude: -6.9548, longitude: 110.4545,
  },
];

export const seedRiskZones: RiskZone[] = [
  { id: "zone-pemuda", center: { latitude: -6.982, longitude: 110.409 }, radiusMeters: 550, historicalRisk: 48, liveRisk: 82, cctvRisk: 0, finalRisk: 72, level: "high", updatedAt: minutesAgo(5) },
  { id: "zone-simpang", center: { latitude: -6.9905, longitude: 110.4229 }, radiusMeters: 420, historicalRisk: 34, liveRisk: 27, cctvRisk: 0, finalRisk: 31, level: "medium", updatedAt: minutesAgo(8) },
  { id: "zone-kotalama", center: { latitude: -6.9681, longitude: 110.4276 }, radiusMeters: 600, historicalRisk: 20, liveRisk: 12, cctvRisk: 0, finalRisk: 17, level: "low", updatedAt: minutesAgo(12) },
];

export const seedAlerts: AlertItem[] = [
  { id: "alert-1", incidentId: "inc-1", category: "tawuran", title: "Potensi risiko tinggi di rute Anda", body: "Laporan terverifikasi berada sekitar 500 meter di depan. Disarankan menghindari area; informasi dapat berubah.", coordinate: { latitude: -6.982, longitude: 110.409 }, distanceMeters: 500, createdAt: minutesAgo(2), expiresAt: hoursFromNow(2), recommendedAction: "Bandingkan rute alternatif.", risk: "high", read: false, timeLabel: "2 menit lalu" },
  { id: "alert-2", incidentId: "inc-2", category: "theft", title: "Pencurian di sekitar Anda", body: "Terdapat laporan yang sedang ditinjau di Jalan Ahmad Yani. Tetap waspada; informasi dapat berubah.", coordinate: { latitude: -6.994, longitude: 110.421 }, distanceMeters: 900, createdAt: minutesAgo(60), expiresAt: hoursFromNow(8), recommendedAction: "Amankan kendaraan dan pilih area parkir ramai.", risk: "medium", read: false, timeLabel: "1 jam lalu" },
  { id: "alert-3", incidentId: "inc-3", category: "suspicious_activity", title: "Informasi area", body: "Aktivitas mencurigakan telah dilaporkan dan belum terverifikasi.", coordinate: { latitude: -6.99, longitude: 110.423 }, distanceMeters: 1400, createdAt: minutesAgo(120), expiresAt: hoursFromNow(2), recommendedAction: "Tetap waspada dan pantau pembaruan.", risk: "low", read: true, timeLabel: "2 jam lalu" },
];

export const seedReports: SubmittedReport[] = [
  {
    id: "rep-1", publicId: "RSP-2026-0727-0008", category: "theft", categoryLabel: "Pencurian", eventStatus: "completed",
    eventDate: "2026-07-27", eventTime: "21:10", description: "Kendaraan dilaporkan hilang di area parkir.", severity: 3,
    coordinate: { latitude: -6.994, longitude: 110.421 }, address: "Jl. Ahmad Yani, Semarang Selatan", evidence: [], additionalInformation: "",
    isAnonymous: false, accuracyConfirmed: true, status: "verified", submittedAt: "2026-07-27T14:12:00.000Z", updatedAt: "2026-07-27T16:20:00.000Z",
    statusHistory: [
      { status: "pending", label: "Laporan dibuat", timestamp: "2026-07-27T14:12:00.000Z" },
      { status: "review", label: "Sedang diperiksa moderator", timestamp: "2026-07-27T14:30:00.000Z" },
      { status: "verified", label: "Laporan terverifikasi", timestamp: "2026-07-27T16:20:00.000Z" },
    ],
  },
];

export const seedProfile: UserProfile = { id: "user-demo", fullName: "Bagas Pratama", email: "bagas@example.com", verified: true };

export function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}
