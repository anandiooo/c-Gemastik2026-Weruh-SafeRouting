import { MapSurface } from "@/components/map/MapSurface";
import { RouteCard } from "@/components/RouteCard";
import { Button, ChoiceChip, DemoModeBanner, ErrorState, Header, LoadingState, Screen, SectionTitle } from "@/components/UI";
import { useRouteRecommendations } from "@/hooks/queries";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing } from "@/theme/tokens";
import { getErrorMessage } from "@/utils/errors";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function RouteComparison() {
  const router = useRouter();
  const origin = useAppStore((state) => state.origin);
  const destination = useAppStore((state) => state.destination);
  const preference = useAppStore((state) => state.selectedRoutePreference);
  const setPreference = useAppStore((state) => state.setRoutePreference);
  const selectedId = useAppStore((state) => state.selectedRouteId);
  const setSelected = useAppStore((state) => state.setSelectedRouteId);
  const setTrip = useAppStore((state) => state.setActiveTrip);
  const locationMode = useAppStore((state) => state.locationMode);
  const query = useRouteRecommendations(origin?.coordinate, destination?.coordinate, preference);
  useEffect(() => { if (query.data?.length && !query.data.some((route) => route.id === selectedId)) setSelected(query.data.find((route) => route.recommended)?.id ?? query.data[0].id); }, [query.data, selectedId, setSelected]);
  if (!origin || !destination) return <Screen><Header title="Pilihan Rute" onBack={() => router.back()} /><ErrorState title="Titik perjalanan belum lengkap" body="Pilih titik awal dan tujuan sebelum meminta rute jalan." onRetry={() => router.replace("/routing/search")} /></Screen>;
  const selected = query.data?.find((route) => route.id === selectedId);
  const start = () => { if (!selected) return; setTrip({ routeId: selected.id, startedAt: new Date().toISOString(), progress: 0, paused: false, alertsReceived: 0, rerouteCount: 0 }); router.push("/routing/navigation"); };
  return <Screen>
    <Header title="Pilihan Rute" onBack={() => router.back()} />
    <View style={styles.points}><Text style={styles.from}>● {origin.name}</Text><Text style={styles.to}>◆ {destination.name}</Text></View>{locationMode === "demo" ? <DemoModeBanner /> : null}
    <View style={styles.preferences}><ChoiceChip label="Paling cepat" selected={preference === "fastest"} onPress={() => setPreference("fastest")} /><ChoiceChip label="Seimbang" selected={preference === "balanced"} onPress={() => setPreference("balanced")} /><ChoiceChip label="Risiko terendah" tone="green" selected={preference === "safest"} onPress={() => setPreference("safest")} /></View>
    {query.isLoading ? <LoadingState label="Meminta alternatif jalan dan menghitung risiko…" /> : query.isError ? <ErrorState title="Rute belum tersedia" body={getErrorMessage(query.error)} onRetry={() => query.refetch()} /> : !query.data?.length ? <ErrorState title="Rute tidak ditemukan" body="Pilih titik perjalanan lain dan coba kembali." onRetry={() => router.replace("/routing/search")} /> : <><MapSurface compact routes={query.data} selectedRouteId={selectedId} origin={origin.coordinate} destination={destination.coordinate} fitKey={1} /><SectionTitle title="Alternatif rute (akses tanpa peta)" />{query.data.map((route) => <RouteCard key={route.id} route={route} selected={route.id === selectedId} onPress={() => setSelected(route.id)} />)}<Text style={styles.note}>Skor adalah estimasi prototipe berdasarkan jarak, usia, keparahan, keyakinan, dan verifikasi laporan. Kondisi lapangan dapat berubah.</Text><Button label="Lihat Penjelasan Rute" variant="secondary" disabled={!selected} onPress={() => router.push("/routing/detail")} /><Button label="Mulai Perjalanan" disabled={!selected} onPress={start} /></>}
  </Screen>;
}
const styles = StyleSheet.create({ points: { gap: spacing.sm }, from: { fontSize: 14, lineHeight: 20, fontWeight: "700", color: colors.mapOrigin }, to: { fontSize: 14, lineHeight: 20, fontWeight: "700", color: colors.mapDestination }, preferences: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }, note: { fontSize: 14, lineHeight: 20, color: colors.textSecondary, textAlign: "center", marginVertical: spacing.sm } });

