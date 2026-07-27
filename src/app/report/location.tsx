import { MapCanvas } from "@/components/MapCanvas";
import { Button, Card, Header, Screen } from "@/components/UI";
import { useAppStore } from "@/store/useAppStore";
import { colors } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function ReportLocation() {
  const router = useRouter();
  const update = useAppStore((s) => s.updateReportDraft);
  return (
    <Screen scroll={false}>
      <Header
        title="Pilih Lokasi Laporan"
        subtitle="Geser peta untuk menyesuaikan"
        onBack={() => router.back()}
      />
      <View style={styles.map}>
        <MapCanvas />
        <View style={styles.pin}>
          <Ionicons name="location" size={48} color={colors.brand} />
        </View>
      </View>
      <Card>
        <Text style={styles.label}>Lokasi terpilih</Text>
        <Text style={styles.value}>Jl. Pemuda No. 12, Semarang Tengah</Text>
        <Text style={styles.note}>
          Pastikan lokasi sesuai dengan titik kejadian.
        </Text>
      </Card>
      <Button
        label="Pilih Lokasi Ini"
        onPress={() => {
          update({ location: "Jl. Pemuda No. 12, Semarang Tengah" });
          router.back();
        }}
      />
    </Screen>
  );
}
const styles = StyleSheet.create({
  map: { flex: 1, position: "relative" },
  pin: {
    position: "absolute",
    left: "50%",
    top: "42%",
    marginLeft: -24,
    marginTop: -48,
  },
  label: { fontSize: 11, color: colors.textTertiary },
  value: { fontSize: 15, fontWeight: "800", color: colors.text },
  note: { fontSize: 12, color: colors.textSecondary },
});
