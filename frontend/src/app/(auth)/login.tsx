import { Button, Field, Screen, Toast } from "@/components/UI";
import { loginSchema, type LoginInput } from "@/schemas";
import { repositories } from "@/services/repositories";
import { colors, radius, spacing } from "@/theme/tokens";
import { getErrorMessage } from "@/utils/errors";
import { zodResolver } from "@hookform/resolvers/zod";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  const [secure, setSecure] = useState(true);
  const [error, setError] = useState<string>();
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginInput>({ resolver: zodResolver(loginSchema), defaultValues: { email: "bagas@example.com", password: "demo12345" } });
  const submit = async (value: LoginInput) => { try { setError(undefined); await repositories.auth.login(value); router.replace("/(auth)/splash"); } catch (reason) { setError(getErrorMessage(reason)); } };
  const social = async (provider: "Google" | "Apple") => { try { await repositories.auth.login({ email: `${provider.toLowerCase()}@weruh.demo`, password: "demo12345" }); router.replace("/(auth)/splash"); } catch (reason) { setError(getErrorMessage(reason)); } };
  return <Screen style={styles.wrap}>
    <View style={styles.brand}><View style={styles.logo}><Ionicons name="shield" size={42} color={colors.brandLogo} /></View><Text style={styles.brandName}>WERUH</Text><Text style={styles.subtitle}>Masuk ke akun Anda</Text></View>
    <Toast message={error} tone="error" />
    <View style={styles.form}>
      <Controller control={control} name="email" render={({ field }) => <Field label="Email" value={field.value} onChangeText={field.onChange} placeholder="email@contoh.com" icon="mail-outline" keyboardType="email-address" autoCapitalize="none" error={errors.email?.message} />} />
      <Controller control={control} name="password" render={({ field }) => <Field label="Kata sandi" value={field.value} onChangeText={field.onChange} placeholder="Masukkan kata sandi" secureTextEntry={secure} icon="lock-closed-outline" error={errors.password?.message} />} />
      <View style={styles.inlineLinks}><Pressable style={styles.linkTarget} onPress={() => setSecure((value) => !value)} accessibilityRole="button"><Text style={styles.link}>{secure ? "Tampilkan sandi" : "Sembunyikan sandi"}</Text></Pressable><Pressable style={styles.linkTarget} onPress={() => router.push("/(auth)/forgot-password")} accessibilityRole="button"><Text style={styles.link}>Lupa kata sandi?</Text></Pressable></View>
      <Button label="Masuk" loading={isSubmitting} onPress={handleSubmit(submit)} />
      <View style={styles.divider}><View style={styles.line} /><Text style={styles.or}>atau</Text><View style={styles.line} /></View>
      <View style={styles.social}><View style={styles.socialButton}><Button label="Google" variant="secondary" icon="logo-google" onPress={() => social("Google")} /></View><View style={styles.socialButton}><Button label="Apple" variant="secondary" icon="logo-apple" onPress={() => social("Apple")} /></View></View>
      <Text style={styles.bottom}>Belum punya akun? <Text onPress={() => router.push("/(auth)/register")} style={styles.link}>Daftar di sini</Text></Text>
    </View>
  </Screen>;
}

const styles = StyleSheet.create({
  wrap: { justifyContent: "center", gap: spacing.xxl, maxWidth: 480 }, brand: { alignItems: "center" }, logo: { width: 76, height: 76, borderRadius: radius.xl, backgroundColor: colors.brandLogoSoft, alignItems: "center", justifyContent: "center" }, brandName: { fontSize: 28, fontWeight: "700", color: colors.brandLogo, marginTop: spacing.md }, subtitle: { fontSize: 16, lineHeight: 24, color: colors.textSecondary, marginTop: spacing.xs }, form: { gap: spacing.lg },
  inlineLinks: { marginTop: -spacing.sm, flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", gap: spacing.sm }, linkTarget: { minHeight: 48, justifyContent: "center", paddingHorizontal: spacing.xs }, link: { color: colors.actionPrimary, fontWeight: "700" }, divider: { flexDirection: "row", alignItems: "center", gap: spacing.md }, line: { flex: 1, height: 1, backgroundColor: colors.border }, or: { fontSize: 12, color: colors.textTertiary }, social: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md }, socialButton: { flex: 1, minWidth: 140 }, bottom: { textAlign: "center", color: colors.textSecondary },
});

