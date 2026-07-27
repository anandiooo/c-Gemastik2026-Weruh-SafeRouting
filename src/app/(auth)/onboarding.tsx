import { Button, Screen } from "@/components/UI";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const slides = [
  {
    icon: "map-outline" as const,
    title: "Ketahui kondisi perjalananmu",
    body: "Lihat laporan kejadian dan tingkat risiko area sebelum berangkat.",
  },
  {
    icon: "navigate-circle-outline" as const,
    title: "Bandingkan pilihan rute",
    body: "Pilih rute berdasarkan waktu tempuh dan estimasi risiko.",
  },
  {
    icon: "people-circle-outline" as const,
    title: "Laporkan kejadian sekitar",
    body: "Bantu warga lain memperoleh informasi yang cepat dan relevan.",
  },
];
export default function OnboardingScreen() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const next = () =>
    index === slides.length - 1
      ? router.replace("/(auth)/login")
      : setIndex(index + 1);
  return (
    <Screen scroll={false} style={styles.wrap}>
      <View style={styles.illustration}>
        <Ionicons name={slide.icon} size={104} color={colors.brand} />
      </View>
      <View>
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.body}>{slide.body}</Text>
      </View>
      <View style={styles.dots}>
        {slides.map((_, i) => (
          <View key={i} style={[styles.dot, i === index && styles.activeDot]} />
        ))}
      </View>
      <View style={styles.footer}>
        <Pressable onPress={() => router.replace("/(auth)/login")}>
          <Text style={styles.skip}>Lewati</Text>
        </Pressable>
        <View style={{ width: 150 }}>
          <Button label={index === 2 ? "Mulai" : "Lanjut"} onPress={next} />
        </View>
      </View>
    </Screen>
  );
}
const styles = StyleSheet.create({
  wrap: { justifyContent: "space-between", paddingTop: 60, paddingBottom: 30 },
  illustration: {
    alignSelf: "center",
    width: 250,
    height: 250,
    borderRadius: radius.full,
    backgroundColor: colors.brandSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    lineHeight: 35,
    fontWeight: "900",
    textAlign: "center",
    color: colors.text,
  },
  body: {
    marginTop: spacing.md,
    fontSize: 15,
    lineHeight: 23,
    color: colors.textSecondary,
    textAlign: "center",
  },
  dots: { flexDirection: "row", alignSelf: "center", gap: 8 },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 8,
    backgroundColor: colors.borderStrong,
  },
  activeDot: { width: 24, backgroundColor: colors.brand },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  skip: { fontWeight: "700", color: colors.textSecondary },
});
