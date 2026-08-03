import { EmptyState, ErrorState, Field, Header, LoadingState, Screen, SectionTitle } from "@/components/UI";
import { SEMARANG_CENTER } from "@/config/env";
import { placeSearchProvider } from "@/services/providers/placeSearch";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import type { Place } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function SearchDestination() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const origin = useAppStore((state) => state.origin);
  const current = useAppStore((state) => state.currentCoordinate ?? state.manualCoordinate);
  const saved = useAppStore((state) => state.savedLocations);
  const recent = useAppStore((state) => state.recentLocations);
  const setDestination = useAppStore((state) => state.setDestination);
  const setOrigin = useAppStore((state) => state.setOrigin);
  const addRecent = useAppStore((state) => state.addRecentLocation);
  const clearRecent = useAppStore((state) => state.clearRecentLocations);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true); setError(false);
      placeSearchProvider.search(query).then(setResults).catch(() => setError(true)).finally(() => setLoading(false));
    }, 280);
    return () => clearTimeout(timer);
  }, [query]);
  const choose = (place: Place) => {
    const fallbackCoordinate = current ?? SEMARANG_CENTER;
    if (!origin) setOrigin({ id: current ? "current-location" : "demo-origin", name: current ? "Lokasi saya" : "Lokasi demo", address: current ? "Posisi perangkat saat ini" : "Pusat Kota Semarang", district: "Semarang", category: "Lokasi", coordinate: fallbackCoordinate });
    setDestination(place); addRecent(place); router.push("/routing/comparison");
  };
  const shown = query.trim() ? results : recent.length ? recent : results.slice(0, 5);
  return <Screen>
    <Header title="Cari Tujuan" onBack={() => router.back()} />
    <Pressable onPress={() => router.push("/routing/starting-point")} style={styles.locationField} accessibilityRole="button" accessibilityLabel={`Ubah lokasi awal, ${origin?.name ?? (current ? "Lokasi saya" : "belum dipilih")}`}><View style={styles.originDot} /><View style={styles.flex}><Text style={styles.small}>Lokasi awal</Text><Text style={styles.value}>{origin?.name ?? (current ? "Lokasi saya" : "Belum dipilih")}</Text></View><Ionicons name="chevron-forward" size={18} color={colors.textTertiary} /></Pressable>
    <Field label="Tujuan perjalanan" value={query} onChangeText={setQuery} placeholder="Nama, alamat, kecamatan, atau kategori" icon="search" />
    <Pressable style={styles.mapChoice} onPress={() => router.push("/routing/starting-point?mode=destination")} accessibilityRole="button" accessibilityLabel="Pilih tujuan melalui peta"><Ionicons name="map-outline" size={21} color={colors.brand} /><Text style={styles.mapChoiceText}>Pilih tujuan di peta</Text><Ionicons name="chevron-forward" size={18} color={colors.textTertiary} /></Pressable>
    {!query && recent.length ? <SectionTitle title="Pencarian terbaru" action="Hapus" onAction={clearRecent} /> : <SectionTitle title={query ? "Hasil pencarian" : "Rekomendasi Semarang"} />}
    {loading ? <LoadingState label="Mencari tempat…" /> : error ? <ErrorState body="Pencarian lokal belum dapat dimuat." onRetry={() => setQuery((value) => `${value} `)} /> : !shown.length ? <EmptyState icon="search-outline" title="Tempat tidak ditemukan" body="Coba nama tempat, alamat, kecamatan, atau kategori lain." actionLabel="Hapus pencarian" onAction={() => setQuery("")} /> : shown.map((place) => <PlaceRow key={place.id} place={place} onPress={() => choose(place)} />)}
    {!query && saved.length ? <><SectionTitle title="Tempat tersimpan" />{saved.map((place) => <PlaceRow key={place.id} place={place} onPress={() => choose(place)} />)}</> : null}
  </Screen>;
}

function PlaceRow({ place, onPress }: { place: Place; onPress: () => void }) { return <Pressable onPress={onPress} style={styles.place} accessibilityRole="button" accessibilityLabel={`Pilih ${place.savedLabel ?? place.name}, ${place.address}, ${place.district}`}><View style={styles.placeIcon}><Ionicons name={place.category === "Transportasi" ? "train-outline" : place.category === "Pendidikan" ? "school-outline" : place.savedLabel === "Rumah" ? "home-outline" : "location-outline"} size={21} color={colors.brand} /></View><View style={styles.flex}><Text style={styles.placeTitle}>{place.savedLabel ?? place.name}</Text><Text style={styles.placeAddress}>{place.address} · {place.district}</Text></View><Ionicons name="chevron-forward" size={18} color={colors.textTertiary} /></Pressable>; }
const styles = StyleSheet.create({ locationField: { minHeight: 56, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white, paddingHorizontal: spacing.md, flexDirection: "row", alignItems: "center", gap: spacing.md }, originDot: { width: 10, height: 10, borderRadius: radius.full, backgroundColor: colors.mapOrigin }, flex: { flex: 1 }, small: { fontSize: 12, lineHeight: 16, color: colors.textTertiary }, value: { fontSize: 16, lineHeight: 24, fontWeight: "700", color: colors.text, marginTop: spacing.xs }, mapChoice: { minHeight: 48, flexDirection: "row", alignItems: "center", gap: spacing.md, paddingHorizontal: spacing.md, borderRadius: radius.md, backgroundColor: colors.brandSoft }, mapChoiceText: { flex: 1, fontSize: 14, lineHeight: 20, color: colors.brand, fontWeight: "700" }, place: { minHeight: 64, borderRadius: radius.md, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, padding: spacing.md, flexDirection: "row", alignItems: "center", gap: spacing.md }, placeIcon: { width: 48, height: 48, borderRadius: radius.md, backgroundColor: colors.brandSoft, alignItems: "center", justifyContent: "center" }, placeTitle: { fontSize: 16, lineHeight: 24, fontWeight: "700", color: colors.text }, placeAddress: { fontSize: 14, lineHeight: 20, color: colors.textSecondary, marginTop: spacing.xs } });

