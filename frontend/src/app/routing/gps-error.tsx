import { Button, Header, Screen, Toast } from "@/components/UI";
import { expoLocationProvider } from "@/services/providers/location";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import { getErrorMessage } from "@/utils/errors";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
export default function GpsError() {
  const router = useRouter(); const store = useAppStore(); const [message, setMessage] = useState<string>(); const [loading, setLoading] = useState(false);
  const retry = async () => { setLoading(true); try { const permission = await expoLocationProvider.requestForegroundPermission(); store.setLocationPermission(permission.status); if (permission.status !== "granted") return setMessage("Izin lokasi belum diberikan."); store.setCurrentCoordinate(await expoLocationProvider.getCurrentPosition()); store.setLocationMode("real"); router.replace("/routing/navigation"); } catch (reason) { setMessage(getErrorMessage(reason)); } finally { setLoading(false); } };
  return <Screen><Header title="Masalah GPS" onBack={() => router.back()} /><View style={styles.icon}><Ionicons name="navigate-circle-outline" size={82} color={colors.textTertiary} /></View><Text style={styles.title}>Sinyal GPS tidak ditemukan</Text><Text style={styles.body}>Akurasi lokasi rendah atau layanan lokasi nonaktif. WERUH tidak beralih ke lokasi demo secara otomatis.</Text><Toast message={message} tone="error" /><View style={styles.tip}><Text style={styles.tipTitle}>Yang dapat dilakukan</Text><Text style={styles.tipBody}>• Pindah ke area terbuka{`\n`}• Aktifkan layanan lokasi{`\n`}• Periksa izin foreground</Text></View><Button label="Coba Lagi" loading={loading} onPress={retry} /><Button label="Buka Pengaturan" variant="secondary" onPress={() => expoLocationProvider.openSettings()} /><Button label="Pilih Titik Manual" variant="secondary" onPress={() => router.push("/routing/starting-point")} /><Button label="Gunakan Mode Demo" variant="ghost" onPress={() => { store.setLocationMode("demo"); router.replace("/routing/navigation"); }} /></Screen>;
}
const styles = StyleSheet.create({ icon: { alignSelf: "center", width: 170, height: 170, borderRadius: radius.full, backgroundColor: colors.surfaceMuted, alignItems: "center", justifyContent: "center", marginTop: spacing.xl }, title: { fontSize: 24, fontWeight: "700", color: colors.text, textAlign: "center" }, body: { fontSize: 14, lineHeight: 22, color: colors.textSecondary, textAlign: "center" }, tip: { padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border }, tipTitle: { fontSize: 14, fontWeight: "700", color: colors.text }, tipBody: { fontSize: 14, lineHeight: 23, color: colors.textSecondary, marginTop: spacing.sm } });

