import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { AccessibilityInfo } from "react-native";
import { useAppStore } from "@/store/useAppStore";

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();
  const hydrated = useAppStore((state) => state.hasHydrated);
  const session = useAppStore((state) => state.session);
  const [queryClient] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } } }));
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
    const subscription = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduceMotion);
    return () => subscription.remove();
  }, []);
  useEffect(() => {
    const inAuthFlow = segments[0] === "(auth)";
    if (hydrated && !session && !inAuthFlow && segments.length > 0) router.replace("/(auth)/login");
  }, [hydrated, router, segments, session]);
  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{ headerShown: false, animation: reduceMotion ? "none" : "slide_from_right" }}
      />
    </QueryClientProvider>
  );
}
