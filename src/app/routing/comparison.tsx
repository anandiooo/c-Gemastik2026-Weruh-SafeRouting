import { MapCanvas } from "@/components/MapCanvas";
import { RouteCard } from "@/components/RouteCard";
import { Button, Header, Screen } from "@/components/UI";
import { routes } from "@/data/mock";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing } from "@/theme/tokens";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function RouteComparison() {
  const router = useRouter();
  const selected = useAppStore((s) => s.selectedRouteId);
  const setSelected = useAppStore((s) => s.setSelectedRouteId);
  return (
    <Screen>
      <Header title="Pilihan Rute" onBack={() => router.back()} />
      <View style={styles.points}>
        <Text style={styles.from}>● Lokasi Saya</Text>
        <Text style={styles.to}>● Simpang Lima Semarang</Text>
      </View>
      <MapCanvas route compact />
      {routes.map((route) => (
        <RouteCard
          key={route.id}
          route={route}
          selected={selected === route.id}
          onPress={() => setSelected(route.id)}
        />
      ))}
      <Text style={styles.note}>
        Rekomendasi menggunakan data kejadian aktif, tingkat validasi, jarak,
        dan waktu tempuh.
      </Text>
      <Button
        label="Lihat Detail Rute"
        variant="secondary"
        onPress={() => router.push("/routing/detail")}
      />
      <Button
        label="Mulai Perjalanan"
        onPress={() => router.push("/routing/navigation")}
      />
    </Screen>
  );
}
const styles = StyleSheet.create({
  points: { gap: 7 },
  from: { fontSize: 13, fontWeight: "700", color: colors.green },
  to: { fontSize: 13, fontWeight: "700", color: colors.brand },
  note: {
    fontSize: 12,
    lineHeight: 18,
    color: colors.textSecondary,
    textAlign: "center",
    marginVertical: spacing.sm,
  },
});
