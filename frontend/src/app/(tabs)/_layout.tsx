import { colors } from "@/theme/tokens";
import { useAlerts } from "@/hooks/queries";
import { Ionicons } from "@expo/vector-icons";
import { Redirect, Tabs, useSegments } from "expo-router";
import { useAppStore } from "@/store/useAppStore";

export default function TabsLayout() {
  const hydrated = useAppStore((state) => state.hasHydrated);
  const session = useAppStore((state) => state.session);
  const segments = useSegments();
  const alerts = useAlerts();
  const unread = Math.min(9, alerts.data?.filter((alert) => !alert.read).length ?? 0);
  const inReportWizard = segments.includes("report");
  if (hydrated && !session) return <Redirect href="/(auth)/login" />;
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.actionPrimary,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: inReportWizard ? { display: "none" } : {
          height: 72,
          paddingTop: 7,
          paddingBottom: 10,
          borderTopColor: colors.border,
          backgroundColor: colors.white,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: "700" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Peta",
          tabBarAccessibilityLabel: "Peta risiko",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? "map" : "map-outline"} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="report"
        options={{
          title: "Lapor",
          tabBarAccessibilityLabel: "Buat laporan kejadian",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? "add-circle" : "add-circle-outline"} size={size + 7} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="alerts"
        options={{
          title: "Peringatan",
          tabBarBadge: unread || undefined,
          tabBarBadgeStyle: { backgroundColor: colors.danger, color: colors.white, fontSize: 12 },
          tabBarAccessibilityLabel: unread ? `Peringatan, ${unread} belum dibaca` : "Peringatan",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? "notifications" : "notifications-outline"} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profil",
          tabBarAccessibilityLabel: "Profil dan pengaturan",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? "person" : "person-outline"} size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

