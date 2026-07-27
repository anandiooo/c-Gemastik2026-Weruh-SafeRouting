import { colors, radius, spacing } from "@/theme/tokens";
import type { RouteOption } from "@/types";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { RiskBadge } from "./UI";

export function RouteCard({
  route,
  selected,
  onPress,
}: {
  route: RouteOption;
  selected?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.card, selected && styles.selected]}
    >
      <View style={styles.top}>
        <View>
          <Text style={styles.label}>{route.label}</Text>
          <Text style={styles.main}>
            {route.duration} menit · {route.distance.toFixed(1)} km
          </Text>
        </View>
        {route.recommended ? (
          <View style={styles.recommended}>
            <Text style={styles.recommendedText}>Disarankan</Text>
          </View>
        ) : null}
      </View>
      <View style={styles.row}>
        <RiskBadge risk={route.risk} />
        <Text style={styles.incidents}>
          {route.incidentCount} laporan aktif
        </Text>
      </View>
      {route.riskReduction ? (
        <Text style={styles.reason}>
          Risiko {route.riskReduction}% lebih rendah daripada rute tercepat.
        </Text>
      ) : null}
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
  },
  selected: {
    borderWidth: 2,
    borderColor: colors.green,
    backgroundColor: colors.greenSoft,
  },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  label: { fontSize: 13, fontWeight: "700", color: colors.textSecondary },
  main: { fontSize: 18, fontWeight: "800", color: colors.text, marginTop: 4 },
  recommended: {
    backgroundColor: colors.green,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: radius.full,
  },
  recommendedText: { color: colors.white, fontSize: 10, fontWeight: "800" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  incidents: { fontSize: 12, color: colors.textSecondary },
  reason: { fontSize: 12, lineHeight: 18, color: colors.textSecondary },
});
