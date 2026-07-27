import { colors, radius } from "@/theme/tokens";
import type { RiskLevel } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

const riskColor: Record<RiskLevel, string> = {
  low: colors.green,
  medium: colors.amber,
  high: colors.red,
};

export function MapCanvas({
  route = false,
  compact = false,
  warning = false,
}: {
  route?: boolean;
  compact?: boolean;
  warning?: boolean;
}) {
  return (
    <View style={[styles.map, compact && { height: 220 }]}>
      {Array.from({ length: 7 }).map((_, i) => (
        <View
          key={`h-${i}`}
          style={[
            styles.roadH,
            {
              top: 28 + i * 50,
              transform: [{ rotate: `${i % 2 ? 4 : -3}deg` }],
            },
          ]}
        />
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <View
          key={`v-${i}`}
          style={[
            styles.roadV,
            {
              left: 32 + i * 62,
              transform: [{ rotate: `${i % 2 ? 7 : -6}deg` }],
            },
          ]}
        />
      ))}
      <Heat x={18} y={24} size={120} color={colors.green} />
      <Heat x={170} y={65} size={130} color={colors.amber} />
      <Heat x={105} y={145} size={145} color={colors.red} />
      {route ? (
        <>
          <RouteLine x={175} y={260} w={110} angle={-61} />
          <RouteLine x={121} y={194} w={92} angle={-46} />
          <RouteLine x={108} y={125} w={79} angle={-86} />
          <RouteLine x={139} y={83} w={88} angle={-18} />
        </>
      ) : null}
      <Marker x={84} y={92} risk="low" icon="shield-checkmark" />
      <Marker x={212} y={112} risk="medium" icon="alert" />
      <Marker x={142} y={178} risk="high" icon="warning" />
      <View
        style={[
          styles.user,
          { left: route ? 95 : 150, top: route ? 275 : 250 },
        ]}
      >
        <Ionicons name="navigate" color={colors.white} size={18} />
      </View>
      {warning ? (
        <View style={styles.warning}>
          <Ionicons name="warning" color={colors.white} size={24} />
          <Text style={styles.warningText}>Area berisiko di depan</Text>
        </View>
      ) : null}
    </View>
  );
}

function Heat({
  x,
  y,
  size,
  color,
}: {
  x: number;
  y: number;
  size: number;
  color: string;
}) {
  return (
    <View
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: `${color}18`,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        style={{
          width: size * 0.58,
          height: size * 0.58,
          borderRadius: size,
          backgroundColor: `${color}27`,
        }}
      />
    </View>
  );
}
function Marker({
  x,
  y,
  risk,
  icon,
}: {
  x: number;
  y: number;
  risk: RiskLevel;
  icon: "shield-checkmark" | "alert" | "warning";
}) {
  return (
    <View
      style={[
        styles.marker,
        { left: x, top: y, backgroundColor: riskColor[risk] },
      ]}
    >
      <Ionicons name={icon} size={16} color={colors.white} />
    </View>
  );
}
function RouteLine({
  x,
  y,
  w,
  angle,
}: {
  x: number;
  y: number;
  w: number;
  angle: number;
}) {
  return (
    <View
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: 7,
        borderRadius: 7,
        backgroundColor: colors.blue,
        transform: [{ rotate: `${angle}deg` }],
      }}
    />
  );
}

const styles = StyleSheet.create({
  map: {
    height: 390,
    overflow: "hidden",
    backgroundColor: colors.map,
    borderRadius: radius.xl,
    position: "relative",
    borderWidth: 1,
    borderColor: colors.border,
  },
  roadH: {
    position: "absolute",
    left: -30,
    right: -30,
    height: 7,
    backgroundColor: colors.white,
    borderColor: colors.road,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  roadV: {
    position: "absolute",
    top: -40,
    bottom: -40,
    width: 8,
    backgroundColor: colors.white,
    borderColor: colors.road,
    borderLeftWidth: 1,
    borderRightWidth: 1,
  },
  marker: {
    position: "absolute",
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: colors.white,
  },
  user: {
    position: "absolute",
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.blue,
    borderWidth: 4,
    borderColor: colors.white,
  },
  warning: {
    position: "absolute",
    left: 20,
    right: 20,
    bottom: 18,
    padding: 14,
    borderRadius: radius.md,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: colors.red,
  },
  warningText: { color: colors.white, fontWeight: "800" },
});
