import { MapSurface } from "@/components/map/MapSurface";
import { Button, Card, ConfirmationModal, ErrorState, Header, IconButton, LoadingState, RiskBadge, Screen, SectionTitle, StatusBadge, Toast } from "@/components/UI";
import { useIncident } from "@/hooks/queries";
import { repositories } from "@/services/repositories";
import { colors, radius, spacing } from "@/theme/tokens";
import { formatDistance, haversineDistance } from "@/utils/geo";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Share, StyleSheet, Text, View } from "react-native";
import { useAppStore } from "@/store/useAppStore";
import { getErrorMessage } from "@/utils/errors";

export default function IncidentDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const query = useIncident(id);
  const userCoordinate = useAppStore((state) => state.currentCoordinate ?? state.manualCoordinate);
  const [confirm, setConfirm] = useState(false);
  const [message, setMessage] = useState<{ text: string; tone: "success" | "error" }>();
  if (query.isLoading) return <Screen><Header title="Detail Kejadian" onBack={() => router.back()} /><LoadingState /></Screen>;
  if (query.isError || !query.data) return <Screen><Header title="Detail Kejadian" onBack={() => router.back()} /><ErrorState body="Kejadian tidak ditemukan atau belum dapat dimuat." onRetry={() => query.refetch()} /></Screen>;
  const incident = query.data;
  const share = () => Share.share({ message: `${incident.title}\n${incident.address}\n${incident.description}\nInformasi dapat berubah — WERUH` });
  const reportIncorrect = async () => { try { await repositories.incidents.reportIncorrect(incident.id, "Informasi lokasi atau status perlu ditinjau ulang."); setMessage({ text: "Masukan terkirim untuk ditinjau.", tone: "success" }); } catch (reason) { setMessage({ text: getErrorMessage(reason), tone: "error" }); } finally { setConfirm(false); } };
  return <Screen>
    <Header title="Detail Kejadian" onBack={() => router.back()} right={<IconButton name="share-outline" accessibilityLabel="Bagikan kejadian" onPress={share} />} />
    <Toast message={message?.text} tone={message?.tone} />
    <MapSurface compact incidents={[incident]} selectedIncidentId={incident.id} userCoordinate={userCoordinate} />
    <View style={styles.titleRow}><View style={styles.icon}><Ionicons name="warning" size={26} color={colors.red} /></View><View style={styles.flex}><Text style={styles.title}>{incident.title}</Text><Text style={styles.location}>{incident.address}</Text></View></View>
    <View style={styles.badges}><RiskBadge risk={incident.risk} /><StatusBadge status={incident.validationStatus} /></View>
    <Card><SectionTitle title="Ringkasan" /><Text style={styles.description}>{incident.description}</Text><Info label="Kategori" value={incident.categoryLabel} /><Info label="Waktu kejadian" value={new Date(incident.eventTime).toLocaleString("id-ID")} /><Info label="Diterima WERUH" value={new Date(incident.receivedTime).toLocaleString("id-ID")} /><Info label="Sumber" value={sourceLabel(incident.sourceType)} /><Info label="Tingkat keyakinan data" value={`${Math.round(incident.confidence * 100)}%`} /><Info label="Konfirmasi" value={`${incident.confirmations} warga`} />{userCoordinate ? <Info label="Jarak perkiraan" value={formatDistance(haversineDistance(userCoordinate, incident.coordinate))} /> : null}{incident.expiresAt ? <Info label="Berlaku hingga" value={new Date(incident.expiresAt).toLocaleString("id-ID")} /> : null}</Card>
    <Card><SectionTitle title="Bukti & lampiran" /><Text style={styles.description}>{incident.evidenceUrls.length ? `${incident.evidenceUrls.length} lampiran tersedia untuk peninjauan terbatas. URI dan lokasi bukti tidak ditampilkan kepada publik.` : "Bukti tidak ditampilkan pada prototipe publik untuk menjaga privasi."}</Text></Card>
    <Button label="Lihat pada Peta" variant="secondary" onPress={() => router.replace("/(tabs)")} /><Button label="Cari Rute Lebih Rendah Risiko" onPress={() => router.push(`/routing/search?avoidIncidentId=${incident.id}`)} /><Button label="Laporkan Informasi Keliru" variant="ghost" onPress={() => setConfirm(true)} />
    <ConfirmationModal visible={confirm} title="Laporkan informasi keliru?" body="Tim moderasi mock akan menerima permintaan peninjauan lokasi dan status kejadian ini." confirmLabel="Kirim Masukan" onConfirm={reportIncorrect} onCancel={() => setConfirm(false)} />
  </Screen>;
}
function Info({ label, value }: { label: string; value: string }) { return <View style={styles.info}><Text style={styles.infoLabel}>{label}</Text><Text style={styles.infoValue}>{value}</Text></View>; }
function sourceLabel(value: string) { return value === "citizen" ? "Laporan warga" : value === "news" ? "Data historis berita" : value === "official" ? "Sumber resmi" : value === "cctv" ? "Sinyal sensor—belum diverifikasi" : "Mode demonstrasi"; }
const styles = StyleSheet.create({ titleRow: { flexDirection: "row", alignItems: "center", gap: spacing.md }, icon: { width: 52, height: 52, borderRadius: radius.lg, backgroundColor: colors.redSoft, alignItems: "center", justifyContent: "center" }, flex: { flex: 1 }, title: { fontSize: 22, fontWeight: "700", color: colors.text }, location: { fontSize: 14, color: colors.textSecondary, marginTop: spacing.xs }, badges: { flexDirection: "row", gap: spacing.sm }, description: { fontSize: 14, lineHeight: 22, color: colors.textSecondary }, info: { flexDirection: "row", justifyContent: "space-between", gap: spacing.md, paddingTop: spacing.sm, borderTopWidth: 1, borderTopColor: colors.border }, infoLabel: { fontSize: 12, color: colors.textSecondary }, infoValue: { flex: 1, textAlign: "right", fontSize: 12, fontWeight: "700", color: colors.text } });

