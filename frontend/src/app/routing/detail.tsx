import { MapSurface } from "@/components/map/MapSurface";
import { Button, Card, ErrorState, Header, LoadingState, RiskBadge, Screen, SectionTitle } from "@/components/UI";
import { useRouteRecommendations } from "@/hooks/queries";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function RouteDetail() {
  const router = useRouter();
  const origin = useAppStore((state) => state.origin);
  const destination = useAppStore((state) => state.destination);
  const preference = useAppStore((state) => state.selectedRoutePreference);
  const selectedId = useAppStore((state) => state.selectedRouteId);
  const setTrip = useAppStore((state) => state.setActiveTrip);
  const query = useRouteRecommendations(origin?.coordinate, destination?.coordinate, preference);
  if (query.isLoading) return <Screen><Header title="Detail Rute" onBack={() => router.back()} /><LoadingState /></Screen>;
  const route = query.data?.find((item) => item.id === selectedId);
  if (!origin || !destination || query.isError || !route) return <Screen><Header title="Detail Rute" onBack={() => router.back()} /><ErrorState body="Rute pilihan tidak tersedia. Pilih ulang dari perbandingan rute." onRetry={() => router.replace("/routing/comparison")} /></Screen>;
  const start = () => { setTrip({ routeId: route.id, startedAt: new Date().toISOString(), progress: 0, paused: false, alertsReceived: 0, rerouteCount: 0 }); router.push("/routing/navigation"); };
  return <Screen>
    <Header title="Detail Rute" onBack={() => router.back()} />
    <MapSurface compact routes={[route]} selectedRouteId={route.id} origin={origin.coordinate} destination={destination.coordinate} fitKey={1} />
    <Card><View style={styles.top}><View><Text style={styles.kicker}>{route.name}</Text><Text style={styles.main}>{route.duration} menit · {route.distance.toFixed(1)} km</Text></View><RiskBadge risk={route.risk} /></View><Text style={styles.arrive}>Estimasi risiko {route.riskScore.toFixed(1)}/100 · puncak segmen {route.maximumSegmentRisk.toFixed(1)}/100</Text></Card>
    <Card><SectionTitle title="Mengapa rute ini?" />{route.explanation.map((reason, index) => <Reason key={reason} icon={index === 0 ? "time" : index === 1 ? "shield-checkmark" : index === 2 ? "git-compare" : "information-circle"} text={reason} />)}</Card>
    <Card><SectionTitle title="Dampak perbandingan" /><Text style={styles.body}>Tambahan waktu: {route.travelTimeOverheadPercent}%</Text><Text style={styles.body}>Laporan aktif dihindari: {route.avoidedIncidentIds.length}</Text><Text style={styles.body}>Area risiko tinggi dihindari: {route.avoidedHighRiskZoneIds.length}</Text>{route.avoidedIncidentIds[0] ? <Button label="Lihat Kejadian yang Dihindari" variant="ghost" onPress={() => router.push(`/incident/${route.avoidedIncidentIds[0]}`)} /> : null}</Card>
    <Card><SectionTitle title="Batasan estimasi" /><Text style={styles.body}>WERUH adalah sistem pendukung keputusan. Rute berisiko lebih rendah tidak berarti bebas risiko dan informasi dapat berubah.</Text></Card>
    <Button label="Mulai Perjalanan" onPress={start} /><Button label="Pilih Rute Lain" variant="secondary" onPress={() => router.back()} />
  </Screen>;
}
function Reason({ icon, text }: { icon: React.ComponentProps<typeof Ionicons>["name"]; text: string }) { return <View style={styles.reason}><View style={styles.reasonIcon}><Ionicons name={icon} size={21} color={colors.actionPrimary} /></View><Text style={styles.reasonText}>{text}</Text></View>; }
const styles = StyleSheet.create({ top: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", gap: spacing.md }, kicker: { fontSize: 14, color: colors.textSecondary }, main: { fontSize: 22, lineHeight: 28, fontWeight: "700", color: colors.text, marginTop: spacing.xs }, arrive: { fontSize: 14, lineHeight: 20, color: colors.textSecondary }, reason: { flexDirection: "row", gap: spacing.md, alignItems: "center" }, reasonIcon: { width: 48, height: 48, borderRadius: radius.md, backgroundColor: colors.actionPrimarySoft, alignItems: "center", justifyContent: "center" }, reasonText: { flex: 1, fontSize: 16, lineHeight: 24, color: colors.textSecondary }, body: { fontSize: 16, lineHeight: 24, color: colors.textSecondary } });

