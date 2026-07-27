import { Button, Card, Screen } from "@/components/UI";
import { colors, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function UploadError() {
  const router = useRouter();
  return (
    <Screen scroll={false} style={styles.wrap}>
      <View style={styles.icon}>
        <Ionicons name="cloud-offline" size={82} color={colors.red} />
      </View>
      <Text style={styles.title}>Gagal mengunggah laporan</Text>
      <Text style={styles.body}>
        Periksa koneksi internet Anda lalu coba kembali.
      </Text>
      <Card style={{ width: "100%" }}>
        <Text style={styles.cause}>Kemungkinan penyebab</Text>
        <Text style={styles.list}>
          • Koneksi internet tidak stabil{`\n`}• Server sedang sibuk{`\n`}•
          Ukuran foto terlalu besar
        </Text>
      </Card>
      <View style={styles.actions}>
        <Button
          label="Coba Lagi"
          onPress={() => router.replace("/report/preview")}
        />
        <Button
          label="Simpan sebagai Draft"
          variant="secondary"
          onPress={() => router.replace("/(tabs)")}
        />
        <Button
          label="Kembali ke Beranda"
          variant="ghost"
          onPress={() => router.replace("/(tabs)")}
        />
      </View>
    </Screen>
  );
}
const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
  },
  icon: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: colors.redSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "900",
    color: colors.red,
    textAlign: "center",
  },
  body: { fontSize: 14, color: colors.textSecondary, textAlign: "center" },
  cause: { fontSize: 14, fontWeight: "800", color: colors.text },
  list: { fontSize: 13, lineHeight: 24, color: colors.textSecondary },
  actions: { alignSelf: "stretch", gap: spacing.sm },
});
