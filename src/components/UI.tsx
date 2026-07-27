import { colors, radius, shadow, spacing } from "@/theme/tokens";
import type { RiskLevel, VerificationStatus } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import type { ComponentProps, ReactNode } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

export function Screen({
  children,
  scroll = true,
  style,
}: {
  children: ReactNode;
  scroll?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const content = <View style={[styles.screenContent, style]}>{children}</View>;
  return (
    <SafeAreaView style={styles.safe}>
      {scroll ? (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scroll}
        >
          {content}
        </ScrollView>
      ) : (
        content
      )}
    </SafeAreaView>
  );
}

export function Header({
  title,
  subtitle,
  onBack,
  right,
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  right?: ReactNode;
}) {
  return (
    <View style={styles.header}>
      <View style={styles.headerSide}>
        {onBack ? <IconButton name="chevron-back" onPress={onBack} /> : null}
      </View>
      <View style={styles.headerCenter}>
        <Text style={styles.headerTitle}>{title}</Text>
        {subtitle ? (
          <Text style={styles.headerSubtitle}>{subtitle}</Text>
        ) : null}
      </View>
      <View style={[styles.headerSide, { alignItems: "flex-end" }]}>
        {right}
      </View>
    </View>
  );
}

export function IconButton({
  name,
  onPress,
  filled = false,
}: {
  name: ComponentProps<typeof Ionicons>["name"];
  onPress?: () => void;
  filled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.iconButton, filled && styles.iconButtonFilled]}
    >
      <Ionicons
        name={name}
        size={22}
        color={filled ? colors.white : colors.text}
      />
    </Pressable>
  );
}

export function Button({
  label,
  onPress,
  variant = "primary",
  icon,
  disabled,
}: {
  label: string;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  icon?: ComponentProps<typeof Ionicons>["name"];
  disabled?: boolean;
}) {
  const variantStyle =
    variant === "primary"
      ? styles.button_primary
      : variant === "secondary"
        ? styles.button_secondary
        : variant === "danger"
          ? styles.button_danger
          : styles.button_ghost;
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variantStyle,
        pressed && !disabled && { opacity: 0.82 },
        disabled && { opacity: 0.45 },
      ]}
    >
      {icon ? (
        <Ionicons
          name={icon}
          size={19}
          color={
            variant === "primary" || variant === "danger"
              ? colors.white
              : colors.text
          }
        />
      ) : null}
      <Text
        style={[
          styles.buttonLabel,
          variant !== "primary" &&
            variant !== "danger" && { color: colors.text },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  multiline,
  icon,
}: {
  label?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  multiline?: boolean;
  icon?: ComponentProps<typeof Ionicons>["name"];
}) {
  return (
    <View style={styles.fieldWrap}>
      {label ? <Text style={styles.fieldLabel}>{label}</Text> : null}
      <View style={[styles.field, multiline && styles.fieldMultiline]}>
        {icon ? (
          <Ionicons name={icon} size={19} color={colors.textTertiary} />
        ) : null}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textTertiary}
          secureTextEntry={secureTextEntry}
          multiline={multiline}
          style={[styles.input, multiline && { textAlignVertical: "top" }]}
        />
      </View>
    </View>
  );
}

const riskMap = {
  low: { label: "Rendah", bg: colors.greenSoft, fg: colors.green },
  medium: { label: "Sedang", bg: colors.amberSoft, fg: colors.amber },
  high: { label: "Tinggi", bg: colors.redSoft, fg: colors.red },
};

export function RiskBadge({ risk }: { risk: RiskLevel }) {
  const item = riskMap[risk];
  return (
    <View style={[styles.badge, { backgroundColor: item.bg }]}>
      <View style={[styles.dot, { backgroundColor: item.fg }]} />
      <Text style={[styles.badgeText, { color: item.fg }]}>
        Risiko {item.label}
      </Text>
    </View>
  );
}

const statusMap: Record<
  VerificationStatus,
  { label: string; bg: string; fg: string }
> = {
  pending: {
    label: "Belum diverifikasi",
    bg: colors.surfaceMuted,
    fg: colors.textSecondary,
  },
  review: { label: "Sedang diperiksa", bg: colors.blueSoft, fg: colors.blue },
  verified: { label: "Terverifikasi", bg: colors.greenSoft, fg: colors.green },
  rejected: { label: "Ditolak", bg: colors.redSoft, fg: colors.red },
};

export function StatusBadge({ status }: { status: VerificationStatus }) {
  const item = statusMap[status];
  return (
    <View style={[styles.badge, { backgroundColor: item.bg }]}>
      <Ionicons
        name={status === "verified" ? "checkmark-circle" : "time"}
        size={14}
        color={item.fg}
      />
      <Text style={[styles.badgeText, { color: item.fg }]}>{item.label}</Text>
    </View>
  );
}

export function SectionTitle({
  title,
  action,
}: {
  title: string;
  action?: string;
}) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={styles.sectionTitleText}>{title}</Text>
      {action ? <Text style={styles.sectionAction}>{action}</Text> : null}
    </View>
  );
}

export function Card({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function ChoiceChip({
  label,
  selected,
  onPress,
  tone = "brand",
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  tone?: "brand" | "green" | "amber" | "red";
}) {
  const toneColor =
    tone === "green"
      ? colors.green
      : tone === "amber"
        ? colors.amber
        : tone === "red"
          ? colors.red
          : colors.brand;
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        selected && {
          borderColor: toneColor,
          backgroundColor: `${toneColor}12`,
        },
      ]}
    >
      <Text style={[styles.chipText, selected && { color: toneColor }]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function EmptyState({
  icon,
  title,
  body,
  actionLabel,
  onAction,
}: {
  icon: ComponentProps<typeof Ionicons>["name"];
  title: string;
  body: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.empty}>
      <View style={styles.emptyIcon}>
        <Ionicons name={icon} size={54} color={colors.brand} />
      </View>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyBody}>{body}</Text>
      {actionLabel ? (
        <View style={{ width: "100%", marginTop: spacing.xl }}>
          <Button label={actionLabel} onPress={onAction} />
        </View>
      ) : null}
    </View>
  );
}

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.page },
  scroll: { flexGrow: 1 },
  screenContent: { flexGrow: 1, padding: spacing.lg, gap: spacing.lg },
  header: { minHeight: 52, flexDirection: "row", alignItems: "center" },
  headerSide: { width: 48 },
  headerCenter: { flex: 1, alignItems: "center" },
  headerTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "700",
    color: colors.text,
  },
  headerSubtitle: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: radius.full,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconButtonFilled: {
    backgroundColor: colors.brand,
    borderColor: colors.brand,
  },
  button: {
    minHeight: 50,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: spacing.sm,
  },
  button_primary: { backgroundColor: colors.brand },
  button_secondary: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  button_ghost: { backgroundColor: "transparent" },
  button_danger: { backgroundColor: colors.red },
  buttonLabel: { fontSize: 15, fontWeight: "700", color: colors.white },
  fieldWrap: { gap: spacing.sm },
  fieldLabel: { fontSize: 13, fontWeight: "600", color: colors.text },
  field: {
    minHeight: 50,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  fieldMultiline: {
    minHeight: 120,
    paddingVertical: spacing.md,
    alignItems: "flex-start",
  },
  input: { flex: 1, fontSize: 14, color: colors.text },
  badge: {
    alignSelf: "flex-start",
    minHeight: 26,
    borderRadius: radius.full,
    paddingHorizontal: 9,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  badgeText: { fontSize: 11, fontWeight: "700" },
  dot: { width: 7, height: 7, borderRadius: radius.full },
  sectionTitle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitleText: { fontSize: 17, fontWeight: "700", color: colors.text },
  sectionAction: { fontSize: 13, fontWeight: "700", color: colors.brand },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadow.card,
  },
  chip: {
    minHeight: 38,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  chipText: { fontSize: 13, fontWeight: "600", color: colors.textSecondary },
  empty: {
    flex: 1,
    minHeight: 520,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
  },
  emptyIcon: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: colors.brandSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xl,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.text,
    textAlign: "center",
  },
  emptyBody: {
    marginTop: spacing.sm,
    fontSize: 14,
    lineHeight: 21,
    color: colors.textSecondary,
    textAlign: "center",
  },
});
