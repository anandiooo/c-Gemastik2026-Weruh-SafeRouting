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

const categories = [
  { label: "Begal", icon: "shield-outline" as const },
  { label: "Tawuran", icon: "people-outline" as const },
  { label: "Pencurian", icon: "bag-remove-outline" as const },
  { label: "Pelecehan", icon: "hand-left-outline" as const },
  { label: "Mencurigakan", icon: "eye-outline" as const },
  { label: "Lainnya", icon: "ellipsis-horizontal" as const },
];
export default function ReportStepOne() {
  const router = useRouter();
  const draft = useAppStore((s) => s.reportDraft);
  const update = useAppStore((s) => s.updateReportDraft);
  return (
    <Screen>
      <Header title="Buat Laporan" subtitle="Langkah 1 dari 2" />
      <SectionTitle title="Kategori kejadian" />
      <View style={styles.grid}>
        {categories.map((item) => (
          <Pressable
            key={item.label}
            onPress={() => update({ category: item.label })}
            style={[
              styles.category,
              draft.category === item.label && styles.selected,
            ]}
          >
            <Ionicons
              name={item.icon}
              size={25}
              color={
                draft.category === item.label
                  ? colors.brand
                  : colors.textSecondary
              }
            />
            <Text
              style={[
                styles.categoryText,
                draft.category === item.label && { color: colors.brand },
              ]}
            >
              {item.label}
            </Text>
          </Pressable>
        ))}
      </View>
      <SectionTitle title="Status kejadian" />
      <View style={styles.row}>
        <ChoiceChip
          label="Sedang terjadi"
          selected={draft.active}
          tone="red"
          onPress={() => update({ active: true })}
        />
        <ChoiceChip
          label="Sudah selesai"
          selected={!draft.active}
          onPress={() => update({ active: false })}
        />
      </View>
      <Pressable onPress={() => router.push("/report/location")}>
        <Card>
          <View style={styles.location}>
            <Ionicons name="location" size={24} color={colors.brand} />
            <View style={{ flex: 1 }}>
              <Text style={styles.locationLabel}>Lokasi kejadian</Text>
              <Text style={styles.locationValue}>{draft.location}</Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={colors.textTertiary}
            />
          </View>
        </Card>
      </Pressable>
      <Field
        label="Deskripsi"
        value={draft.description}
        onChangeText={(description) => update({ description })}
        multiline
        placeholder="Jelaskan apa yang terjadi dan informasi relevan lainnya."
      />
      <Button
        label="Lanjut ke Bukti"
        onPress={() => router.push("/report/step-two")}
      />
    </Screen>
  );
}
const styles = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
  category: {
    width: "30%",
    minWidth: 96,
    height: 92,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  selected: {
    borderColor: colors.brand,
    borderWidth: 2,
    backgroundColor: colors.brandSoft,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.textSecondary,
  },
  row: { flexDirection: "row", gap: spacing.sm, flexWrap: "wrap" },
  location: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  locationLabel: { fontSize: 12, color: colors.textSecondary },
  locationValue: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
    marginTop: 3,
  },
});
