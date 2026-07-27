import { Button, Card, Screen } from "@/components/UI";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function Summary() {
  const router = useRouter();
  return (
    <Screen scroll={false} style={styles.wrap}>
      <View style={styles.icon}>
        <Ionicons name="shield-checkmark" size={82} color={colors.green} />
      </View>
      <Text style={styles.title}>Perjalanan selesai</Text>
      <Text style={styles.body}>
        Anda telah tiba di tujuan menggunakan rute dengan estimasi risiko lebih
        rendah.
      </Text>
      <Card style={{ width: "100%" }}>
        <Metric
          icon="time-outline"
          label="Durasi perjalanan"
          value="23 menit"
        />
        <Metric icon="navigate-outline" label="Jarak tempuh" value="8,4 km" />
        <Metric
          icon="shield-checkmark-outline"
          label="Area dihindari"
          value="2 area risiko tinggi"
        />
      </Card>
      <Text style={styles.question}>Apakah rekomendasi rute membantu?</Text>
      <View style={styles.feedback}>
        <Feedback icon="happy-outline" label="Ya" />
        <Feedback icon="sad-outline" label="Tidak" />
        <Feedback icon="chatbubble-outline" label="Masukan" />
      </View>
      <View style={{ width: "100%" }}>
        <Button label="Selesai" onPress={() => router.replace("/(tabs)")} />
      </View>
    </Screen>
  );
}
function Metric({
  icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.metric}>
      <View style={styles.metricIcon}>
        <Ionicons name={icon} size={22} color={colors.green} />
      </View>
      <View>
        <Text style={styles.metricLabel}>{label}</Text>
        <Text style={styles.metricValue}>{value}</Text>
      </View>
    </View>
  );
}
function Feedback({ icon, label }: { icon: any; label: string }) {
  return (
    <View style={styles.feedbackItem}>
      <Ionicons name={icon} size={25} color={colors.textSecondary} />
      <Text style={styles.feedbackText}>{label}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
  },
  icon: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: colors.greenSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 30, fontWeight: "900", color: colors.text },
  body: {
    fontSize: 14,
    lineHeight: 22,
    color: colors.textSecondary,
    textAlign: "center",
  },
  metric: { flexDirection: "row", gap: spacing.md, alignItems: "center" },
  metricIcon: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    backgroundColor: colors.greenSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  metricLabel: { fontSize: 11, color: colors.textTertiary },
  metricValue: {
    fontSize: 15,
    fontWeight: "800",
    color: colors.text,
    marginTop: 3,
  },
  question: { fontSize: 14, fontWeight: "700", color: colors.text },
  feedback: { flexDirection: "row", gap: spacing.md },
  feedbackItem: {
    width: 88,
    height: 72,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },
  feedbackText: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.textSecondary,
  },
});
