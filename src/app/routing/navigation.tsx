import { MapCanvas } from "@/components/MapCanvas";
import { Screen } from "@/components/UI";
import { colors, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
export default function Navigation() {
  const router = useRouter();
  return (
    <Screen scroll={false} style={styles.screen}>
      <View style={styles.instruction}>
        <Ionicons name="arrow-back" size={38} color={colors.white} />
        <View style={{ flex: 1 }}>
          <Text style={styles.distance}>300 m</Text>
          <Text style={styles.road}>Belok kiri ke Jl. Pemuda</Text>
        </View>
        <Ionicons name="volume-high" size={24} color={colors.white} />
      </View>
      <View style={styles.map}>
        <MapCanvas route />
        <Pressable
          style={styles.report}
          onPress={() => router.push("/(tabs)/report")}
        >
          <Ionicons name="camera" size={22} color={colors.text} />
        </Pressable>
      </View>
      <View style={styles.sheet}>
        <View>
          <Text style={styles.eta}>23 menit</Text>
          <Text style={styles.meta}>8,4 km · tiba 10:15 · Risiko rendah</Text>
        </View>
        <View style={styles.actions}>
          <Pressable style={styles.circle}>
            <Ionicons name="close" size={24} color={colors.text} />
          </Pressable>
          <Pressable
            style={styles.end}
            onPress={() => router.push("/routing/summary")}
          >
            <Text style={styles.endText}>Akhiri</Text>
          </Pressable>
          <Pressable
            style={styles.circle}
            onPress={() => router.push("/routing/risk-alert")}
          >
            <Ionicons name="warning-outline" size={24} color={colors.red} />
          </Pressable>
        </View>
      </View>
    </Screen>
  );
}
const styles = StyleSheet.create({
  screen: { padding: 0, gap: 0, backgroundColor: colors.white },
  instruction: {
    height: 112,
    paddingHorizontal: spacing.lg,
    paddingTop: 20,
    backgroundColor: colors.green,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  distance: { fontSize: 26, fontWeight: "900", color: colors.white },
  road: { fontSize: 14, color: colors.white, marginTop: 2 },
  map: { flex: 1, margin: spacing.lg, position: "relative" },
  report: {
    position: "absolute",
    left: 14,
    bottom: 14,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  sheet: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.lg,
  },
  eta: { fontSize: 25, fontWeight: "900", color: colors.text },
  meta: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  circle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  end: {
    minWidth: 130,
    height: 54,
    borderRadius: 27,
    backgroundColor: colors.brand,
    alignItems: "center",
    justifyContent: "center",
  },
  endText: { fontSize: 16, fontWeight: "800", color: colors.white },
});
