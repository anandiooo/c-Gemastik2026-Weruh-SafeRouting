import {
  Button,
  Card,
  ChoiceChip,
  Field,
  Header,
  Screen,
  SectionTitle,
} from "@/components/UI";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
export default function ReportStepTwo() {
  const router = useRouter();
  const draft = useAppStore((s) => s.reportDraft);
  const update = useAppStore((s) => s.updateReportDraft);
  return (
    <Screen>
      <Header
        title="Buat Laporan"
        subtitle="Langkah 2 dari 2"
        onBack={() => router.back()}
      />
      <SectionTitle title="Tingkat keparahan" />
      <View style={styles.severity}>
        <ChoiceChip
          label="Rendah"
          tone="green"
          selected={draft.severity === "low"}
          onPress={() => update({ severity: "low" })}
        />
        <ChoiceChip
          label="Sedang"
          tone="amber"
          selected={draft.severity === "medium"}
          onPress={() => update({ severity: "medium" })}
        />
        <ChoiceChip
          label="Tinggi"
          tone="red"
          selected={draft.severity === "high"}
          onPress={() => update({ severity: "high" })}
        />
      </View>
      <SectionTitle title="Waktu kejadian" />
      <View style={styles.row}>
        <Card style={{ flex: 1 }}>
          <Text style={styles.small}>Tanggal</Text>
          <Text style={styles.value}>Hari ini</Text>
        </Card>
        <Card style={{ flex: 1 }}>
          <Text style={styles.small}>Waktu</Text>
          <Text style={styles.value}>14:30</Text>
        </Card>
      </View>
      <SectionTitle title="Bukti foto" action="Opsional" />
      <View style={styles.photos}>
        {[1, 2].map((n) => (
          <View key={n} style={styles.photo}>
            <Ionicons name="image" size={30} color={colors.textTertiary} />
            <Text style={styles.photoText}>Foto {n}</Text>
          </View>
        ))}
        <Pressable style={[styles.photo, styles.add]}>
          <Ionicons name="add" size={32} color={colors.brand} />
          <Text style={styles.addText}>Tambah</Text>
        </Pressable>
      </View>
      <Field
        label="Informasi tambahan"
        multiline
        placeholder="Tambahkan ciri lokasi atau informasi relevan lainnya."
      />
      <View style={styles.check}>
        <Ionicons name="checkbox" size={22} color={colors.brand} />
        <Text style={styles.checkText}>
          Saya memastikan informasi ini sesuai dengan yang saya ketahui.
        </Text>
      </View>
      <Button
        label="Pratinjau Laporan"
        onPress={() => router.push("/report/preview")}
      />
    </Screen>
  );
}
const styles = StyleSheet.create({
  severity: { flexDirection: "row", gap: spacing.sm },
  row: { flexDirection: "row", gap: spacing.md },
  small: { fontSize: 10, color: colors.textTertiary },
  value: { fontSize: 15, fontWeight: "800", color: colors.text },
  photos: { flexDirection: "row", gap: spacing.sm },
  photo: {
    flex: 1,
    height: 105,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  add: {
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.brand,
    backgroundColor: colors.brandSoft,
  },
  photoText: { fontSize: 10, color: colors.textSecondary, marginTop: 5 },
  addText: { fontSize: 10, color: colors.brand, fontWeight: "700" },
  check: { flexDirection: "row", alignItems: "flex-start", gap: spacing.sm },
  checkText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    color: colors.textSecondary,
  },
});
