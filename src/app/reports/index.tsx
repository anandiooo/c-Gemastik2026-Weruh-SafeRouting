import { Card, ChoiceChip, Header, Screen, StatusBadge } from "@/components/UI";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
const reports = [
  {
    id: "rep-1",
    title: "Tawuran di Jalan Pemuda",
    location: "Semarang Tengah",
    time: "Hari ini, 14:32",
    status: "review" as const,
  },
  {
    id: "rep-2",
    title: "Pencurian kendaraan",
    location: "Jl. Ahmad Yani",
    time: "Kemarin, 21:10",
    status: "verified" as const,
  },
  {
    id: "rep-3",
    title: "Aktivitas mencurigakan",
    location: "Kota Lama",
    time: "25 Juli, 19:45",
    status: "rejected" as const,
  },
];
export default function MyReports() {
  const router = useRouter();
  return (
    <Screen>
      <Header title="Laporan Saya" onBack={() => router.back()} />
      <View style={styles.filters}>
        <ChoiceChip label="Semua" selected />
        <ChoiceChip label="Diproses" />
        <ChoiceChip label="Terverifikasi" />
        <ChoiceChip label="Ditolak" />
      </View>
      {reports.map((item) => (
        <Pressable
          key={item.id}
          onPress={() => router.push(`/reports/${item.id}`)}
        >
          <Card>
            <View style={styles.row}>
              <View style={styles.icon}>
                <Ionicons
                  name="warning-outline"
                  size={22}
                  color={colors.brand}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.meta}>
                  {item.location} · {item.time}
                </Text>
                <View style={{ marginTop: 7 }}>
                  <StatusBadge status={item.status} />
                </View>
              </View>
              <Ionicons
                name="chevron-forward"
                size={19}
                color={colors.textTertiary}
              />
            </View>
          </Card>
        </Pressable>
      ))}
      <Pressable
        onPress={() => router.push("/(tabs)/report")}
        style={styles.new}
      >
        <Ionicons name="add" size={23} color={colors.white} />
        <Text style={styles.newText}>Buat Laporan Baru</Text>
      </Pressable>
    </Screen>
  );
}
const styles = StyleSheet.create({
  filters: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  row: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  icon: {
    width: 46,
    height: 46,
    borderRadius: radius.lg,
    backgroundColor: colors.brandSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 15, fontWeight: "800", color: colors.text },
  meta: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  new: {
    minHeight: 50,
    borderRadius: radius.md,
    backgroundColor: colors.brand,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
  },
  newText: { color: colors.white, fontWeight: "800" },
});
