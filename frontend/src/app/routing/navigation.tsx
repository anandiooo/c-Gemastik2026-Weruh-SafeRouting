import { MapSurface } from "@/components/map/MapSurface";
import { ConfirmationModal, DemoModeBanner, ErrorState, LoadingState, Screen } from "@/components/UI";
import { useRouteRecommendations } from "@/hooks/queries";
import { demoLocationProvider, expoLocationProvider } from "@/services/providers/location";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import { formatDistance } from "@/utils/geo";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Navigation() {
  const router = useRouter();
  const origin = useAppStore((state) => state.origin);
  const destination = useAppStore((state) => state.destination);
  const preference = useAppStore((state) => state.selectedRoutePreference);
  const routeId = useAppStore((state) => state.selectedRouteId);
  const trip = useAppStore((state) => state.activeTrip);
  const updateTrip = useAppStore((state) => state.updateActiveTrip);
  const mode = useAppStore((state) => state.locationMode);
  const current = useAppStore((state) => state.currentCoordinate);
  const setCurrent = useAppStore((state) => state.setCurrentCoordinate);
  const query = useRouteRecommendations(origin?.coordinate, destination?.coordinate, preference);
  const [recenterKey, setRecenterKey] = useState(0);
  const [fitKey, setFitKey] = useState(1);
  const [speaker, setSpeaker] = useState(true);
  const [confirmStop, setConfirmStop] = useState(false);
  const route = query.data?.find((item) => item.id === routeId);
  useEffect(() => {
    if (!trip || trip.paused || mode !== "demo") return;
    const timer = setInterval(() => updateTrip({ progress: Math.min(1, trip.progress + 0.025) }), 1000);
    return () => clearInterval(timer);
  }, [trip?.progress, trip?.paused, mode, updateTrip]);
  useEffect(() => {
    if (!trip || mode === "manual") return;
    let stop: (() => void) | undefined;
    (mode === "demo" ? demoLocationProvider : expoLocationProvider).watchPosition(setCurrent).then((cleanup) => { stop = cleanup; }).catch(() => { if (mode === "real") router.push("/routing/gps-error"); });
    return () => stop?.();
  }, [mode, routeId]);
  useEffect(() => { if (trip?.progress === 1 && !trip.completedAt) { updateTrip({ completedAt: new Date().toISOString() }); router.replace("/routing/summary"); } }, [trip?.progress, trip?.completedAt]);
  const routePosition = useMemo(() => route ? route.coordinates[Math.min(route.coordinates.length - 1, Math.floor((trip?.progress ?? 0) * (route.coordinates.length - 1)))] : undefined, [route, trip?.progress]);
  if (query.isLoading) return <Screen><LoadingState label="Menyiapkan navigasi…" /></Screen>;
  if (!route || !trip || !origin || !destination) return <Screen><ErrorState body="Perjalanan aktif tidak ditemukan." onRetry={() => router.replace("/routing/comparison")} /></Screen>;
  const remainingDistance = route.distanceMeters * (1 - trip.progress);
  const remainingSeconds = route.durationSeconds * (1 - trip.progress);
  const stopTrip = () => { updateTrip({ completedAt: new Date().toISOString() }); setConfirmStop(false); router.replace("/routing/summary"); };
  return <Screen scroll={false} style={styles.screen}>
    <View style={styles.instruction}><Ionicons name="arrow-forward" size={38} color={colors.white} /><View style={styles.flex}><Text style={styles.distance}>{formatDistance(Math.max(80, remainingDistance * 0.08))}</Text><Text style={styles.road}>{destination.name} · ikuti rute yang dipilih</Text></View><Pressable onPress={() => setSpeaker((value) => !value)} style={styles.touch} accessibilityRole="button" accessibilityLabel={speaker ? "Matikan petunjuk suara" : "Aktifkan petunjuk suara"} accessibilityState={{ checked: speaker }}><Ionicons name={speaker ? "volume-high" : "volume-mute"} size={24} color={colors.white} /></Pressable></View>
    <View style={styles.map}><MapSurface routes={[route]} selectedRouteId={route.id} origin={origin.coordinate} destination={destination.coordinate} userCoordinate={current ?? routePosition} recenterKey={recenterKey} fitKey={fitKey} /><View style={styles.mapControls}><Pressable style={styles.mapButton} onPress={() => setRecenterKey((value) => value + 1)} accessibilityRole="button" accessibilityLabel="Pusatkan peta ke lokasi saat ini"><Ionicons name="locate" size={22} color={colors.blue} /></Pressable><Pressable style={styles.mapButton} onPress={() => setFitKey((value) => value + 1)} accessibilityRole="button" accessibilityLabel="Tampilkan seluruh rute"><Ionicons name="map-outline" size={22} color={colors.text} /></Pressable></View><Pressable style={styles.report} onPress={() => router.push("/(tabs)/report")} accessibilityRole="button" accessibilityLabel="Laporkan kejadian selama perjalanan"><Ionicons name="camera" size={22} color={colors.text} /></Pressable></View>
    <View style={styles.sheet}>{mode === "demo" ? <DemoModeBanner /> : null}<View><Text style={styles.eta}>{Math.max(1, Math.ceil(remainingSeconds / 60))} menit</Text><Text style={styles.meta}>{formatDistance(remainingDistance)} tersisa · estimasi risiko relatif {route.riskScore.toFixed(0)}/100 · {Math.round(trip.progress * 100)}%</Text></View><View style={styles.progress}><View style={[styles.progressFill, { width: `${Math.round(trip.progress * 100)}%` }]} /></View>
      <View style={styles.actions}><Pressable style={styles.circle} onPress={() => updateTrip({ paused: !trip.paused })} accessibilityRole="button" accessibilityLabel={trip.paused ? "Lanjutkan perjalanan demo" : "Jeda perjalanan demo"}><Ionicons name={trip.paused ? "play" : "pause"} size={24} color={colors.text} /></Pressable><Pressable style={styles.end} onPress={() => setConfirmStop(true)} accessibilityRole="button" accessibilityLabel="Akhiri perjalanan"><Text style={styles.endText}>Akhiri</Text></Pressable><Pressable style={styles.circle} onPress={() => router.push("/routing/risk-alert")} accessibilityRole="button" accessibilityLabel="Buka contoh peringatan risiko"><Ionicons name="warning-outline" size={24} color={colors.red} /></Pressable><Pressable style={styles.circle} onPress={() => router.push("/routing/rerouting")} accessibilityRole="button" accessibilityLabel="Hitung perubahan rute"><Ionicons name="git-compare-outline" size={24} color={colors.blue} /></Pressable></View>
    </View>
    <ConfirmationModal visible={confirmStop} title="Akhiri perjalanan?" body="Ringkasan akan dibuat dari progres perjalanan saat ini." confirmLabel="Akhiri" destructive onConfirm={stopTrip} onCancel={() => setConfirmStop(false)} />
  </Screen>;
}
const styles = StyleSheet.create({ screen: { padding: 0, gap: 0, backgroundColor: colors.white }, instruction: { minHeight: 112, paddingHorizontal: spacing.lg, paddingTop: spacing.lg, backgroundColor: colors.actionPrimary, flexDirection: "row", alignItems: "center", gap: spacing.md }, flex: { flex: 1 }, touch: { minWidth: 48, minHeight: 48, alignItems: "center", justifyContent: "center" }, distance: { fontSize: 26, fontWeight: "700", color: colors.white }, road: { fontSize: 14, color: colors.white, marginTop: spacing.xs }, map: { flex: 1, margin: spacing.lg, position: "relative" }, mapControls: { position: "absolute", right: spacing.md, top: spacing.md, gap: spacing.sm }, mapButton: { width: 48, height: 48, borderRadius: radius.full, backgroundColor: colors.white, alignItems: "center", justifyContent: "center" }, report: { position: "absolute", left: spacing.md, bottom: spacing.md, width: 52, height: 52, borderRadius: radius.full, backgroundColor: colors.white, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: colors.border }, sheet: { padding: spacing.lg, borderTopWidth: 1, borderTopColor: colors.border, gap: spacing.md }, eta: { fontSize: 25, fontWeight: "700", color: colors.text }, meta: { fontSize: 14, lineHeight: 20, color: colors.textSecondary, marginTop: spacing.xs }, progress: { height: 6, borderRadius: radius.full, backgroundColor: colors.surfaceMuted, overflow: "hidden" }, progressFill: { height: 6, backgroundColor: colors.actionPrimary }, actions: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing.sm }, circle: { width: 52, height: 52, borderRadius: radius.full, backgroundColor: colors.surfaceMuted, alignItems: "center", justifyContent: "center" }, end: { flex: 1, maxWidth: 130, minHeight: 52, borderRadius: radius.full, backgroundColor: colors.danger, alignItems: "center", justifyContent: "center" }, endText: { fontSize: 16, fontWeight: "700", color: colors.white } });

