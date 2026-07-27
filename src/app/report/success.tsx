import { Button, Card, Screen } from "@/components/UI";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function ReportSuccess() {
  const router = useRouter();
  const reset = useAppStore((s) => s.resetReportDraft);
  const finish = (href: string) => {
    reset();
    router.replace(href as never);
  };
  return (
    <Screen scroll={false} style={styles.wrap}>
      <View style={styles.icon}>
        <Ionicons name="checkmark-circle" size={96} color={colors.green} />
      </View>
      <Text style={styles.title}>Laporan berhasil dikirim</Text>
      <Text style={styles.body}>
        Laporan akan diperiksa sebelum memengaruhi peta dan perhitungan risiko.
      </Text>
      <Card style={{ width: "100%" }}>
        <Text style={styles.small}>Nomor laporan</Text>
        <Text style={styles.id}>RSP-2026-0727-0012</Text>
        <View style={styles.status}>
          <Ionicons name="time" size={19} color={colors.blue} />
          <Text style={styles.statusText}>Menunggu validasi</Text>
        </View>
      </Card>
      <View style={styles.actions}>
        <Button label="Lihat Laporan Saya" onPress={() => finish("/reports")} />
        <Button
          label="Kembali ke Beranda"
          variant="secondary"
          onPress={() => finish("/(tabs)")}
        />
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
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: colors.greenSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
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
  small: { fontSize: 11, color: colors.textTertiary },
  id: { fontSize: 19, fontWeight: "900", color: colors.text, marginTop: 4 },
  status: {
    marginTop: spacing.md,
    flexDirection: "row",
    gap: spacing.sm,
    alignItems: "center",
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.blueSoft,
  },
  statusText: { fontSize: 13, fontWeight: "700", color: colors.blue },
  actions: { alignSelf: "stretch", gap: spacing.sm },
});
