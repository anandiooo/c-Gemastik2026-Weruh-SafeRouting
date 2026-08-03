import { StyleSheet, Text, View } from "react-native";
import { colors, radius, sizes, spacing } from "@/theme/tokens";
import type { MapSurfaceProps } from "./MapSurface.types";

// Metro selects MapSurface.native.tsx or MapSurface.web.tsx. This is the
// typed fallback for unsupported platforms and TypeScript module resolution.
export function MapSurface({ compact }: MapSurfaceProps) {
  return <View style={[styles.container, compact && styles.compact]}><Text style={styles.text}>Peta interaktif tidak didukung pada platform ini.</Text></View>;
}
const styles = StyleSheet.create({ container: { height: sizes.mapDefault, borderRadius: radius.xl, backgroundColor: colors.surfaceMuted, alignItems: "center", justifyContent: "center", padding: spacing.xl }, compact: { height: sizes.mapCompact }, text: { color: colors.textSecondary, textAlign: "center" } });
