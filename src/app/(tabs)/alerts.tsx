import { Card, ChoiceChip, Header, RiskBadge, Screen } from "@/components/UI";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function AlertsScreen() {
  const router = useRouter();
  const alerts = useAppStore((s) => s.alerts);
  return (
    <Screen>
      <Header
        title="Pusat Peringatan"
        right={
          <Ionicons name="options-outline" size={22} color={colors.text} />
        }
      />
      <View style={styles.tabs}>
        <ChoiceChip label="Semua" selected />
        <ChoiceChip label="Belum dibaca" />
      </View>
      {alerts.map((alert) => (
        <Pressable
          key={alert.id}
          onPress={() => router.push(`/alert/${alert.id}`)}
        >
          <Card style={!alert.read ? styles.unread : undefined}>
            <View style={styles.row}>
              <View
                style={[
                  styles.icon,
                  {
                    backgroundColor:
                      alert.risk === "high"
                        ? colors.redSoft
                        : alert.risk === "medium"
                          ? colors.amberSoft
                          : colors.greenSoft,
                  },
                ]}
              >
                <Ionicons
                  name={alert.risk === "high" ? "warning" : "notifications"}
                  size={23}
                  color={
                    alert.risk === "high"
                      ? colors.red
                      : alert.risk === "medium"
                        ? colors.amber
                        : colors.green
                  }
                />
              </View>
              <View style={{ flex: 1 }}>
                <View style={styles.titleRow}>
                  <Text style={styles.title}>{alert.title}</Text>
                  {!alert.read ? (
                    <View style={styles.new}>
                      <Text style={styles.newText}>Baru</Text>
                    </View>
                  ) : null}
                </View>
                <Text style={styles.body}>{alert.body}</Text>
                <Text style={styles.time}>{alert.timeLabel}</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={colors.textTertiary}
              />
            </View>
            <RiskBadge risk={alert.risk} />
          </Card>
        </Pressable>
      ))}
    </Screen>
  );
}
const styles = StyleSheet.create({
  tabs: { flexDirection: "row", gap: spacing.sm },
  unread: { borderColor: colors.brand },
  row: { flexDirection: "row", gap: spacing.md, alignItems: "center" },
  icon: {
    width: 48,
    height: 48,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  title: { flex: 1, fontSize: 15, fontWeight: "800", color: colors.text },
  body: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
    marginTop: 4,
  },
  time: { fontSize: 11, color: colors.textTertiary, marginTop: 5 },
  new: {
    backgroundColor: colors.brand,
    borderRadius: radius.full,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  newText: { fontSize: 9, color: colors.white, fontWeight: "800" },
});
