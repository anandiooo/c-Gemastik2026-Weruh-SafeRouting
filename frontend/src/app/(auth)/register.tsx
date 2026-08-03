import { Button, Field, FormFieldError, Header, Screen, Toast } from "@/components/UI";
import { registrationSchema, type RegistrationInput } from "@/schemas";
import { repositories } from "@/services/repositories";
import { colors, spacing } from "@/theme/tokens";
import { getErrorMessage } from "@/utils/errors";
import { zodResolver } from "@hookform/resolvers/zod";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function RegisterScreen() {
  const router = useRouter();
  const { control, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<RegistrationInput>({ resolver: zodResolver(registrationSchema), defaultValues: { fullName: "", email: "", password: "", confirmation: "", termsAccepted: false } });
  const submit = async (value: RegistrationInput) => { try { await repositories.auth.register(value); router.replace("/(auth)/splash"); } catch (reason) { setError("root", { message: getErrorMessage(reason) }); } };
  return <Screen>
    <Header title="Buat Akun Baru" onBack={() => router.back()} />
    {errors.root?.message ? <Toast message={errors.root.message} tone="error" /> : null}
    <Controller control={control} name="fullName" render={({ field }) => <Field label="Nama lengkap" value={field.value} onChangeText={field.onChange} placeholder="Nama Anda" icon="person-outline" autoCapitalize="words" error={errors.fullName?.message} />} />
    <Controller control={control} name="email" render={({ field }) => <Field label="Email" value={field.value} onChangeText={field.onChange} placeholder="email@contoh.com" icon="mail-outline" keyboardType="email-address" autoCapitalize="none" error={errors.email?.message} />} />
    <Controller control={control} name="password" render={({ field }) => <Field label="Kata sandi" value={field.value} onChangeText={field.onChange} placeholder="Minimal 8 karakter" secureTextEntry icon="lock-closed-outline" error={errors.password?.message} />} />
    <Controller control={control} name="confirmation" render={({ field }) => <Field label="Konfirmasi kata sandi" value={field.value} onChangeText={field.onChange} placeholder="Ulangi kata sandi" secureTextEntry icon="shield-checkmark-outline" error={errors.confirmation?.message} />} />
    <Controller control={control} name="termsAccepted" render={({ field }) => <View><Pressable onPress={() => field.onChange(!field.value)} style={styles.termsRow} accessibilityRole="checkbox" accessibilityState={{ checked: field.value }}><Ionicons name={field.value ? "checkbox" : "square-outline"} size={22} color={field.value ? colors.brand : colors.textTertiary} /><Text style={styles.terms}>Saya menyetujui <Text style={styles.link}>Syarat, Ketentuan, dan Kebijakan Privasi</Text>.</Text></Pressable>{errors.termsAccepted?.message ? <FormFieldError message={errors.termsAccepted.message} /> : null}</View>} />
    <Text style={styles.passwordHint}>Gunakan sedikitnya 8 karakter. Data akun ini hanya tersimpan lokal dalam mode mock.</Text>
    <Button label="Daftar" loading={isSubmitting} onPress={handleSubmit(submit)} />
    <Text style={styles.login}>Sudah punya akun?</Text><Button label="Masuk" variant="ghost" onPress={() => router.replace("/(auth)/login")} />
  </Screen>;
}
const styles = StyleSheet.create({ termsRow: { minHeight: 48, paddingVertical: spacing.sm, flexDirection: "row", alignItems: "flex-start", gap: spacing.sm }, terms: { flex: 1, fontSize: 14, lineHeight: 20, color: colors.textSecondary }, link: { color: colors.actionPrimary, fontWeight: "700" }, passwordHint: { fontSize: 14, lineHeight: 20, color: colors.textSecondary }, login: { fontSize: 16, lineHeight: 24, textAlign: "center", color: colors.textSecondary, marginTop: spacing.sm } });

