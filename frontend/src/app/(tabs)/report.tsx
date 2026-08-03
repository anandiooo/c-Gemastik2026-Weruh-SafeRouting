import { Button, Card, ChoiceChip, Field, Header, Screen, SectionTitle, Toast } from "@/components/UI";
import { reportStepOneSchema } from "@/schemas";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import type { IncidentCategory } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { z } from "zod";

const categories: { value: IncidentCategory; label: string; icon: React.ComponentProps<typeof Ionicons>["name"] }[] = [
  { value: "begal", label: "Begal", icon: "shield-outline" }, { value: "tawuran", label: "Tawuran", icon: "people-outline" },
  { value: "theft", label: "Pencurian", icon: "bag-remove-outline" }, { value: "harassment", label: "Pelecehan", icon: "hand-left-outline" },
  { value: "suspicious_activity", label: "Mencurigakan", icon: "eye-outline" }, { value: "other", label: "Lainnya", icon: "ellipsis-horizontal" },
];
type Form = z.infer<typeof reportStepOneSchema>;
export default function ReportStepOne() {
  const router = useRouter(); const draft = useAppStore((state) => state.reportDraft); const update = useAppStore((state) => state.updateReportDraft);
  const { control, handleSubmit, setValue, watch, formState: { errors } } = useForm<Form>({ resolver: zodResolver(reportStepOneSchema), defaultValues: { category: draft.category, eventStatus: draft.eventStatus, eventDate: draft.eventDate, eventTime: draft.eventTime, description: draft.description, severity: draft.severity, address: draft.address } });
  const category = watch("category") as IncidentCategory; const status = watch("eventStatus"); const severity = watch("severity");
  useEffect(() => { setValue("address", draft.address, { shouldValidate: Boolean(draft.address) }); }, [draft.address, setValue]);
  const next = (value: Form) => { update(value); router.push("/report/step-two"); };
  return <Screen><Header title="Buat Laporan" subtitle="Langkah 1 dari 3 · Kejadian" /><Toast message="Draf tersimpan otomatis di perangkat." /><SectionTitle title="Kategori kejadian" /><View style={styles.grid}>{categories.map((item) => <Pressable key={item.value} onPress={() => { setValue("category", item.value); update({ category: item.value, categoryLabel: item.label }); }} style={[styles.category, category === item.value && styles.selected]} accessibilityRole="radio" accessibilityLabel={`Kategori ${item.label}`} accessibilityState={{ selected: category === item.value }}><Ionicons name={item.icon} size={25} color={category === item.value ? colors.brand : colors.textSecondary} /><Text style={[styles.categoryText, category === item.value && styles.selectedText]}>{item.label}</Text></Pressable>)}</View>
    <SectionTitle title="Status kejadian" /><View style={styles.row}><ChoiceChip label="Sedang terjadi" selected={status === "active"} tone="red" onPress={() => { setValue("eventStatus", "active"); update({ eventStatus: "active" }); }} /><ChoiceChip label="Sudah selesai" selected={status === "completed"} onPress={() => { setValue("eventStatus", "completed"); update({ eventStatus: "completed" }); }} /></View>
    <View style={styles.row}><View style={styles.half}><Controller control={control} name="eventDate" render={({ field }) => <Field label="Tanggal (YYYY-MM-DD)" value={field.value} onChangeText={(value) => { field.onChange(value); update({ eventDate: value }); }} placeholder="2026-08-02" icon="calendar-outline" error={errors.eventDate?.message} />} /></View><View style={styles.half}><Controller control={control} name="eventTime" render={({ field }) => <Field label="Waktu (HH:mm)" value={field.value} onChangeText={(value) => { field.onChange(value); update({ eventTime: value }); }} placeholder="14:30" icon="time-outline" error={errors.eventTime?.message} />} /></View></View>
    <Pressable onPress={() => router.push("/report/location")} accessibilityRole="button" accessibilityLabel={`Pilih lokasi kejadian. ${draft.address || "Belum dipilih"}`}><Card><View style={styles.location}><Ionicons name="location" size={24} color={colors.brand} /><View style={styles.flex}><Text style={styles.locationLabel}>Lokasi kejadian</Text><Text style={styles.locationValue}>{draft.address || "Pilih lokasi pada peta"}</Text>{errors.address?.message ? <Text style={styles.error}>{errors.address.message}</Text> : null}</View><Ionicons name="chevron-forward" size={20} color={colors.textTertiary} /></View></Card></Pressable>
    <Controller control={control} name="description" render={({ field }) => <Field label="Deskripsi" value={field.value} onChangeText={(value) => { field.onChange(value); update({ description: value }); }} multiline placeholder="Jelaskan apa yang terjadi, ciri lokasi, dan informasi relevan." error={errors.description?.message} />} />
    <SectionTitle title="Keparahan yang diamati" /><View style={styles.row}><ChoiceChip label="Rendah" tone="green" selected={severity <= 2} onPress={() => { setValue("severity", 2); update({ severity: 2 }); }} /><ChoiceChip label="Sedang" tone="amber" selected={severity === 3} onPress={() => { setValue("severity", 3); update({ severity: 3 }); }} /><ChoiceChip label="Tinggi" tone="red" selected={severity >= 4} onPress={() => { setValue("severity", 5); update({ severity: 5 }); }} /></View>
    <Button label="Lanjut ke Lokasi & Bukti" onPress={handleSubmit(next)} />
  </Screen>;
}
const styles = StyleSheet.create({ grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md }, category: { flexGrow: 1, flexBasis: 96, minWidth: 96, minHeight: 96, padding: spacing.sm, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white, alignItems: "center", justifyContent: "center", gap: spacing.sm }, selected: { borderColor: colors.brand, borderWidth: 2, backgroundColor: colors.brandSoft }, categoryText: { fontSize: 14, lineHeight: 18, fontWeight: "700", color: colors.textSecondary, textAlign: "center" }, selectedText: { color: colors.brand }, row: { flexDirection: "row", gap: spacing.sm, flexWrap: "wrap" }, half: { flex: 1, minWidth: 140 }, location: { minHeight: 48, flexDirection: "row", alignItems: "center", gap: spacing.md }, flex: { flex: 1 }, locationLabel: { fontSize: 14, color: colors.textSecondary }, locationValue: { fontSize: 16, lineHeight: 22, fontWeight: "700", color: colors.text, marginTop: spacing.xs }, error: { color: colors.red, fontSize: 12, lineHeight: 16, marginTop: spacing.xs } });
