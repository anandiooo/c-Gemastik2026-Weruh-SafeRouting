import { ErrorState, LoadingState, Screen } from "@/components/UI";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function SplashScreen() {
  const router = useRouter();
  const hydrated = useAppStore((state) => state.hasHydrated);
  const onboarding = useAppStore((state) => state.onboardingCompleted);
  const session = useAppStore((state) => state.session);
  const locationPermission = useAppStore((state) => state.locationPermission);
  const notificationPermission = useAppStore((state) => state.notificationSettings.devicePermission);
  const [initializationError, setInitializationError] = useState<string>();

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (!onboarding) router.replace("/(auth)/onboarding");
      else if (!session) router.replace("/(auth)/login");
      else if (locationPermission === "unknown") router.replace("/(auth)/location-permission");
      else if (notificationPermission === "unknown") router.replace("/(auth)/notification-permission");
      else router.replace("/(tabs)");
    } catch {
      setInitializationError("Status awal aplikasi tidak dapat dipulihkan.");
    }
  }, [hydrated, onboarding, session, locationPermission, notificationPermission, router]);

  if (initializationError) return <Screen scroll={false}><ErrorState body={initializationError} onRetry={() => { setInitializationError(undefined); useAppStore.persist.rehydrate(); }} /></Screen>;
  return <Screen scroll={false} style={styles.wrap}>
    <View style={styles.logo}><Ionicons name="shield" size={88} color={colors.brandLogo} /><Text style={styles.hash}>#</Text></View>
    <Text style={styles.name}>WERUH</Text>
    <Text style={styles.tagline}>Navigasi berdasarkan estimasi risiko perjalanan.</Text>
    <View style={styles.loading}><LoadingState label={hydrated ? "Menyiapkan aplikasi…" : "Memulihkan data lokal…"} /></View>
  </Screen>;
}

const styles = StyleSheet.create({
  wrap: { alignItems: "center", justifyContent: "center" },
  logo: { width: 150, height: 150, borderRadius: radius.xl, backgroundColor: colors.brandLogoSoft, alignItems: "center", justifyContent: "center", position: "relative" },
  hash: { position: "absolute", color: colors.white, fontSize: 46, fontWeight: "700", top: 50 },
  name: { fontSize: 32, fontWeight: "700", color: colors.text, marginTop: spacing.xl },
  tagline: { fontSize: 14, color: colors.textSecondary, marginTop: spacing.sm, textAlign: "center" },
  loading: { height: 100, marginTop: spacing.xxl },
});

