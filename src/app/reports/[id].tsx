import {
  Button,
  Card,
  Header,
  Screen,
  SectionTitle,
  StatusBadge,
} from "@/components/UI";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function MyReportDetail() {
  const router = useRouter();
  return (
    <Screen>
      <Header title="Detail Laporan" onBack={() => router.back()} />
      <View style={styles.head}>
        <View style={styles.icon}>
          <Ionicons name="people" size={26} color={colors.brand} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Tawuran di Jalan Pemuda</Text>
          <Text style={styles.id}>RSP-2026-0727-0012</Text>
        </View>
        <StatusBadge status="review" />
      </View>
      <Card>
        <Info
          icon="calendar-outline"
          label="Dibuat"
          value="27 Juli 2026, 14:32"
        />
        <Info
          icon="location-outline"
          label="Lokasi"
          value="Jl. Pemuda, Semarang Tengah"
        />
        <Info icon="warning-outline" label="Kategori" value="Tawuran" />
        <Info
          icon="document-text-outline"
          label="Deskripsi"
          value="Keributan antar kelompok terjadi di sekitar simpang jalan."
        />
      </Card>
      <Card>
        <SectionTitle title="Status laporan" />
        <Timeline active title="Laporan dibuat" time="14:32" />
        <Timeline active title="Pemeriksaan otomatis selesai" time="14:33" />
        <Timeline active title="Sedang diperiksa moderator" time="14:41" />
        <Timeline title="Menunggu keputusan" time="-" />
      </Card>
      <Card>
        <SectionTitle title="Bukti" />
        <View style={styles.photos}>
          {[1, 2].map((n) => (
            <View key={n} style={styles.photo}>
              <Ionicons
                name="image-outline"
                size={30}
                color={colors.textTertiary}
              />
              <Text style={styles.photoText}>Foto {n}</Text>
            </View>
          ))}
        </View>
      </Card>
      <Button label="Tambahkan Informasi" variant="secondary" />
      <Button
        label="Kembali ke Peta"
        onPress={() => router.replace("/(tabs)")}
      />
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
      <Ionicons name={icon} size={20} color={colors.brand} />
      <View style={{ flex: 1 }}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}
function Timeline({
  active,
  title,
  time,
}: {
  active?: boolean;
  title: string;
  time: string;
}) {
  return (
    <View style={styles.timeline}>
      <View style={[styles.timelineDot, active && styles.timelineDotActive]} />
      <View style={{ flex: 1 }}>
        <Text style={styles.timelineTitle}>{title}</Text>
        <Text style={styles.timelineTime}>{time}</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  head: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  icon: {
    width: 54,
    height: 54,
    borderRadius: radius.lg,
    backgroundColor: colors.brandSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 19, fontWeight: "900", color: colors.text },
  id: { fontSize: 11, color: colors.textTertiary, marginTop: 4 },
  info: { flexDirection: "row", gap: spacing.md, alignItems: "flex-start" },
  infoLabel: { fontSize: 10, color: colors.textTertiary },
  infoValue: {
    fontSize: 13,
    lineHeight: 20,
    fontWeight: "700",
    color: colors.text,
    marginTop: 3,
  },
  timeline: {
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "center",
    minHeight: 46,
  },
  timelineDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.borderStrong,
    borderWidth: 3,
    borderColor: colors.white,
  },
  timelineDotActive: { backgroundColor: colors.green },
  timelineTitle: { fontSize: 13, fontWeight: "700", color: colors.text },
  timelineTime: { fontSize: 11, color: colors.textTertiary, marginTop: 2 },
  photos: { flexDirection: "row", gap: spacing.sm },
  photo: {
    flex: 1,
    height: 110,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  photoText: { fontSize: 10, color: colors.textSecondary, marginTop: 4 },
});
