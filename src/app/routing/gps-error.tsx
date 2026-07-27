import { Button, Header, Screen } from "@/components/UI";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function GpsError() {
  const router = useRouter();
  return (
    <Screen>
      <Header title="Masalah GPS" onBack={() => router.back()} />
      <View style={styles.icon}>
        <Ionicons
          name="navigate-circle-outline"
          size={82}
          color={colors.textTertiary}
        />
      </View>
      <Text style={styles.title}>Sinyal GPS tidak ditemukan</Text>
      <Text style={styles.body}>
        Akurasi lokasi rendah. Pindah ke area terbuka, periksa izin lokasi, lalu
        coba kembali.
      </Text>
      <View style={styles.tip}>
        <Text style={styles.tipTitle}>Yang dapat dilakukan</Text>
        <Text style={styles.tipBody}>
          • Aktifkan GPS dengan akurasi tinggi{`\n`}• Periksa koneksi internet
          {`\n`}• Hindari area tertutup
        </Text>
      </View>
      <Button
        label="Coba Lagi"
        onPress={() => router.replace("/routing/navigation")}
      />
      <Button
        label="Akhiri Perjalanan"
        variant="secondary"
        onPress={() => router.replace("/routing/summary")}
      />
    </Screen>
  );
}
const styles = StyleSheet.create({
  icon: {
    alignSelf: "center",
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.xl,
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
    color: colors.text,
    textAlign: "center",
  },
  body: {
    fontSize: 14,
    lineHeight: 22,
    color: colors.textSecondary,
    textAlign: "center",
  },
  tip: {
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tipTitle: { fontSize: 14, fontWeight: "800", color: colors.text },
  tipBody: {
    fontSize: 13,
    lineHeight: 23,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
});
