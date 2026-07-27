import { Card, Header, Screen, SectionTitle } from "@/components/UI";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
const sections = [
  {
    title: "Privasi",
    items: [
      ["Kebijakan Privasi", "document-text-outline"],
      ["Syarat & Ketentuan", "reader-outline"],
      ["Kelola Data Saya", "folder-open-outline"],
    ],
  },
  {
    title: "Keamanan",
    items: [
      ["Ubah Kata Sandi", "key-outline"],
      ["Autentikasi Dua Faktor", "shield-checkmark-outline"],
      ["Keluar dari Semua Perangkat", "log-out-outline"],
    ],
  },
];
export default function Privacy() {
  const router = useRouter();
  return (
    <Screen>
      <Header title="Privasi & Keamanan" onBack={() => router.back()} />
      {sections.map((section) => (
        <View key={section.title} style={{ gap: spacing.md }}>
          <SectionTitle title={section.title} />
          <Card style={{ padding: 0, gap: 0 }}>
            {section.items.map((item, i) => (
              <Pressable
                key={item[0]}
                style={[
                  styles.row,
                  i < section.items.length - 1 && styles.border,
                ]}
              >
                <View style={styles.icon}>
                  <Ionicons
                    name={item[1] as any}
                    size={20}
                    color={colors.brand}
                  />
                </View>
                <Text style={styles.label}>{item[0]}</Text>
                {item[0] === "Autentikasi Dua Faktor" ? (
                  <Text style={styles.active}>Aktif</Text>
                ) : null}
                <Ionicons
                  name="chevron-forward"
                  size={19}
                  color={colors.textTertiary}
                />
              </Pressable>
            ))}
          </Card>
        </View>
      ))}
      <View style={styles.secure}>
        <Ionicons name="shield-checkmark" size={34} color={colors.green} />
        <View>
          <Text style={styles.secureTitle}>Akun Anda aman</Text>
          <Text style={styles.secureBody}>
            Login terakhir: iPhone · Semarang
          </Text>
        </View>
      </View>
    </Screen>
  );
}
const styles = StyleSheet.create({
  row: {
    minHeight: 60,
    paddingHorizontal: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  border: { borderBottomWidth: 1, borderBottomColor: colors.border },
  icon: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.brandSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  label: { flex: 1, fontSize: 14, fontWeight: "700", color: colors.text },
  active: { fontSize: 11, fontWeight: "800", color: colors.green },
  secure: {
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.greenSoft,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  secureTitle: { fontSize: 14, fontWeight: "800", color: colors.green },
  secureBody: { fontSize: 11, color: colors.textSecondary, marginTop: 3 },
});
