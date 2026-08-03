import * as Notifications from "expo-notifications";
import { Linking, StyleSheet, Text, View } from "react-native";
import { Button, Screen, Toast } from "@/components/UI";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import { getErrorMessage } from "@/utils/errors";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function NotificationPermission() {
  const router = useRouter();
  const settings = useAppStore((state) => state.notificationSettings);
  const update = useAppStore((state) => state.updateNotificationSettings);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string>();
  const next = () => router.replace("/(tabs)");
  const request = async () => { setLoading(true); setMessage(undefined); try { const result = await Notifications.requestPermissionsAsync(); const granted = result.granted || result.status === "granted"; update({ devicePermission: granted ? "granted" : "denied", masterEnabled: granted }); if (granted) next(); else setMessage("Izin perangkat ditolak. Notifikasi dalam aplikasi tetap dapat dilihat dari Pusat Peringatan."); } catch (reason) { update({ devicePermission: "denied", masterEnabled: false }); setMessage(getErrorMessage(reason)); } finally { setLoading(false); } };
  const skip = () => { update({ devicePermission: "denied", masterEnabled: false }); next(); };
  return <Screen style={styles.wrap}>
    <View style={styles.icon}><Ionicons name="notifications" size={80} color={colors.amber} /></View>
    <Text style={styles.title}>Aktifkan notifikasi</Text><Text style={styles.body}>Dapatkan peringatan risiko, perubahan rute, dan status laporan sesuai preferensi Anda.</Text>
    {settings.devicePermission === "denied" || message ? <Toast message={message ?? "Izin notifikasi perangkat belum diberikan."} tone="error" /> : null}
    <View style={styles.actions}><Button label="Aktifkan Notifikasi" loading={loading} onPress={request} />{settings.devicePermission === "denied" ? <Button label="Buka Pengaturan Perangkat" variant="secondary" onPress={() => Linking.openSettings()} /> : null}<Button label="Nanti" variant="ghost" onPress={skip} /></View>
  </Screen>;
}
const styles = StyleSheet.create({ wrap: { alignItems: "center", justifyContent: "center", paddingHorizontal: spacing.xxl }, icon: { width: 180, height: 180, borderRadius: radius.full, backgroundColor: colors.amberSoft, alignItems: "center", justifyContent: "center" }, title: { fontSize: 27, fontWeight: "700", color: colors.text, marginTop: spacing.xl }, body: { fontSize: 16, lineHeight: 23, color: colors.textSecondary, textAlign: "center", marginTop: spacing.md }, actions: { alignSelf: "stretch", gap: spacing.sm, marginTop: spacing.xxl } });

