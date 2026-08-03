import { MapSurface } from "@/components/map/MapSurface";
import { Button, Card, Header, Screen, Toast } from "@/components/UI";
import { SEMARANG_CENTER } from "@/config/env";
import { demoLocationProvider, expoLocationProvider } from "@/services/providers/location";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing } from "@/theme/tokens";
import type { Coordinate } from "@/types";
import { getErrorMessage } from "@/utils/errors";
import { haversineDistance } from "@/utils/geo";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function ReportLocation() {
  const router = useRouter(); const draft = useAppStore((state) => state.reportDraft); const update = useAppStore((state) => state.updateReportDraft); const mode = useAppStore((state) => state.locationMode); const device = useAppStore((state) => state.currentCoordinate ?? state.manualCoordinate);
  const [coordinate, setCoordinate] = useState<Coordinate | undefined>(draft.coordinate ?? device); const [address, setAddress] = useState(draft.address); const [message, setMessage] = useState<string>(); const [loading, setLoading] = useState(false);
  const select = async (value: Coordinate) => { setCoordinate(value); setLoading(true); try { setAddress(await (mode === "demo" ? demoLocationProvider : expoLocationProvider).reverseGeocode(value)); } catch { setAddress(`${value.latitude.toFixed(5)}, ${value.longitude.toFixed(5)}`); } finally { setLoading(false); } };
  const locate = async () => { try { setLoading(true); const value = mode === "demo" ? await demoLocationProvider.getCurrentPosition() : await expoLocationProvider.getCurrentPosition(); await select(value); } catch (reason) { setMessage(getErrorMessage(reason)); setLoading(false); } };
  const supported = coordinate ? haversineDistance(coordinate, SEMARANG_CENTER) < 35_000 : true;
  return <Screen scroll={false}><Header title="Pilih Lokasi Laporan" subtitle="Langkah 2 dari 3 · Lokasi & bukti" onBack={() => router.back()} /><Toast message={message} tone="error" /><View style={styles.map}><MapSurface selectedCoordinate={coordinate} onSelectCoordinate={select} onSelectedCoordinateChange={select} userCoordinate={device} /><View style={styles.locate}><Button label="Lokasi Saya" variant="secondary" icon="locate" loading={loading} onPress={locate} /></View></View><Card><Text style={styles.label}>Lokasi terpilih</Text><Text style={styles.value}>{coordinate ? address || "Mencari alamat…" : "Belum ada titik dipilih"}</Text><Text style={[styles.note, !supported && styles.warning]}>{supported ? "Pastikan titik sesuai lokasi kejadian. Ketukan peta belum mengirim laporan." : "Lokasi berada di luar area pilot Semarang. Laporan tetap dapat disimpan, tetapi cakupan analisis terbatas."}</Text></Card><Button label="Gunakan Lokasi Ini" disabled={!coordinate || !address} accessibilityHint={!coordinate ? "Pilih titik pada peta terlebih dahulu" : undefined} onPress={() => { if (!coordinate) return; update({ coordinate, address }); router.back(); }} />{!coordinate ? <Text style={styles.note}>Ketuk peta atau gunakan tombol Lokasi Saya untuk melanjutkan.</Text> : null}</Screen>;
}
const styles = StyleSheet.create({ map: { flex: 1, position: "relative" }, locate: { position: "absolute", right: spacing.md, top: spacing.md }, label: { fontSize: 14, lineHeight: 20, color: colors.textSecondary }, value: { fontSize: 16, lineHeight: 24, fontWeight: "700", color: colors.text }, note: { fontSize: 14, lineHeight: 20, color: colors.textSecondary, textAlign: "center" }, warning: { color: colors.amber, textAlign: "left", fontWeight: "700" } });
