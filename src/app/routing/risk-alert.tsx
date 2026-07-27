import { MapCanvas } from "@/components/MapCanvas";
import { Button, Header, Screen } from "@/components/UI";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function RiskAlert() {
  const router = useRouter();
  return (
    <Screen>
      <Header title="Peringatan Perjalanan" onBack={() => router.back()} />
      <MapCanvas compact warning />
      <View style={styles.icon}>
        <Ionicons name="warning" size={38} color={colors.red} />
      </View>
      <Text style={styles.title}>Area berisiko di depan</Text>
      <Text style={styles.body}>
        Terdapat laporan tawuran terverifikasi sekitar 450 meter di depan. Rute
        alternatif tersedia dengan tambahan waktu sekitar 4 menit.
      </Text>
      <View style={styles.metrics}>
        <Metric label="Jarak" value="450 m" />
        <Metric label="Risiko" value="Tinggi" />
        <Metric label="Tambahan" value="+4 min" />
      </View>
      <Button
        label="Ganti ke Rute Alternatif"
        onPress={() => router.replace("/routing/rerouting")}
      />
      <Button
        label="Tetap di Rute"
        variant="secondary"
        onPress={() => router.back()}
      />
      <Button
        label="Lihat Detail Kejadian"
        variant="ghost"
        onPress={() => router.push("/incident/inc-1")}
      />
    </Screen>
  );
}
function Metric({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metric}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  icon: {
    alignSelf: "center",
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: colors.redSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
    color: colors.red,
    textAlign: "center",
  },
  body: {
    fontSize: 14,
    lineHeight: 22,
    color: colors.textSecondary,
    textAlign: "center",
  },
  metrics: { flexDirection: "row", gap: spacing.sm },
  metric: {
    flex: 1,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
  },
  metricLabel: { fontSize: 10, color: colors.textTertiary },
  metricValue: {
    fontSize: 15,
    fontWeight: "900",
    color: colors.text,
    marginTop: 4,
  },
});
