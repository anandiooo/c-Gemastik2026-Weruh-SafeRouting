import { IncidentCard } from "@/components/IncidentCard";
import { MapCanvas } from "@/components/MapCanvas";
import { ChoiceChip, IconButton, Screen, SectionTitle } from "@/components/UI";
import { incidents } from "@/data/mock";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  return (
    <Screen scroll={false} style={styles.screen}>
      <View style={styles.top}>
        <View>
          <Text style={styles.hello}>Halo, Bagas</Text>
          <Text style={styles.sub}>
            Mari bepergian dengan lebih sadar risiko.
          </Text>
        </View>
        <IconButton
          name="notifications-outline"
          onPress={() => router.push("/(tabs)/alerts")}
        />
      </View>
      <Pressable
        onPress={() => router.push("/routing/search")}
        style={styles.search}
      >
        <Ionicons name="search" size={19} color={colors.textTertiary} />
        <Text style={styles.searchText}>Mau pergi ke mana?</Text>
        <Ionicons
          name="options-outline"
          size={19}
          color={colors.textSecondary}
        />
      </Pressable>
      <View style={styles.mapWrap}>
        <MapCanvas />
        <View style={styles.mapActions}>
          <IconButton name="layers-outline" onPress={() => {}} />
          <IconButton name="locate" filled onPress={() => {}} />
        </View>
        <Pressable
          style={styles.fab}
          onPress={() => router.push("/(tabs)/report")}
        >
          <Ionicons name="add" size={28} color={colors.white} />
        </Pressable>
      </View>
      <View style={styles.sheet}>
        <View style={styles.handle} />
        <SectionTitle title="Laporan terdekat" action="Lihat semua" />
        <View style={styles.chips}>
          <ChoiceChip label="24 jam" selected />
          <ChoiceChip label="Terverifikasi" />
          <ChoiceChip label="Risiko tinggi" tone="red" />
        </View>
        <IncidentCard
          incident={incidents[0]}
          onPress={() => router.push("/incident/inc-1")}
        />
      </View>
    </Screen>
  );
}
const styles = StyleSheet.create({
  screen: { padding: 0, gap: 0 },
  top: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.white,
  },
  hello: { fontSize: 22, fontWeight: "900", color: colors.text },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 3 },
  search: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    minHeight: 48,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  searchText: { flex: 1, color: colors.textTertiary },
  mapWrap: {
    flex: 1,
    minHeight: 360,
    marginHorizontal: spacing.lg,
    position: "relative",
  },
  mapActions: { position: "absolute", right: 12, top: 12, gap: 8 },
  fab: {
    position: "absolute",
    right: 14,
    bottom: 14,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.brand,
    alignItems: "center",
    justifyContent: "center",
  },
  sheet: { backgroundColor: colors.page, padding: spacing.lg, gap: spacing.md },
  handle: {
    alignSelf: "center",
    width: 42,
    height: 4,
    borderRadius: 4,
    backgroundColor: colors.borderStrong,
  },
  chips: { flexDirection: "row", gap: spacing.sm },
});
