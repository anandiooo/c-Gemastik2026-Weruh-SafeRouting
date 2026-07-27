import { MapCanvas } from "@/components/MapCanvas";
import {
  Button,
  Card,
  Header,
  RiskBadge,
  Screen,
  SectionTitle,
  StatusBadge,
} from "@/components/UI";
import { incidents } from "@/data/mock";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function AlertDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const alerts = useAppStore((s) => s.alerts);
  const mark = useAppStore((s) => s.markAlertRead);
  const alert = alerts.find((a) => a.id === id) ?? alerts[0];
  const incident =
    incidents.find((i) => i.id === alert.incidentId) ?? incidents[0];
  useEffect(() => {
    if (!alert.read) mark(alert.id);
  }, [alert.id, alert.read, mark]);
  return (
    <Screen>
      <Header
        title="Detail Peringatan"
        onBack={() => router.back()}
        right={<Ionicons name="share-outline" size={22} color={colors.text} />}
      />
      <View style={styles.head}>
        <View style={styles.icon}>
          <Ionicons name="warning" size={32} color={colors.red} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{alert.title}</Text>
          <Text style={styles.meta}>{alert.timeLabel}</Text>
        </View>
      </View>
      <View style={styles.badges}>
        <RiskBadge risk={alert.risk} />
        <StatusBadge status={incident.status} />
      </View>
      <MapCanvas compact warning />
      <Card>
        <SectionTitle title="Mengapa Anda menerima alert?" />
        <Text style={styles.body}>
          Lokasi kejadian berada sekitar 500 meter dari area perjalanan dan
          laporan memiliki tingkat kepercayaan tinggi.
        </Text>
      </Card>
      <Card>
        <SectionTitle title="Rekomendasi tindakan" />
        <Action
          icon="navigate-outline"
          text="Pilih rute alternatif yang tidak melewati area."
        />
        <Action
          icon="eye-outline"
          text="Tingkatkan kewaspadaan dan hindari berhenti di sekitar lokasi."
        />
        <Action
          icon="call-outline"
          text="Hubungi layanan darurat jika melihat ancaman langsung."
        />
      </Card>
      <Button
        label="Cari Rute Alternatif"
        onPress={() => router.push("/routing/comparison")}
      />
      <Button
        label="Lihat Kejadian"
        variant="secondary"
        onPress={() => router.push(`/incident/${incident.id}`)}
      />
    </Screen>
  );
}
function Action({ icon, text }: { icon: any; text: string }) {
  return (
    <View style={styles.action}>
      <View style={styles.actionIcon}>
        <Ionicons name={icon} size={20} color={colors.brand} />
      </View>
      <Text style={styles.actionText}>{text}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  head: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  icon: {
    width: 58,
    height: 58,
    borderRadius: radius.lg,
    backgroundColor: colors.redSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 21, fontWeight: "900", color: colors.text },
  meta: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  badges: { flexDirection: "row", gap: spacing.sm },
  body: { fontSize: 14, lineHeight: 22, color: colors.textSecondary },
  action: { flexDirection: "row", gap: spacing.md, alignItems: "center" },
  actionIcon: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    backgroundColor: colors.brandSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  actionText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
    color: colors.textSecondary,
  },
});
