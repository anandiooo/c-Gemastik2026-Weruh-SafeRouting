import { Button, Card, DemoModeBanner, Screen } from "@/components/UI";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function ReportSuccess() {
  const router = useRouter();
  const reportId = useAppStore((state) => state.lastSubmittedReportId);
  const report = useAppStore((state) => state.submittedReports.find((item) => item.id === reportId));
  const reset = useAppStore((state) => state.resetReportDraft);
  const finish = (href: string) => { reset(); router.replace(href as never); };

  if (!report) return <Screen style={styles.wrap}><Text style={styles.title}>Laporan terakhir tidak ditemukan</Text><Button label="Kembali ke Peta" onPress={() => finish("/(tabs)")} /></Screen>;

  return <Screen style={styles.wrap}>
    <View style={styles.icon}><Ionicons name="checkmark-circle" size={96} color={colors.success} /></View>
    <Text style={styles.title}>Laporan berhasil dikirim</Text>
    <Text style={styles.body}>Laporan tersimpan dan akan diperiksa sebelum memengaruhi peta atau estimasi risiko.</Text>
    <DemoModeBanner />
    <Card style={styles.full}>
      <Text style={styles.small}>Nomor laporan</Text><Text style={styles.id}>{report.publicId}</Text>
      <View style={styles.status}><Ionicons name="time" size={19} color={colors.info} /><Text style={styles.statusText}>Menunggu verifikasi</Text></View>
      <Text style={styles.privacy}>Bukti tidak ditampilkan secara publik. Dalam mode API, bukti disimpan privat dan hanya dapat diakses melalui tautan berizin yang singkat masa berlakunya.</Text>
    </Card>
    <View style={styles.actions}><Button label="Lihat Laporan Ini" onPress={() => finish(`/reports/${report.id}`)} /><Button label="Buat Laporan Lain" variant="secondary" onPress={() => finish("/(tabs)/report")} /><Button label="Kembali ke Peta" variant="ghost" onPress={() => finish("/(tabs)")} /></View>
  </Screen>;
}

const styles = StyleSheet.create({ wrap: { alignItems: "center", justifyContent: "center", paddingHorizontal: spacing.xxl }, icon: { width: 160, height: 160, borderRadius: radius.full, backgroundColor: colors.successSoft, alignItems: "center", justifyContent: "center" }, title: { fontSize: 28, lineHeight: 34, fontWeight: "700", color: colors.text, textAlign: "center" }, body: { fontSize: 16, lineHeight: 24, color: colors.textSecondary, textAlign: "center" }, full: { width: "100%" }, small: { fontSize: 12, lineHeight: 16, color: colors.textTertiary }, id: { fontSize: 19, lineHeight: 26, fontWeight: "700", color: colors.text, marginTop: spacing.xs }, status: { marginTop: spacing.md, flexDirection: "row", gap: spacing.sm, alignItems: "center", padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.infoSoft }, statusText: { fontSize: 14, lineHeight: 20, fontWeight: "700", color: colors.infoStrong }, privacy: { fontSize: 14, lineHeight: 20, color: colors.textSecondary }, actions: { alignSelf: "stretch", gap: spacing.sm } });
