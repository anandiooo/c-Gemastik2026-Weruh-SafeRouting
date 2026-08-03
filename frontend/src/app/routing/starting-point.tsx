import { MapSurface } from "@/components/map/MapSurface";
import { Button, DemoModeBanner, Header, Screen, Toast } from "@/components/UI";
import { SEMARANG_CENTER } from "@/config/env";
import { demoLocationProvider, expoLocationProvider } from "@/services/providers/location";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import type { Coordinate, Place } from "@/types";
import { getErrorMessage } from "@/utils/errors";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function StartingPoint() {
  const { mode, permissionFlow } = useLocalSearchParams<{ mode?: string; permissionFlow?: string }>();
  const destinationMode = mode === "destination";
  const router = useRouter();
  const store = useAppStore();
  const choices = [
    ...(store.currentCoordinate ? [{ id: "current", name: "Lokasi saya", address: "Posisi perangkat saat ini", district: "Semarang", category: "Lokasi", coordinate: store.currentCoordinate }] : []),
    ...store.savedLocations,
    ...store.recentLocations.slice(0, 2),
  ];
  const [selected, setSelected] = useState<Place | undefined>(destinationMode ? store.destination : store.origin ?? choices[0]);
  const [error, setError] = useState<string>();
  const chooseCoordinate = async (coordinate: Coordinate) => { let address = `${coordinate.latitude.toFixed(5)}, ${coordinate.longitude.toFixed(5)}`; try { address = await (store.demoMode ? demoLocationProvider : expoLocationProvider).reverseGeocode(coordinate); } catch {} setSelected({ id: `manual-${coordinate.latitude}-${coordinate.longitude}`, name: destinationMode ? "Tujuan pilihan" : "Titik pilihan", address, district: "Semarang", category: "Pilihan peta", coordinate }); };
  const useDemo = () => { store.setLocationMode("demo"); setSelected({ id: "demo-location", name: "Lokasi demo", address: "Pusat Kota Semarang", district: "Semarang Tengah", category: "Demo", coordinate: SEMARANG_CENTER }); };
  const confirm = () => {
    if (!selected) return setError("Pilih satu lokasi untuk melanjutkan.");
    if (destinationMode) { store.setDestination(selected); store.addRecentLocation(selected); if (store.origin) router.replace("/routing/comparison"); else router.replace("/routing/search"); return; }
    store.setOrigin(selected);
    if (selected.id.startsWith("manual")) { store.setManualCoordinate(selected.coordinate); store.setLocationMode("manual"); }
    if (permissionFlow === "1") router.replace("/(auth)/notification-permission"); else router.back();
  };
  return <Screen scroll={false}>
    <Header title={destinationMode ? "Pilih Tujuan" : "Pilih Titik Awal"} subtitle="Ketuk peta atau pilih lokasi tersimpan" onBack={() => router.back()} />
    <MapSurface compact selectedCoordinate={selected?.coordinate} onSelectCoordinate={chooseCoordinate} onSelectedCoordinateChange={chooseCoordinate} />
    <View style={styles.sheet}><Toast message={error} tone="error" /><Text style={styles.title}>{destinationMode ? "Tujuan perjalanan" : "Titik awal perjalanan"}</Text>
      {choices.map((place) => <Pressable key={place.id} onPress={() => setSelected(place)} style={styles.option} accessibilityRole="radio" accessibilityLabel={`${place.savedLabel ?? place.name}, ${place.address}`} accessibilityState={{ selected: selected?.id === place.id }}><View style={styles.icon}><Ionicons name={place.id === "current" ? "locate" : place.savedLabel === "Rumah" ? "home-outline" : "location-outline"} size={20} color={selected?.id === place.id ? colors.brand : colors.textSecondary} /></View><View style={styles.flex}><Text style={styles.label}>{place.savedLabel ?? place.name}</Text><Text style={styles.address}>{place.address}</Text></View><Ionicons name={selected?.id === place.id ? "radio-button-on" : "radio-button-off"} size={21} color={selected?.id === place.id ? colors.brand : colors.borderStrong} /></Pressable>)}
      <Pressable onPress={useDemo} style={styles.option} accessibilityRole="radio" accessibilityLabel="Lokasi demo Semarang" accessibilityState={{ selected: selected?.id === "demo-location" }}><View style={styles.icon}><Ionicons name="flask-outline" size={20} color={colors.amber} /></View><View style={styles.flex}><Text style={styles.label}>Lokasi demo Semarang</Text><Text style={styles.address}>Mode simulasi ditampilkan secara eksplisit</Text></View></Pressable>{selected?.id === "demo-location" ? <DemoModeBanner /> : null}
      <Button label="Lanjut" disabled={!selected} onPress={confirm} />{!selected ? <Text style={styles.disabledReason}>Pilih titik awal atau ketuk peta agar tombol aktif.</Text> : null}
    </View>
  </Screen>;
}
const styles = StyleSheet.create({ sheet: { gap: spacing.md, backgroundColor: colors.white, borderRadius: radius.xl, padding: spacing.lg, marginTop: -spacing.sm, flex: 1 }, title: { fontSize: 20, lineHeight: 26, fontWeight: "700", color: colors.text }, option: { minHeight: 56, paddingVertical: spacing.xs, flexDirection: "row", alignItems: "center", gap: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border }, icon: { width: 48, height: 48, borderRadius: radius.md, backgroundColor: colors.surfaceMuted, alignItems: "center", justifyContent: "center" }, flex: { flex: 1 }, label: { fontSize: 16, lineHeight: 24, fontWeight: "700", color: colors.text }, address: { fontSize: 14, lineHeight: 20, color: colors.textSecondary, marginTop: spacing.xs }, disabledReason: { textAlign: "center", fontSize: 14, lineHeight: 20, color: colors.textSecondary } });

