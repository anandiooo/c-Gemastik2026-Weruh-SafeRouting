import { colors, spacing } from "@/theme/tokens";
import type { Incident } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Card, RiskBadge, StatusBadge } from "./UI";

export function IncidentCard({
  incident,
  onPress,
}: {
  incident: Incident;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`Buka detail ${incident.title}, ${incident.location}, ${incident.timeLabel}, risiko ${incident.risk}, status ${incident.status}`} style={({ pressed }) => pressed && styles.pressed}>
      <Card>
        <View style={styles.top}>
          <View style={styles.icon}>
            <Ionicons name="warning" size={21} color={colors.red} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{incident.title}</Text>
            <Text style={styles.meta}>
              {incident.location} · {incident.timeLabel}
            </Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={18}
            color={colors.textTertiary}
          />
        </View>
        <View style={styles.badges}>
          <RiskBadge risk={incident.risk} />
          <StatusBadge status={incident.status} />
        </View>
      </Card>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  top: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  icon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: colors.redSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 16, fontWeight: "700", color: colors.text },
  meta: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  badges: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  pressed: { opacity: 0.8 },
});

