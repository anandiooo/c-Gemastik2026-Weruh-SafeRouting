import { Button, Screen } from "@/components/UI";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function LocationPermission() {
  const router = useRouter();
  const next = () => router.replace("/(auth)/notification-permission");
  return (
    <Screen scroll={false} style={styles.wrap}>
      <View style={styles.icon}>
        <Ionicons name="location" size={80} color={colors.brand} />
      </View>
      <Text style={styles.title}>Izinkan akses lokasi</Text>
      <Text style={styles.body}>
        Lokasi digunakan untuk menampilkan laporan di sekitar dan menghitung
        estimasi risiko rute. Lokasi Anda tidak ditampilkan kepada pengguna
        lain.
      </Text>
      <View style={styles.actions}>
        <Button label="Izinkan Lokasi" onPress={next} />
        <Button label="Nanti" variant="ghost" onPress={next} />
      </View>
    </Screen>
  );
}
const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
  },
  icon: {
    width: 180,
    height: 180,
    borderRadius: radius.full,
    backgroundColor: colors.brandSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 27,
    fontWeight: "900",
    color: colors.text,
    marginTop: spacing.xl,
  },
  body: {
    fontSize: 15,
    lineHeight: 23,
    color: colors.textSecondary,
    textAlign: "center",
    marginTop: spacing.md,
  },
  actions: { alignSelf: "stretch", gap: spacing.sm, marginTop: spacing.xxl },
});
