import { Card, ChoiceChip, EmptyState, ErrorState, Header, IconButton, LoadingState, RiskBadge, Screen } from "@/components/UI";
import { useAlertActions, useAlerts } from "@/hooks/queries";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { FlatList, Pressable, RefreshControl, StyleSheet, Text, View } from "react-native";

export default function AlertsScreen() {
  const router = useRouter();
  const query = useAlerts();
  const actions = useAlertActions();
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [risk, setRisk] = useState<"all" | "high">("all");
  const alerts = useMemo(() => (query.data ?? []).filter((alert) => (!unreadOnly || !alert.read) && (risk === "all" || alert.risk === "high" || alert.risk === "critical")), [query.data, unreadOnly, risk]);
  return <Screen scroll={false}>
    <Header title={`Pusat Peringatan (${(query.data ?? []).filter((item) => !item.read).length})`} right={<IconButton name="checkmark-done" accessibilityLabel="Tandai semua sudah dibaca" onPress={() => actions.markAll.mutate()} />} />
    <View style={styles.tabs}><ChoiceChip label="Semua" selected={!unreadOnly} onPress={() => setUnreadOnly(false)} /><ChoiceChip label="Belum dibaca" selected={unreadOnly} onPress={() => setUnreadOnly(true)} /><ChoiceChip label="Risiko tinggi" tone="red" selected={risk === "high"} onPress={() => setRisk((value) => value === "high" ? "all" : "high")} /></View>
    {query.isLoading ? <LoadingState label="Memuat peringatan…" /> : query.isError ? <ErrorState body="Peringatan belum dapat dimuat." onRetry={() => query.refetch()} /> : !alerts.length ? <EmptyState icon="notifications-off-outline" title="Belum ada peringatan" body="Tidak ada peringatan yang sesuai dengan filter." actionLabel="Tampilkan semua" onAction={() => { setUnreadOnly(false); setRisk("all"); }} /> : <FlatList data={alerts} keyExtractor={(item) => item.id} contentContainerStyle={styles.list} refreshControl={<RefreshControl refreshing={query.isRefetching} onRefresh={() => query.refetch()} tintColor={colors.brand} />} renderItem={({ item: alert }) => <Pressable onPress={() => router.push(`/alert/${alert.id}`)} accessibilityRole="button" accessibilityLabel={`Buka ${alert.title}, ${alert.body}, ${alert.timeLabel}, ${alert.read ? "sudah dibaca" : "belum dibaca"}`}><Card style={!alert.read ? styles.unread : undefined}><View style={styles.row}><View style={[styles.icon, { backgroundColor: alert.risk === "high" || alert.risk === "critical" ? colors.redSoft : alert.risk === "medium" ? colors.amberSoft : colors.greenSoft }]}><Ionicons name={alert.risk === "high" || alert.risk === "critical" ? "warning" : "notifications"} size={23} color={alert.risk === "high" || alert.risk === "critical" ? colors.red : alert.risk === "medium" ? colors.amber : colors.green} /></View><View style={styles.flex}><View style={styles.titleRow}><Text style={styles.title}>{alert.title}</Text>{!alert.read ? <View style={styles.new}><Text style={styles.newText}>Belum dibaca</Text></View> : null}</View><Text style={styles.body}>{alert.body}</Text><Text style={styles.time}>{alert.timeLabel}</Text></View><Ionicons name="chevron-forward" size={20} color={colors.textTertiary} /></View><View style={styles.badgeRow}><RiskBadge risk={alert.risk} /></View></Card></Pressable>} />}
  </Screen>;
}
const styles = StyleSheet.create({ tabs: { flexDirection: "row", gap: spacing.sm, flexWrap: "wrap" }, list: { gap: spacing.md, paddingBottom: spacing.xl }, unread: { borderColor: colors.actionPrimary, borderLeftWidth: 4 }, row: { flexDirection: "row", gap: spacing.md, alignItems: "center" }, icon: { width: 48, height: 48, borderRadius: radius.lg, alignItems: "center", justifyContent: "center" }, flex: { flex: 1 }, titleRow: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: spacing.sm }, title: { flex: 1, minWidth: 140, fontSize: 16, lineHeight: 24, fontWeight: "700", color: colors.text }, body: { fontSize: 14, lineHeight: 20, color: colors.textSecondary, marginTop: spacing.xs }, time: { fontSize: 12, lineHeight: 16, color: colors.textTertiary, marginTop: spacing.xs }, new: { backgroundColor: colors.actionPrimarySoft, borderRadius: radius.full, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs }, newText: { fontSize: 12, color: colors.actionPrimary, fontWeight: "700" }, badgeRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" } });

