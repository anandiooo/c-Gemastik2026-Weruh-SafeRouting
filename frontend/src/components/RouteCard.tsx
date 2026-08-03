import { colors, radius, spacing } from "@/theme/tokens";
import type { RouteOption } from "@/types";
import { Ionicons } from "@expo/vector-icons";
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
  const estimatedFastest = Math.max(1, Math.round(route.duration / (1 + route.travelTimeOverheadPercent / 100)));
  const addedMinutes = Math.max(0, route.duration - estimatedFastest);
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, selected && styles.selected, pressed && styles.pressed]}
      accessibilityRole="radio"
      accessibilityState={{ selected: Boolean(selected) }}
      accessibilityLabel={`Pilih rute ${route.label}, ${route.duration} menit, ${route.distance.toFixed(1)} kilometer, estimasi risiko ${route.riskScore.toFixed(0)} dari 100${route.recommended ? ", direkomendasikan" : ""}`}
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
            <Ionicons name="sparkles" size={14} color={colors.actionPrimary} />
            <Text style={styles.recommendedText}>Direkomendasikan</Text>
          </View>
        ) : null}
      </View>
      <View style={styles.row}>
        <RiskBadge risk={route.risk} />
        <Text style={styles.incidents}>
          {route.incidentCount} laporan aktif
        </Text>
      </View>
      <Text style={styles.score}>Estimasi risiko {route.riskScore.toFixed(1)}/100 · puncak segmen {route.maximumSegmentRisk.toFixed(1)}/100</Text>
      <Text style={styles.reason}>{addedMinutes ? `${addedMinutes} menit lebih lama dari estimasi rute tercepat.` : "Estimasi waktu tercepat di antara kandidat."}</Text>
      <Text style={styles.reason}>{route.incidentCount ? `Berdekatan dengan ${route.incidentCount} laporan aktif.` : "Tidak berdekatan dengan laporan aktif yang tersedia."}</Text>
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
    borderColor: colors.actionPrimary,
    backgroundColor: colors.actionPrimarySoft,
  },
  pressed: { opacity: 0.8 },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  label: { fontSize: 14, fontWeight: "700", color: colors.textSecondary },
  main: { fontSize: 18, fontWeight: "700", color: colors.text, marginTop: 4 },
  recommended: {
    backgroundColor: colors.actionPrimarySoft,
    paddingHorizontal: 9,
    minHeight: 30,
    borderRadius: radius.full,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  recommendedText: { color: colors.actionPrimary, fontSize: 12, fontWeight: "700" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  incidents: { fontSize: 12, color: colors.textSecondary },
  score: { fontSize: 12, lineHeight: 16, fontWeight: "700", color: colors.textSecondary },
  reason: { fontSize: 14, lineHeight: 20, color: colors.textSecondary },
});

