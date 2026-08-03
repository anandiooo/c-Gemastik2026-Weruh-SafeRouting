import { Button, Field, Header, Screen, Toast } from "@/components/UI";
import { forgotPasswordSchema } from "@/schemas";
import { repositories } from "@/services/repositories";
import { colors, radius, spacing } from "@/theme/tokens";
import { getErrorMessage } from "@/utils/errors";
import { zodResolver } from "@hookform/resolvers/zod";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, Text, View } from "react-native";
import { z } from "zod";

type Input = z.infer<typeof forgotPasswordSchema>;
export default function ForgotPassword() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(0);
  const [message, setMessage] = useState<{ text: string; tone: "success" | "error" }>();
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<Input>({ resolver: zodResolver(forgotPasswordSchema), defaultValues: { email: "" } });
  useEffect(() => { if (countdown <= 0) return; const timer = setInterval(() => setCountdown((value) => Math.max(0, value - 1)), 1000); return () => clearInterval(timer); }, [countdown]);
  const submit = async ({ email }: Input) => { try { await repositories.auth.forgotPassword(email); setCountdown(30); setMessage({ text: "Jika email terdaftar, petunjuk pemulihan akan dikirim.", tone: "success" }); } catch (reason) { setMessage({ text: getErrorMessage(reason), tone: "error" }); } };
  return <Screen>
    <Header title="Lupa Kata Sandi" onBack={() => router.back()} />
    <View style={styles.icon}><Ionicons name="mail-unread-outline" size={64} color={colors.brand} /></View>
    <Text style={styles.body}>Masukkan email terdaftar. Permintaan ini disimulasikan secara asinkron dalam mode frontend.</Text>
    <Toast message={message?.text} tone={message?.tone} />
    <Controller control={control} name="email" render={({ field }) => <Field label="Email" value={field.value} onChangeText={field.onChange} placeholder="email@contoh.com" icon="mail-outline" keyboardType="email-address" autoCapitalize="none" error={errors.email?.message} />} />
    <Button label={countdown ? `Kirim ulang dalam ${countdown} dtk` : "Kirim Link Reset"} loading={isSubmitting} disabled={countdown > 0} onPress={handleSubmit(submit)} />
    <Button label="Kembali ke Masuk" variant="ghost" onPress={() => router.replace("/(auth)/login")} />
  </Screen>;
}
const styles = StyleSheet.create({ icon: { alignSelf: "center", width: 130, height: 130, borderRadius: radius.full, backgroundColor: colors.brandSoft, alignItems: "center", justifyContent: "center", marginTop: spacing.xl }, body: { fontSize: 16, lineHeight: 23, textAlign: "center", color: colors.textSecondary } });

