import {
  Button,
  Card,
  Header,
  RiskBadge,
  Screen,
  SectionTitle,
} from "@/components/UI";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function ReportPreview() {
  const router = useRouter();
  const draft = useAppStore((s) => s.reportDraft);
  return (
    <Screen>
      <Header
        title="Pratinjau Laporan"
        subtitle="Periksa kembali sebelum dikirim"
        onBack={() => router.back()}
      />
      <Card>
        <Row icon="warning-outline" label="Kategori" value={draft.category} />
        <Row icon="location-outline" label="Lokasi" value={draft.location} />
        <Row icon="time-outline" label="Waktu" value={draft.occurredAt} />
        <View style={styles.riskRow}>
          <Text style={styles.label}>Tingkat risiko</Text>
          <RiskBadge risk={draft.severity} />
        </View>
        <Row
          icon="radio-button-on"
          label="Status"
          value={draft.active ? "Masih berlangsung" : "Sudah selesai"}
        />
      </Card>
      <Card>
        <SectionTitle title="Deskripsi" />
        <Text style={styles.description}>
          {draft.description ||
            "Terjadi keributan di sekitar jalan utama. Pengguna diminta menghindari lokasi sementara."}
        </Text>
      </Card>
      <Card>
        <SectionTitle title="Bukti foto" />
        <View style={styles.photos}>
          {[1, 2].map((n) => (
            <View key={n} style={styles.photo}>
              <Ionicons name="image" size={32} color={colors.textTertiary} />
              <Text style={styles.photoText}>Bukti {n}</Text>
            </View>
          ))}
        </View>
      </Card>
      <Button
        label="Kirim Laporan"
        onPress={() => router.replace("/report/success")}
      />
      <Button
        label="Kembali Edit"
        variant="secondary"
        onPress={() => router.back()}
      />
    </Screen>
  );
}
function Row({
  icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.row}>
      <Ionicons name={icon} size={21} color={colors.brand} />
      <View style={{ flex: 1 }}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "center",
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  label: { fontSize: 10, color: colors.textTertiary },
  value: { fontSize: 14, fontWeight: "700", color: colors.text, marginTop: 3 },
  riskRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  description: { fontSize: 14, lineHeight: 22, color: colors.textSecondary },
  photos: { flexDirection: "row", gap: spacing.sm },
  photo: {
    flex: 1,
    height: 120,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  photoText: { fontSize: 11, color: colors.textSecondary, marginTop: 5 },
});
