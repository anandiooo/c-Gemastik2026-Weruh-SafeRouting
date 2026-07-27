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
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function IncidentDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const incident = incidents.find((i) => i.id === id) ?? incidents[0];
  return (
    <Screen>
      <Header
        title="Detail Kejadian"
        onBack={() => router.back()}
        right={<Ionicons name="share-outline" size={22} color={colors.text} />}
      />
      <MapCanvas compact />
      <View style={styles.titleRow}>
        <View style={styles.icon}>
          <Ionicons name="warning" size={26} color={colors.red} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{incident.title}</Text>
          <Text style={styles.location}>{incident.location}</Text>
        </View>
      </View>
      <View style={styles.badges}>
        <RiskBadge risk={incident.risk} />
        <StatusBadge status={incident.status} />
      </View>
      <Card>
        <SectionTitle title="Ringkasan" />
        <Text style={styles.description}>{incident.description}</Text>
        <View style={styles.infoRow}>
          <Info
            icon="time-outline"
            label="Dilaporkan"
            value={incident.timeLabel}
          />
          <Info
            icon="people-outline"
            label="Konfirmasi"
            value={`${incident.confirmations} warga`}
          />
        </View>
      </Card>
      <Card>
        <SectionTitle title="Bukti & lampiran" />
        <View style={styles.evidence}>
          {[1, 2, 3].map((n) => (
            <View key={n} style={styles.photo}>
              <Ionicons
                name="image-outline"
                size={30}
                color={colors.textTertiary}
              />
              <Text style={styles.photoText}>Bukti {n}</Text>
            </View>
          ))}
        </View>
      </Card>
      <View style={styles.actions}>
        <View style={{ flex: 1 }}>
          <Button
            label="Hindari Area"
            variant="secondary"
            onPress={() => router.push("/routing/search")}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Button
            label="Cari Rute"
            onPress={() => router.push("/routing/search")}
          />
        </View>
      </View>
    </Screen>
  );
}
function Info({
  icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.info}>
      <Ionicons name={icon} size={18} color={colors.textSecondary} />
      <View>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  titleRow: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  icon: {
    width: 52,
    height: 52,
    borderRadius: radius.lg,
    backgroundColor: colors.redSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 22, fontWeight: "900", color: colors.text },
  location: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },
  badges: { flexDirection: "row", gap: spacing.sm },
  description: { fontSize: 14, lineHeight: 22, color: colors.textSecondary },
  infoRow: { flexDirection: "row", gap: spacing.md },
  info: {
    flex: 1,
    flexDirection: "row",
    gap: spacing.sm,
    alignItems: "center",
  },
  infoLabel: { fontSize: 10, color: colors.textTertiary },
  infoValue: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.text,
    marginTop: 2,
  },
  evidence: { flexDirection: "row", gap: spacing.sm },
  photo: {
    flex: 1,
    height: 92,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  photoText: { fontSize: 10, color: colors.textSecondary, marginTop: 4 },
  actions: { flexDirection: "row", gap: spacing.md },
});
