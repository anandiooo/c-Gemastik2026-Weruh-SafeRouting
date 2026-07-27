import { Button, Field, Screen } from "@/components/UI";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  return (
    <Screen style={styles.wrap}>
      <View style={styles.brand}>
        <View style={styles.logo}>
          <Ionicons name="shield" size={42} color={colors.brand} />
        </View>
        <Text style={styles.brandName}>WERUH</Text>
        <Text style={styles.subtitle}>Masuk ke akun Anda</Text>
      </View>
      <View style={styles.form}>
        <Field
          label="Email"
          placeholder="email@contoh.com"
          icon="mail-outline"
        />
        <Field
          label="Kata sandi"
          placeholder="Masukkan kata sandi"
          secureTextEntry
          icon="lock-closed-outline"
        />
        <Text
          onPress={() => router.push("/(auth)/forgot-password")}
          style={styles.forgot}
        >
          Lupa kata sandi?
        </Text>
        <Button
          label="Masuk"
          onPress={() => router.replace("/(auth)/location-permission")}
        />
        <View style={styles.divider}>
          <View style={styles.line} />
          <Text style={styles.or}>atau</Text>
          <View style={styles.line} />
        </View>
        <View style={styles.social}>
          <Button label="Google" variant="secondary" icon="logo-google" />
          <Button label="Apple" variant="secondary" icon="logo-apple" />
        </View>
        <Text style={styles.bottom}>
          Belum punya akun?{" "}
          <Text
            onPress={() => router.push("/(auth)/register")}
            style={styles.link}
          >
            Daftar di sini
          </Text>
        </Text>
      </View>
    </Screen>
  );
}
const styles = StyleSheet.create({
  wrap: { justifyContent: "center", gap: spacing.xxl },
  brand: { alignItems: "center" },
  logo: {
    width: 76,
    height: 76,
    borderRadius: radius.xl,
    backgroundColor: colors.brandSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  brandName: {
    fontSize: 28,
    fontWeight: "900",
    color: colors.brand,
    marginTop: spacing.md,
  },
  subtitle: { color: colors.textSecondary, marginTop: 4 },
  form: { gap: spacing.lg },
  forgot: {
    color: colors.brand,
    fontWeight: "700",
    textAlign: "right",
    marginTop: -4,
  },
  divider: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
  or: { fontSize: 12, color: colors.textTertiary },
  social: { flexDirection: "row", gap: spacing.md },
  bottom: { textAlign: "center", color: colors.textSecondary },
  link: { color: colors.brand, fontWeight: "800" },
});
