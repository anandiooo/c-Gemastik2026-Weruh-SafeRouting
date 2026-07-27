import { Field, Header, Screen, SectionTitle } from "@/components/UI";
import { colors, radius, spacing } from "@/theme/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

const places = [
  "Simpang Lima Semarang",
  "Stasiun Tawang",
  "Universitas Diponegoro",
  "Pasar Johar",
  "Kota Lama Semarang",
];
export default function SearchDestination() {
  const router = useRouter();
  return (
    <Screen>
      <Header title="Cari Tujuan" onBack={() => router.back()} />
      <View style={styles.routeFields}>
        <Pressable
          onPress={() => router.push("/routing/starting-point")}
          style={styles.locationField}
        >
          <View style={[styles.dot, { backgroundColor: colors.green }]} />
          <View>
            <Text style={styles.small}>Lokasi awal</Text>
            <Text style={styles.value}>Lokasi saya</Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={18}
            color={colors.textTertiary}
          />
        </Pressable>
        <View style={styles.connector} />
        <Field placeholder="Cari tujuan perjalanan" icon="search" />
      </View>
      <SectionTitle title="Pencarian terbaru" action="Hapus" />
      {places.slice(0, 3).map((place, i) => (
        <Pressable
          key={place}
          onPress={() => router.push("/routing/comparison")}
          style={styles.place}
        >
          <View style={styles.placeIcon}>
            <Ionicons
              name={
                i === 0
                  ? "business-outline"
                  : i === 1
                    ? "train-outline"
                    : "school-outline"
              }
              size={21}
              color={colors.brand}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.placeTitle}>{place}</Text>
            <Text style={styles.placeAddress}>Semarang, Jawa Tengah</Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={18}
            color={colors.textTertiary}
          />
        </Pressable>
      ))}
      <SectionTitle title="Tempat tersimpan" />
      {["Rumah", "Kampus"].map((place, i) => (
        <Pressable
          key={place}
          onPress={() => router.push("/routing/comparison")}
          style={styles.place}
        >
          <View style={styles.placeIcon}>
            <Ionicons
              name={i === 0 ? "home-outline" : "school-outline"}
              size={21}
              color={colors.blue}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.placeTitle}>{place}</Text>
            <Text style={styles.placeAddress}>Alamat tersimpan</Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={18}
            color={colors.textTertiary}
          />
        </Pressable>
      ))}
    </Screen>
  );
}
const styles = StyleSheet.create({
  routeFields: { gap: spacing.md },
  locationField: {
    height: 54,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  dot: { width: 10, height: 10, borderRadius: 5 },
  small: { fontSize: 10, color: colors.textTertiary },
  value: { fontSize: 14, fontWeight: "700", color: colors.text, marginTop: 2 },
  connector: {
    position: "absolute",
    left: 17,
    top: 50,
    height: 35,
    borderLeftWidth: 2,
    borderStyle: "dashed",
    borderColor: colors.borderStrong,
  },
  place: {
    minHeight: 64,
    borderRadius: radius.md,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  placeIcon: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    backgroundColor: colors.brandSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  placeTitle: { fontSize: 14, fontWeight: "700", color: colors.text },
  placeAddress: { fontSize: 11, color: colors.textSecondary, marginTop: 3 },
});
