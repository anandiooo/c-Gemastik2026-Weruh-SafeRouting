import {
  Card,
  ChoiceChip,
  Header,
  Screen,
  SectionTitle,
} from "@/components/UI";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";
const rows = [
  ["Peringatan risiko tinggi", "Alert area dengan risiko tinggi"],
  ["Alert selama perjalanan", "Peringatan yang relevan dengan rute"],
  ["Status laporan", "Pembaruan proses validasi"],
  ["Informasi sistem", "Pengumuman aplikasi"],
];
export default function NotificationSettings() {
  const router = useRouter();
  const [values, setValues] = useState([true, true, true, false]);
  return (
    <Screen>
      <Header title="Pengaturan Notifikasi" onBack={() => router.back()} />
      <Card>
        <View style={styles.push}>
          <View style={styles.icon}>
            <Ionicons name="notifications" size={25} color={colors.brand} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Notifikasi push</Text>
            <Text style={styles.body}>
              Terima peringatan saat aplikasi tidak dibuka.
            </Text>
          </View>
          <Switch value trackColor={{ true: colors.brand }} />
        </View>
      </Card>
      <SectionTitle title="Jenis notifikasi" />
      <Card style={{ padding: 0, gap: 0 }}>
        {rows.map((row, i) => (
          <View
            key={row[0]}
            style={[styles.row, i < rows.length - 1 && styles.border]}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{row[0]}</Text>
              <Text style={styles.body}>{row[1]}</Text>
            </View>
            <Switch
              value={values[i]}
              onValueChange={(v) =>
                setValues(values.map((x, j) => (j === i ? v : x)))
              }
              trackColor={{ true: colors.brand }}
            />
          </View>
        ))}
      </Card>
      <SectionTitle title="Radius peringatan" />
      <View style={styles.chips}>
        <ChoiceChip label="500 m" />
        <ChoiceChip label="1 km" selected />
        <ChoiceChip label="2 km" />
        <ChoiceChip label="5 km" />
      </View>
      <SectionTitle title="Tingkat minimum" />
      <View style={styles.chips}>
        <ChoiceChip label="Semua" />
        <ChoiceChip label="Sedang & tinggi" />
        <ChoiceChip label="Tinggi saja" selected tone="red" />
      </View>
      <Pressable style={styles.quiet}>
        <Ionicons name="moon-outline" size={22} color={colors.blue} />
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Jangan ganggu</Text>
          <Text style={styles.body}>22:00–06:00</Text>
        </View>
        <Ionicons
          name="chevron-forward"
          size={20}
          color={colors.textTertiary}
        />
      </Pressable>
    </Screen>
  );
}
const styles = StyleSheet.create({
  push: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  icon: {
    width: 48,
    height: 48,
    borderRadius: radius.lg,
    backgroundColor: colors.brandSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 14, fontWeight: "800", color: colors.text },
  body: {
    fontSize: 11,
    lineHeight: 17,
    color: colors.textSecondary,
    marginTop: 3,
  },
  row: {
    minHeight: 68,
    paddingHorizontal: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
  },
  border: { borderBottomWidth: 1, borderBottomColor: colors.border },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  quiet: {
    minHeight: 66,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "center",
  },
});
