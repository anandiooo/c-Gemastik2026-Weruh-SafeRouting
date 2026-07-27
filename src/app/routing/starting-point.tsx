import { MapCanvas } from "@/components/MapCanvas";
import { Button, Header, Screen } from "@/components/UI";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
export default function StartingPoint() {
  const router = useRouter();
  return (
    <Screen scroll={false}>
      <Header title="Pilih Titik Awal" onBack={() => router.back()} />
      <MapCanvas compact />
      <View style={styles.sheet}>
        <Text style={styles.title}>Pilih titik awal</Text>
        {["Lokasi saya", "Rumah", "Kampus", "Pilih di peta"].map((label, i) => (
          <Pressable key={label} style={styles.option}>
            <View style={styles.icon}>
              <Ionicons
                name={
                  i === 0
                    ? "locate"
                    : i === 1
                      ? "home-outline"
                      : i === 2
                        ? "school-outline"
                        : "map-outline"
                }
                size={20}
                color={i === 0 ? colors.brand : colors.textSecondary}
              />
            </View>
            <Text style={styles.label}>{label}</Text>
            <Ionicons
              name={i === 0 ? "radio-button-on" : "radio-button-off"}
              size={21}
              color={i === 0 ? colors.brand : colors.borderStrong}
            />
          </Pressable>
        ))}
        <Button label="Lanjut" onPress={() => router.back()} />
      </View>
    </Screen>
  );
}
const styles = StyleSheet.create({
  sheet: {
    gap: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginTop: -8,
  },
  title: { fontSize: 20, fontWeight: "900", color: colors.text },
  option: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  icon: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  label: { flex: 1, fontSize: 14, fontWeight: "700", color: colors.text },
});
