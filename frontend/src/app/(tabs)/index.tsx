import { IncidentCard } from "@/components/IncidentCard";
import { MapSurface } from "@/components/map/MapSurface";
import { Button, ChoiceChip, DemoModeBanner, EmptyState, ErrorState, IconButton, LoadingState, RiskLegend, Screen, SectionTitle } from "@/components/UI";
import { useIncidents, useRiskZones } from "@/hooks/queries";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const incidentsQuery = useIncidents();
  const zonesQuery = useRiskZones();
  const profile = useAppStore((state) => state.profile);
  const coordinate = useAppStore((state) => state.currentCoordinate ?? state.manualCoordinate);
  const locationMode = useAppStore((state) => state.locationMode);
  const filters = useAppStore((state) => state.mapFilters);
  const updateFilters = useAppStore((state) => state.updateMapFilters);
  const [selectedId, setSelectedId] = useState<string>();
  const [expanded, setExpanded] = useState(false);
  const [recenterKey, setRecenterKey] = useState(0);
  const incidents = useMemo(() => (incidentsQuery.data ?? []).filter((incident) => {
    if (filters.categories.length && !filters.categories.includes(incident.category)) return false;
    if ((Date.now() - new Date(incident.eventTime).getTime()) / 3_600_000 > filters.hours) return false;
    if (filters.validation === "verified" && incident.validationStatus !== "verified") return false;
    if (filters.validation === "unverified" && incident.validationStatus === "verified") return false;
    if (filters.minimumRisk === "high" && incident.risk !== "high" && incident.risk !== "critical") return false;
    if (filters.minimumRisk === "medium" && incident.risk === "low") return false;
    return true;
  }), [incidentsQuery.data, filters]);
  const selected = incidents.find((incident) => incident.id === selectedId) ?? incidents[0];
  const retry = () => { incidentsQuery.refetch(); zonesQuery.refetch(); };
  return <Screen scroll={false} style={styles.screen}>
    <View style={styles.top}><View><Text style={styles.hello}>Halo, {profile.fullName.split(" ")[0]}</Text><Text style={styles.sub}>Mari bepergian dengan lebih sadar risiko.</Text></View><IconButton name="notifications-outline" accessibilityLabel="Buka pusat peringatan" onPress={() => router.push("/(tabs)/alerts")} /></View>
    <Pressable onPress={() => router.push("/routing/search")} style={styles.search} accessibilityRole="button" accessibilityLabel="Cari tujuan perjalanan"><Ionicons name="search" size={19} color={colors.textTertiary} /><Text style={styles.searchText}>Mau pergi ke mana?</Text><Ionicons name="options-outline" size={19} color={colors.textSecondary} /></Pressable>
    {locationMode === "demo" ? <View style={styles.banner}><DemoModeBanner /></View> : null}
    <View style={styles.mapWrap}>
      {incidentsQuery.isLoading || zonesQuery.isLoading ? <LoadingState label="Memuat peta risiko…" /> : incidentsQuery.isError || zonesQuery.isError ? <ErrorState body="Peta risiko belum dapat dimuat." onRetry={retry} /> : <MapSurface compact incidents={filters.showIncidents ? incidents : []} riskZones={filters.showRiskZones ? zonesQuery.data : []} userCoordinate={coordinate} selectedIncidentId={selectedId} onIncidentPress={setSelectedId} recenterKey={recenterKey} />}
      <View style={styles.mapActions}><IconButton name="layers-outline" accessibilityLabel="Tampilkan atau sembunyikan area risiko" onPress={() => updateFilters({ showRiskZones: !filters.showRiskZones })} /><IconButton name="locate" accessibilityLabel="Pusatkan ke lokasi saya" filled onPress={() => setRecenterKey((value) => value + 1)} /></View>
      <Pressable style={styles.fab} onPress={() => router.push("/(tabs)/report")} accessibilityRole="button" accessibilityLabel="Buat laporan kejadian"><Ionicons name="add" size={28} color={colors.white} /></Pressable>
    </View>
    <View style={styles.sheet}><View style={styles.handle} /><SectionTitle title={selectedId ? "Pratinjau kejadian" : `Laporan terdekat (${incidents.length})`} action={selectedId ? "Tutup" : expanded ? "Ringkas" : "Lihat semua"} onAction={() => selectedId ? setSelectedId(undefined) : setExpanded((value) => !value)} />
      {!selectedId ? <><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}><ChoiceChip label={filters.hours === 24 ? "24 jam" : "7 hari"} selected={filters.hours === 24} onPress={() => updateFilters({ hours: filters.hours === 24 ? 168 : 24 })} /><ChoiceChip label="Tawuran" selected={filters.categories.includes("tawuran")} onPress={() => updateFilters({ categories: filters.categories.includes("tawuran") ? [] : ["tawuran"] })} /><ChoiceChip label="Terverifikasi" selected={filters.validation === "verified"} onPress={() => updateFilters({ validation: filters.validation === "verified" ? "all" : "verified" })} /><ChoiceChip label="Risiko tinggi" tone="red" selected={filters.minimumRisk === "high"} onPress={() => updateFilters({ minimumRisk: filters.minimumRisk === "high" ? "all" : "high" })} /></ScrollView><RiskLegend updatedLabel={zonesQuery.data?.[0]?.updatedAt ? `Data diperbarui ${new Date(zonesQuery.data[0].updatedAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}` : "Waktu pembaruan belum tersedia"} /></> : null}
      {!selected ? <EmptyState icon="shield-checkmark-outline" title="Tidak ada laporan pada filter ini" body="Ubah filter atau muat ulang data." actionLabel="Reset filter" onAction={() => updateFilters({ validation: "all", minimumRisk: "all" })} /> : selectedId ? <><IncidentCard incident={selected} onPress={() => router.push(`/incident/${selected.id}`)} /><View style={styles.previewActions}><View style={styles.action}><Button label="Detail" variant="secondary" onPress={() => router.push(`/incident/${selected.id}`)} /></View><View style={styles.action}><Button label="Cari Rute" onPress={() => router.push(`/routing/search?avoidIncidentId=${selected.id}`)} /></View></View></> : (expanded ? incidents.slice(0, 2) : [selected]).map((incident) => <IncidentCard key={incident.id} incident={incident} onPress={() => { setSelectedId(incident.id); router.push(`/incident/${incident.id}`); }} />)}
    </View>
  </Screen>;
}

const styles = StyleSheet.create({
  screen: { padding: 0, gap: 0 }, top: { paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: spacing.md, flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: colors.white }, hello: { fontSize: 22, fontWeight: "700", color: colors.text }, sub: { fontSize: 12, color: colors.textSecondary, marginTop: spacing.xs },
  search: { marginHorizontal: spacing.lg, marginBottom: spacing.md, minHeight: 48, paddingHorizontal: spacing.md, borderRadius: radius.md, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, flexDirection: "row", alignItems: "center", gap: spacing.sm }, searchText: { flex: 1, color: colors.textTertiary },
  banner: { paddingHorizontal: spacing.lg, paddingBottom: spacing.sm },
  mapWrap: { flex: 1, minHeight: 320, marginHorizontal: spacing.lg, position: "relative" }, mapActions: { position: "absolute", right: spacing.md, top: spacing.md, gap: spacing.sm }, fab: { position: "absolute", right: spacing.md, bottom: spacing.md, width: 56, height: 56, borderRadius: 28, backgroundColor: colors.brand, alignItems: "center", justifyContent: "center" },
  sheet: { maxHeight: 340, backgroundColor: colors.page, padding: spacing.lg, gap: spacing.md }, handle: { alignSelf: "center", width: 48, height: spacing.xs, borderRadius: radius.sm, backgroundColor: colors.borderStrong }, chips: { gap: spacing.sm, paddingHorizontal: 1 }, previewActions: { flexDirection: "row", gap: spacing.sm, flexWrap: "wrap" }, action: { flex: 1, minWidth: 140 },
});

