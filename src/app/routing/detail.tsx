import {
  Button,
  Card,
  Header,
  RiskBadge,
  Screen,
  SectionTitle,
} from "@/components/UI";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function RouteDetail() {
  const router = useRouter();
  return (
    <Screen>
      <Header title="Detail Rute" onBack={() => router.back()} />
      <Card>
        <View style={styles.top}>
          <View>
            <Text style={styles.kicker}>Rute direkomendasikan</Text>
            <Text style={styles.main}>23 menit · 8,4 km</Text>
          </View>
          <RiskBadge risk="low" />
        </View>
        <Text style={styles.arrive}>Perkiraan tiba 10:15</Text>
      </Card>
      <Card>
        <SectionTitle title="Mengapa rute ini?" />
        <Reason
          icon="shield-checkmark"
          title="Risiko lebih rendah"
          body="Tidak melewati area risiko tinggi aktif."
        />
        <Reason
          icon="time"
          title="Tambahan waktu terbatas"
          body="Hanya 5 menit lebih lama dari rute tercepat."
        />
        <Reason
          icon="people"
          title="Area lebih ramai"
          body="Melewati ruas jalan utama dan area publik."
        />
      </Card>
      <Card>
        <SectionTitle title="Ringkasan perjalanan" />
        <View style={styles.steps}>
          {[
            "Mulai dari lokasi Anda",
            "Belok kiri ke Jl. Pemuda",
            "Lanjut 2,1 km",
            "Tiba di Simpang Lima",
          ].map((item, i) => (
            <View key={item} style={styles.step}>
              <View style={styles.stepIcon}>
                <Text style={styles.stepNo}>{i + 1}</Text>
              </View>
              <Text style={styles.stepText}>{item}</Text>
            </View>
          ))}
        </View>
      </Card>
      <Button
        label="Mulai Perjalanan"
        onPress={() => router.push("/routing/navigation")}
      />
    </Screen>
  );
}
function Reason({
  icon,
  title,
  body,
}: {
  icon: any;
  title: string;
  body: string;
}) {
  return (
    <View style={styles.reason}>
      <View style={styles.reasonIcon}>
        <Ionicons name={icon} size={21} color={colors.green} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.reasonTitle}>{title}</Text>
        <Text style={styles.reasonBody}>{body}</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  top: { flexDirection: "row", justifyContent: "space-between" },
  kicker: { fontSize: 12, color: colors.textSecondary },
  main: { fontSize: 24, fontWeight: "900", color: colors.text, marginTop: 4 },
  arrive: { fontSize: 13, color: colors.textSecondary },
  reason: { flexDirection: "row", gap: spacing.md, alignItems: "center" },
  reasonIcon: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    backgroundColor: colors.greenSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  reasonTitle: { fontSize: 14, fontWeight: "800", color: colors.text },
  reasonBody: {
    fontSize: 12,
    lineHeight: 18,
    color: colors.textSecondary,
    marginTop: 3,
  },
  steps: { gap: spacing.lg },
  step: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  stepIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.blueSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  stepNo: { fontWeight: "800", color: colors.blue },
  stepText: { fontSize: 14, color: colors.text },
});
