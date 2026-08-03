import { Button, Screen } from "@/components/UI";
import { useAppStore } from "@/store/useAppStore";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, useWindowDimensions, View, type NativeScrollEvent, type NativeSyntheticEvent } from "react-native";

const slides = [
  { id: "map", icon: "map-outline" as const, title: "Ketahui kondisi perjalananmu", body: "Lihat laporan kejadian, tingkat validasi, dan estimasi risiko area sebelum berangkat." },
  { id: "route", icon: "navigate-circle-outline" as const, title: "Bandingkan pilihan rute", body: "Bandingkan waktu tempuh dan estimasi risiko sebelum memilih perjalanan." },
  { id: "report", icon: "people-circle-outline" as const, title: "Laporkan kejadian sekitar", body: "Bantu warga lain melalui laporan terstruktur yang akan diperiksa terlebih dahulu." },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const complete = useAppStore((state) => state.completeOnboarding);
  const { width } = useWindowDimensions();
  const itemWidth = Math.max(240, Math.min(width, 720) - spacing.lg * 2);
  const illustrationSize = Math.min(250, itemWidth - spacing.lg * 2);
  const ref = useRef<FlatList<(typeof slides)[number]>>(null);
  const [index, setIndex] = useState(0);
  const finish = () => { complete(); router.replace("/(auth)/login"); };
  const go = (next: number) => { const value = Math.max(0, Math.min(slides.length - 1, next)); ref.current?.scrollToIndex({ index: value, animated: true }); setIndex(value); };
  const onScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => setIndex(Math.round(event.nativeEvent.contentOffset.x / itemWidth));
  return <Screen scroll={false} style={styles.wrap}>
    <FlatList ref={ref} data={slides} keyExtractor={(item) => item.id} horizontal pagingEnabled showsHorizontalScrollIndicator={false} onMomentumScrollEnd={onScrollEnd}
      renderItem={({ item }) => <View style={[styles.slide, { width: itemWidth }]}><View style={[styles.illustration, { width: illustrationSize, height: illustrationSize }]}><Ionicons name={item.icon} size={Math.min(104, illustrationSize * 0.42)} color={colors.brand} /></View><Text style={styles.title}>{item.title}</Text><Text style={styles.body}>{item.body}</Text></View>} />
    <Text style={styles.progressText}>Langkah {index + 1} dari {slides.length}</Text><View style={styles.dots}>{slides.map((slide, position) => <View key={slide.id} style={[styles.dot, position === index && styles.activeDot]} />)}</View>
    <View style={styles.footer}>
      {index > 0 ? <Button label="Kembali" variant="ghost" onPress={() => go(index - 1)} /> : <Pressable style={styles.skipTarget} onPress={finish} accessibilityRole="button"><Text style={styles.skip}>Lewati</Text></Pressable>}
      <View style={styles.next}><Button label={index === slides.length - 1 ? "Mulai" : "Lanjut"} onPress={() => index === slides.length - 1 ? finish() : go(index + 1)} /></View>
    </View>
  </Screen>;
}

const styles = StyleSheet.create({
  wrap: { justifyContent: "space-between", paddingTop: spacing.xxl, paddingBottom: spacing.lg },
  slide: { alignItems: "center", justifyContent: "center", paddingHorizontal: spacing.lg },
  illustration: { borderRadius: radius.full, backgroundColor: colors.brandSoft, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 28, lineHeight: 35, fontWeight: "700", textAlign: "center", color: colors.text, marginTop: spacing.xxl },
  body: { marginTop: spacing.md, fontSize: 16, lineHeight: 24, color: colors.textSecondary, textAlign: "center" }, progressText: { fontSize: 14, lineHeight: 20, color: colors.textSecondary, textAlign: "center" },
  dots: { flexDirection: "row", alignSelf: "center", gap: spacing.sm }, dot: { width: 8, height: 8, borderRadius: 8, backgroundColor: colors.borderStrong }, activeDot: { width: 24, backgroundColor: colors.brand },
  footer: { minHeight: 52, flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: spacing.sm }, skipTarget: { minHeight: 48, justifyContent: "center" }, skip: { fontWeight: "700", color: colors.textSecondary, paddingHorizontal: spacing.md }, next: { flexGrow: 1, maxWidth: 180, minWidth: 140 },
});

