import { Button, PermissionState, Screen, Toast } from "@/components/UI";
import { expoLocationProvider } from "@/services/providers/location";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import { getErrorMessage } from "@/utils/errors";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function LocationPermission() {
  const router = useRouter();
  const permission = useAppStore((state) => state.locationPermission);
  const setPermission = useAppStore((state) => state.setLocationPermission);
  const setMode = useAppStore((state) => state.setLocationMode);
  const setCoordinate = useAppStore((state) => state.setCurrentCoordinate);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const next = () => router.replace("/(auth)/notification-permission");
  const request = async () => { setLoading(true); setError(undefined); try { const result = await expoLocationProvider.requestForegroundPermission(); setPermission(result.status); if (result.status === "granted") { setCoordinate(await expoLocationProvider.getCurrentPosition()); setMode("real"); next(); } } catch (reason) { setError(getErrorMessage(reason)); } finally { setLoading(false); } };
  const demo = () => { setMode("demo"); setPermission("denied"); next(); };
  if (permission === "denied" || permission === "blocked") return <Screen><PermissionState title={permission === "blocked" ? "Izin lokasi diblokir" : "Izin lokasi belum diberikan"} body="WERUH tidak mengganti lokasi asli dengan lokasi palsu. Pilih manual, buka pengaturan, atau aktifkan mode demo secara eksplisit." onRetry={permission === "denied" ? request : undefined} onSettings={() => expoLocationProvider.openSettings()} onManual={() => router.push("/routing/starting-point?permissionFlow=1")} onDemo={demo} /></Screen>;
  return <Screen style={styles.wrap}>
    <View style={styles.icon}><Ionicons name="location" size={80} color={colors.brand} /></View><Text style={styles.title}>Izinkan akses lokasi</Text><Text style={styles.body}>Lokasi digunakan untuk menampilkan laporan sekitar dan menghitung rute. Hanya lokasi foreground yang diminta.</Text><Toast message={error} tone="error" />
    <View style={styles.actions}><Button label="Izinkan Lokasi" loading={loading} onPress={request} /><Button label="Pilih Manual" variant="secondary" onPress={() => router.push("/routing/starting-point?permissionFlow=1")} /><Button label="Gunakan Lokasi Demo" variant="ghost" onPress={demo} /></View>
  </Screen>;
}
const styles = StyleSheet.create({ wrap: { alignItems: "center", justifyContent: "center", paddingHorizontal: spacing.xxl }, icon: { width: 180, height: 180, borderRadius: radius.full, backgroundColor: colors.brandSoft, alignItems: "center", justifyContent: "center" }, title: { fontSize: 27, fontWeight: "700", color: colors.text, marginTop: spacing.xl, textAlign: "center" }, body: { fontSize: 16, lineHeight: 23, color: colors.textSecondary, textAlign: "center", marginTop: spacing.md }, actions: { alignSelf: "stretch", gap: spacing.sm, marginTop: spacing.xxl } });

