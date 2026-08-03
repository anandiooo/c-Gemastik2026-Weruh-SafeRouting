import { MapSurface } from "@/components/map/MapSurface";
import { Button, Card, ErrorState, Header, LoadingState, Screen } from "@/components/UI";
import { useRouteRecommendations } from "@/hooks/queries";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Rerouting() {
  const router = useRouter(); const origin = useAppStore((state) => state.origin); const destination = useAppStore((state) => state.destination);
  const oldId = useAppStore((state) => state.selectedRouteId); const setSelected = useAppStore((state) => state.setSelectedRouteId); const setPreference = useAppStore((state) => state.setRoutePreference);
  const trip = useAppStore((state) => state.activeTrip); const updateTrip = useAppStore((state) => state.updateActiveTrip);
  const currentQuery = useRouteRecommendations(origin?.coordinate, destination?.coordinate, "balanced"); const saferQuery = useRouteRecommendations(origin?.coordinate, destination?.coordinate, "safest");
  if (currentQuery.isLoading || saferQuery.isLoading) return <Screen><Header title="Perubahan Rute" onBack={() => router.back()} /><LoadingState label="Menghitung ulang rute jalan…" /></Screen>;
  if (currentQuery.isError || saferQuery.isError) return <Screen><Header title="Perubahan Rute" onBack={() => router.back()} /><ErrorState body="Alternatif rute belum dapat dihitung." onRetry={() => { currentQuery.refetch(); saferQuery.refetch(); }} /></Screen>;
  const oldRoute = currentQuery.data?.find((item) => item.id === oldId) ?? currentQuery.data?.[0]; const newRoute = saferQuery.data?.find((item) => item.preference === "safest") ?? saferQuery.data?.find((item) => item.id !== oldId) ?? saferQuery.data?.[0];
  if (!oldRoute || !newRoute) return <Screen><ErrorState body="Tidak ada alternatif jalan yang valid." onRetry={() => router.back()} /></Screen>;
  const accept = () => { setSelected(newRoute.id); setPreference("safest"); if (trip) updateTrip({ routeId: newRoute.id, rerouteCount: trip.rerouteCount + 1 }); router.replace("/routing/navigation"); };
  return <Screen><Header title="Perubahan Rute" onBack={() => router.back()} /><View style={styles.banner}><Ionicons name="git-compare-outline" size={28} color={colors.amber} /><View><Text style={styles.bannerTitle}>Alternatif ditemukan</Text><Text style={styles.bannerBody}>Bandingkan estimasi, lalu pilih secara sadar.</Text></View></View><MapSurface compact routes={[oldRoute, newRoute]} selectedRouteId={newRoute.id} origin={origin?.coordinate} destination={destination?.coordinate} fitKey={1} />
    <View style={styles.row}><Card style={styles.routeCard}><Text style={styles.label}>Rute lama</Text><Text style={styles.value}>{oldRoute.duration} menit</Text><Text style={styles.meta}>Risiko {oldRoute.riskScore.toFixed(1)}</Text></Card><Card style={styles.routeCard}><Text style={styles.label}>Rute baru</Text><Text style={styles.value}>{newRoute.duration} menit</Text><Text style={styles.meta}>Risiko {newRoute.riskScore.toFixed(1)}</Text></Card></View>
    <Card><Text style={styles.summary}>Estimasi perubahan risiko: {Math.max(0, oldRoute.riskScore - newRoute.riskScore).toFixed(1)} poin lebih rendah.</Text><Text style={styles.meta}>Perubahan waktu: {newRoute.duration - oldRoute.duration >= 0 ? "+" : ""}{newRoute.duration - oldRoute.duration} menit. Nilai merupakan estimasi prototipe.</Text></Card>
    <Button label="Gunakan Rute Baru" onPress={accept} /><Button label="Tetap di Rute Lama" variant="secondary" onPress={() => router.replace("/routing/navigation")} />
  </Screen>;
}
const styles = StyleSheet.create({ banner: { borderRadius: radius.lg, padding: spacing.lg, backgroundColor: colors.amberSoft, flexDirection: "row", gap: spacing.md, alignItems: "center" }, bannerTitle: { fontSize: 16, fontWeight: "700", color: colors.text }, bannerBody: { fontSize: 14, lineHeight: 20, color: colors.textSecondary, marginTop: spacing.xs }, row: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md }, routeCard: { flex: 1, minWidth: 150 }, label: { fontSize: 14, color: colors.textSecondary }, value: { fontSize: 20, fontWeight: "700", color: colors.text }, meta: { fontSize: 14, lineHeight: 20, color: colors.textSecondary }, summary: { fontSize: 16, lineHeight: 24, fontWeight: "700", color: colors.successStrong } });

