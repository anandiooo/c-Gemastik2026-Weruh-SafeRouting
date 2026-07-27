import { Button, Field, Header, Screen } from "@/components/UI";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function ForgotPassword() {
  const router = useRouter();
  return (
    <Screen>
      <Header title="Lupa Kata Sandi" onBack={() => router.back()} />
      <View style={styles.icon}>
        <Ionicons name="mail-unread-outline" size={64} color={colors.brand} />
      </View>
      <Text style={styles.body}>
        Masukkan email terdaftar. Kami akan mengirimkan tautan pengaturan ulang
        kata sandi.
      </Text>
      <Field label="Email" placeholder="email@contoh.com" icon="mail-outline" />
      <Button
        label="Kirim Link Reset"
        onPress={() => router.replace("/(auth)/login")}
      />
    </Screen>
  );
}
const styles = StyleSheet.create({
  icon: {
    alignSelf: "center",
    width: 130,
    height: 130,
    borderRadius: radius.full,
    backgroundColor: colors.brandSoft,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.xl,
  },
  body: {
    fontSize: 15,
    lineHeight: 23,
    textAlign: "center",
    color: colors.textSecondary,
  },
});
