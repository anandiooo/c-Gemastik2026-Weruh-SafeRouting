import { Screen } from "@/components/UI";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function SplashScreen() {
  const router = useRouter();
  useEffect(() => {
    const t = setTimeout(() => router.replace("/(auth)/onboarding"), 1100);
    return () => clearTimeout(t);
  }, [router]);
  return (
    <Screen scroll={false} style={styles.wrap}>
      <View style={styles.logo}>
        <Ionicons name="shield" size={88} color={colors.brand} />
        <Text style={styles.hash}>#</Text>
      </View>
      <Text style={styles.name}>WERUH</Text>
      <Text style={styles.tagline}>
        Navigasi berdasarkan risiko perjalanan.
      </Text>
      <View style={styles.dots}>
        <View style={styles.dotActive} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>
    </Screen>
  );
}
const styles = StyleSheet.create({
  wrap: { alignItems: "center", justifyContent: "center" },
  logo: {
    width: 150,
    height: 150,
    borderRadius: radius.xl,
    backgroundColor: colors.brandSoft,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  hash: {
    position: "absolute",
    color: colors.white,
    fontSize: 46,
    fontWeight: "900",
    top: 50,
  },
  name: {
    fontSize: 32,
    fontWeight: "900",
    color: colors.text,
    marginTop: spacing.xl,
  },
  tagline: { fontSize: 14, color: colors.textSecondary, marginTop: spacing.sm },
  dots: { flexDirection: "row", gap: 7, marginTop: 80 },
  dotActive: {
    width: 22,
    height: 7,
    borderRadius: 7,
    backgroundColor: colors.brand,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 7,
    backgroundColor: colors.borderStrong,
  },
});
