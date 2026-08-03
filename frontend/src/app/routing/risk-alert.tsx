import { MapSurface } from "@/components/map/MapSurface";
import { Button, Header, LoadingState, RiskBadge, Screen, StatusBadge } from "@/components/UI";
import { useAlerts, useIncident, useRouteRecommendations } from "@/hooks/queries";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import { formatDistance } from "@/utils/geo";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function RiskAlert() {
  const router = useRouter();
  const origin = useAppStore((state) => state.origin); const destination = useAppStore((state) => state.destination);
  const preference = useAppStore((state) => state.selectedRoutePreference); const selectedId = useAppStore((state) => state.selectedRouteId);
  const updateTrip = useAppStore((state) => state.updateActiveTrip); const trip = useAppStore((state) => state.activeTrip);
  const alertsQuery = useAlerts(); const incidentQuery = useIncident(alertsQuery.data?.[0]?.incidentId);
  const routeQuery = useRouteRecommendations(origin?.coordinate, destination?.coordinate, preference);
  if (routeQuery.isLoading || alertsQuery.isLoading || incidentQuery.isLoading) return <Screen><LoadingState label="Memeriksa dampak peringatan…" /></Screen>;
  const route = routeQuery.data?.find((item) => item.id === selectedId); const incident = incidentQuery.data;
  if (!route || !incident) return <Screen><Header title="Peringatan Perjalanan" onBack={() => router.back()} /><Text>Informasi peringatan tidak lagi tersedia.</Text><Button label="Kembali" onPress={() => router.back()} /></Screen>;
  const continueRoute = () => { if (trip) updateTrip({ alertsReceived: trip.alertsReceived + 1 }); router.back(); };
  return <Screen>
    <Header title="Peringatan Perjalanan" onBack={continueRoute} />
    <MapSurface compact routes={[route]} selectedRouteId={route.id} incidents={[incident]} selectedIncidentId={incident.id} />
    <View style={styles.icon}><Ionicons name="warning" size={38} color={colors.red} /></View><Text style={styles.title}>Potensi risiko di depan</Text><View style={styles.badges}><RiskBadge risk={incident.risk} /><StatusBadge status={incident.validationStatus} /></View>
    <Text style={styles.body}>Laporan {incident.title.toLowerCase()} berada sekitar 450 meter di depan · {incident.timeLabel}. Kejadian berpotensi memengaruhi koridor rute. Alternatif tersedia; informasi dapat berubah.</Text>
    <View style={styles.metrics}><Metric label="Koridor" value={formatDistance(450)} /><Metric label="Risiko" value={incident.risk === "high" ? "Tinggi" : "Sedang"} /><Metric label="Keyakinan" value={`${Math.round(incident.confidence * 100)}%`} /></View>
    <Button label="Hitung Rute Alternatif" onPress={() => { if (trip) updateTrip({ alertsReceived: trip.alertsReceived + 1 }); router.replace("/routing/rerouting"); }} /><Button label="Lihat Detail Kejadian" variant="secondary" onPress={() => router.push(`/incident/${incident.id}`)} /><Button label="Tetap di Rute Ini" variant="ghost" onPress={continueRoute} />
  </Screen>;
}
function Metric({ label, value }: { label: string; value: string }) { return <View style={styles.metric}><Text style={styles.metricLabel}>{label}</Text><Text style={styles.metricValue}>{value}</Text></View>; }
const styles = StyleSheet.create({ icon: { alignSelf: "center", width: 76, height: 76, borderRadius: radius.full, backgroundColor: colors.redSoft, alignItems: "center", justifyContent: "center" }, title: { fontSize: 24, fontWeight: "700", color: colors.red, textAlign: "center" }, badges: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: spacing.sm }, body: { fontSize: 16, lineHeight: 24, color: colors.textSecondary, textAlign: "center" }, metrics: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }, metric: { flex: 1, minWidth: 96, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, alignItems: "center" }, metricLabel: { fontSize: 12, color: colors.textTertiary }, metricValue: { fontSize: 16, fontWeight: "700", color: colors.text, marginTop: spacing.xs } });

