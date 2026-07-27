import { MapCanvas } from "@/components/MapCanvas";
import { Button, Header, Screen } from "@/components/UI";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function Rerouting() {
  const router = useRouter();
  return (
    <Screen>
      <Header title="Perubahan Rute" onBack={() => router.back()} />
      <View style={styles.banner}>
        <Ionicons name="git-compare-outline" size={28} color={colors.amber} />
        <View>
          <Text style={styles.bannerTitle}>Rute alternatif ditemukan</Text>
          <Text style={styles.bannerBody}>Menghindari area risiko tinggi.</Text>
        </View>
      </View>
      <MapCanvas route />
      <View style={styles.summary}>
        <Text style={styles.title}>Rute baru siap digunakan</Text>
        <Text style={styles.body}>24 menit · 8,9 km · Risiko rendah</Text>
      </View>
      <Button
        label="Gunakan Rute Baru"
        onPress={() => router.replace("/routing/navigation")}
      />
      <Button
        label="Tetap di Rute Lama"
        variant="secondary"
        onPress={() => router.replace("/routing/navigation")}
      />
    </Screen>
  );
}
const styles = StyleSheet.create({
  banner: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    backgroundColor: colors.amberSoft,
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "center",
  },
  bannerTitle: { fontSize: 15, fontWeight: "800", color: colors.text },
  bannerBody: { fontSize: 12, color: colors.textSecondary, marginTop: 3 },
  summary: { alignItems: "center" },
  title: { fontSize: 20, fontWeight: "900", color: colors.text },
  body: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },
});
