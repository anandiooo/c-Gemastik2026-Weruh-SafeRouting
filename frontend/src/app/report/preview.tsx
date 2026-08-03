import { Button, Card, ConfirmationModal, Header, LoadingOverlay, RiskBadge, Screen, SectionTitle, Toast } from "@/components/UI";
import { useSubmitReport } from "@/hooks/queries";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import { getErrorMessage } from "@/utils/errors";
import { riskLevel } from "@/utils/risk";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
export default function ReportPreview() {
  const router = useRouter(); const draft = useAppStore((state) => state.reportDraft); const reset = useAppStore((state) => state.resetReportDraft); const mutation = useSubmitReport(); const [cancel, setCancel] = useState(false); const [error, setError] = useState<string>();
  const submit = () => mutation.mutate(draft, { onSuccess: () => router.replace("/report/success"), onError: (reason) => { const message = getErrorMessage(reason); setError(message); if (message.toLowerCase().includes("bukti")) router.push("/report/upload-error"); } });
  return <Screen><Header title="Pratinjau Laporan" subtitle="Langkah 3 dari 3 · Tinjau" onBack={() => router.back()} /><Toast message={error} tone="error" /><Card><Row label="Kategori" value={draft.categoryLabel} /><Row label="Lokasi" value={draft.address} /><Row label="Waktu kejadian" value={`${draft.eventDate}, ${draft.eventTime}`} /><View style={styles.riskRow}><Text style={styles.label}>Estimasi keparahan</Text><RiskBadge risk={riskLevel(draft.severity * 18)} /></View><Row label="Status" value={draft.eventStatus === "active" ? "Masih berlangsung" : "Sudah selesai"} /><Row label="Pelapor" value={draft.isAnonymous ? "Anonim" : "Menggunakan profil"} /></Card>
    <Card><SectionTitle title="Deskripsi" action="Edit" onAction={() => router.replace("/(tabs)/report")} /><Text style={styles.description}>{draft.description}</Text>{draft.additionalInformation ? <Text style={styles.description}>{draft.additionalInformation}</Text> : null}</Card>
    <Card><SectionTitle title="Bukti lokal" action="Edit" onAction={() => router.back()} />{draft.evidence.length ? <View style={styles.photos}>{draft.evidence.map((item) => <View key={item.id} style={styles.photo}>{item.type === "image" ? <Image source={{ uri: item.uri }} style={styles.image} /> : <Ionicons name="videocam" size={32} color={colors.textTertiary} />}</View>)}</View> : <Text style={styles.description}>Tidak ada bukti ditambahkan.</Text>}</Card>
    <Button label="Kirim Laporan" loading={mutation.isPending} onPress={submit} /><Button label="Simpan Draft" variant="secondary" onPress={() => router.replace("/(tabs)")} /><Button label="Batalkan Laporan" variant="ghost" onPress={() => setCancel(true)} />
    <ConfirmationModal visible={cancel} title="Batalkan draft?" body="Semua isian draft laporan ini akan dihapus dari perangkat." confirmLabel="Hapus Draft" destructive onConfirm={() => { reset(); router.replace("/(tabs)"); }} onCancel={() => setCancel(false)} /><LoadingOverlay visible={mutation.isPending} label="Mengirim laporan dan mencegah kiriman ganda…" />
  </Screen>;
}
function Row({ label, value }: { label: string; value: string }) { return <View style={styles.row}><Text style={styles.label}>{label}</Text><Text style={styles.value}>{value}</Text></View>; }
const styles = StyleSheet.create({ row: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", gap: spacing.md, paddingBottom: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border }, label: { fontSize: 14, lineHeight: 20, color: colors.textSecondary }, value: { flexGrow: 1, flexBasis: 180, textAlign: "right", fontSize: 16, lineHeight: 24, fontWeight: "700", color: colors.text }, riskRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, justifyContent: "space-between", alignItems: "center" }, description: { fontSize: 16, lineHeight: 24, color: colors.textSecondary }, photos: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }, photo: { width: 92, height: 92, borderRadius: radius.md, backgroundColor: colors.surfaceMuted, alignItems: "center", justifyContent: "center", overflow: "hidden" }, image: { width: "100%", height: "100%" } });
