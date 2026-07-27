import { Button, Card, Header, Screen, StatusBadge } from "@/components/UI";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

const menus = [
  {
    label: "Laporan Saya",
    icon: "document-text-outline" as const,
    href: "/reports",
  },
  {
    label: "Pengaturan Notifikasi",
    icon: "notifications-outline" as const,
    href: "/settings/notifications",
  },
  {
    label: "Privasi & Keamanan",
    icon: "shield-checkmark-outline" as const,
    href: "/settings/privacy",
  },
  {
    label: "Bantuan & FAQ",
    icon: "help-circle-outline" as const,
    href: "/settings/privacy",
  },
  {
    label: "Tentang Aplikasi",
    icon: "information-circle-outline" as const,
    href: "/settings/privacy",
  },
];
export default function ProfileScreen() {
  const router = useRouter();
  return (
    <Screen>
      <Header title="Profil Saya" />
      <Card>
        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={46} color={colors.textTertiary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>Bagas Pratama</Text>
            <Text style={styles.email}>bagas@example.com</Text>
            <View style={{ marginTop: 7 }}>
              <StatusBadge status="verified" />
            </View>
          </View>
        </View>
        <View style={styles.stats}>
          <Stat value="12" label="Laporan" />
          <Stat value="8" label="Terverifikasi" />
          <Stat value="2" label="Diproses" />
        </View>
      </Card>
      <Card style={{ padding: 0, gap: 0 }}>
        {menus.map((item, i) => (
          <Pressable
            key={item.label}
            onPress={() => router.push(item.href as never)}
            style={[styles.menu, i < menus.length - 1 && styles.border]}
          >
            <View style={styles.menuIcon}>
              <Ionicons name={item.icon} size={20} color={colors.brand} />
            </View>
            <Text style={styles.menuText}>{item.label}</Text>
            <Ionicons
              name="chevron-forward"
              size={19}
              color={colors.textTertiary}
            />
          </Pressable>
        ))}
      </Card>
      <Button
        label="Keluar"
        variant="secondary"
        icon="log-out-outline"
        onPress={() => router.replace("/(auth)/login")}
      />
    </Screen>
  );
}
function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  profile: { flexDirection: "row", alignItems: "center", gap: spacing.lg },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  name: { fontSize: 20, fontWeight: "900", color: colors.text },
  email: { fontSize: 13, color: colors.textSecondary, marginTop: 3 },
  stats: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  stat: { flex: 1, alignItems: "center" },
  statValue: { fontSize: 19, fontWeight: "900", color: colors.text },
  statLabel: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  menu: {
    minHeight: 58,
    paddingHorizontal: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  border: { borderBottomWidth: 1, borderBottomColor: colors.border },
  menuIcon: {
    width: 34,
    height: 34,
    borderRadius: radius.md,
    backgroundColor: colors.brandSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  menuText: { flex: 1, fontSize: 14, fontWeight: "700", color: colors.text },
});
