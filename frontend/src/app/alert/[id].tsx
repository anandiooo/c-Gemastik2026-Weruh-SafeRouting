import { MapSurface } from "@/components/map/MapSurface";
import { Button, Card, ErrorState, Header, LoadingState, RiskBadge, Screen, SectionTitle, StatusBadge } from "@/components/UI";
import { useAlert, useAlertActions, useIncident } from "@/hooks/queries";
import { colors, radius, spacing } from "@/theme/tokens";
import { formatDistance } from "@/utils/geo";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function AlertDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const alertQuery = useAlert(id);
  const incidentQuery = useIncident(alertQuery.data?.incidentId);
  const actions = useAlertActions();
  useEffect(() => { if (alertQuery.data && !alertQuery.data.read) actions.markRead.mutate(alertQuery.data.id); }, [alertQuery.data?.id]);
  if (alertQuery.isLoading || incidentQuery.isLoading) return <Screen><Header title="Detail Peringatan" onBack={() => router.back()} /><LoadingState /></Screen>;
  if (alertQuery.isError || incidentQuery.isError || !alertQuery.data || !incidentQuery.data) return <Screen><Header title="Detail Peringatan" onBack={() => router.back()} /><ErrorState body="Peringatan tidak ditemukan atau sudah kedaluwarsa." onRetry={() => { alertQuery.refetch(); incidentQuery.refetch(); }} /></Screen>;
  const alert = alertQuery.data; const incident = incidentQuery.data;
  return <Screen>
    <Header title="Detail Peringatan" onBack={() => router.back()} />
    <View style={styles.head}><View style={styles.icon}><Ionicons name="warning" size={32} color={colors.red} /></View><View style={styles.flex}><Text style={styles.title}>{alert.title}</Text><Text style={styles.meta}>{new Date(alert.createdAt).toLocaleString("id-ID")}</Text></View></View>
    <View style={styles.badges}><RiskBadge risk={alert.risk} /><StatusBadge status={incident.validationStatus} /></View>
    <MapSurface compact incidents={[incident]} selectedIncidentId={incident.id} />
    <Card><SectionTitle title="Mengapa Anda menerima peringatan?" /><Text style={styles.body}>Kejadian berada sekitar {formatDistance(alert.distanceMeters)} dari konteks perjalanan Anda. Tingkat keyakinan data diperkirakan {Math.round(incident.confidence * 100)}%. Informasi dapat berubah.</Text></Card>
    <Card><SectionTitle title="Rekomendasi tindakan" /><Text style={styles.action}>{alert.recommendedAction}</Text><Text style={styles.action}>Disarankan menghindari area bila alternatif tersedia. WERUH tidak menjamin keamanan rute.</Text><Text style={styles.expiry}>Berlaku hingga {new Date(alert.expiresAt).toLocaleString("id-ID")}</Text></Card>
    <Button label="Cari Rute Alternatif" onPress={() => router.push(`/routing/search?avoidIncidentId=${incident.id}`)} /><Button label="Lihat Kejadian" variant="secondary" onPress={() => router.push(`/incident/${incident.id}`)} /><Button label="Tutup Peringatan" variant="ghost" onPress={() => actions.dismiss.mutate(alert.id, { onSuccess: () => router.back() })} />
  </Screen>;
}
const styles = StyleSheet.create({ head: { flexDirection: "row", alignItems: "center", gap: spacing.md }, icon: { width: 58, height: 58, borderRadius: radius.lg, backgroundColor: colors.redSoft, alignItems: "center", justifyContent: "center" }, flex: { flex: 1 }, title: { fontSize: 21, fontWeight: "700", color: colors.text }, meta: { fontSize: 12, color: colors.textSecondary, marginTop: spacing.xs }, badges: { flexDirection: "row", gap: spacing.sm }, body: { fontSize: 14, lineHeight: 22, color: colors.textSecondary }, action: { fontSize: 14, lineHeight: 20, color: colors.textSecondary }, expiry: { fontSize: 12, fontWeight: "700", color: colors.amber } });

