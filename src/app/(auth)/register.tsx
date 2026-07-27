import { Button, Field, Header, Screen } from "@/components/UI";
import { colors, spacing } from "@/theme/tokens";
import { useRouter } from "expo-router";
import { StyleSheet, Text } from "react-native";
export default function RegisterScreen() {
  const router = useRouter();
  return (
    <Screen>
      <Header title="Buat Akun Baru" onBack={() => router.back()} />
      <Field
        label="Nama lengkap"
        placeholder="Nama Anda"
        icon="person-outline"
      />
      <Field label="Email" placeholder="email@contoh.com" icon="mail-outline" />
      <Field
        label="Kata sandi"
        placeholder="Minimal 8 karakter"
        secureTextEntry
        icon="lock-closed-outline"
      />
      <Field
        label="Konfirmasi kata sandi"
        placeholder="Ulangi kata sandi"
        secureTextEntry
        icon="shield-checkmark-outline"
      />
      <Text style={styles.terms}>
        Dengan mendaftar, Anda menyetujui{" "}
        <Text style={styles.link}>
          Syarat, Ketentuan, dan Kebijakan Privasi
        </Text>
        .
      </Text>
      <Button
        label="Daftar"
        onPress={() => router.replace("/(auth)/location-permission")}
      />
      <Text style={styles.login}>
        Sudah punya akun?{" "}
        <Text
          style={styles.link}
          onPress={() => router.replace("/(auth)/login")}
        >
          Masuk
        </Text>
      </Text>
    </Screen>
  );
}
const styles = StyleSheet.create({
  terms: { fontSize: 12, lineHeight: 18, color: colors.textSecondary },
  link: { color: colors.brand, fontWeight: "800" },
  login: {
    textAlign: "center",
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
});
