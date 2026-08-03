import { colors, iconSize, radius, shadow, sizes, spacing, touchTarget, typography, zIndex } from "@/theme/tokens";
import type { RiskLevel, VerificationStatus } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { useState, type ComponentProps, type ReactNode } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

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
      <KeyboardAvoidingView style={styles.keyboard} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        {scroll ? (
          <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag" contentContainerStyle={styles.scroll}>{content}</ScrollView>
        ) : content}
      </KeyboardAvoidingView>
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
  accessibilityLabel,
}: {
  name: ComponentProps<typeof Ionicons>["name"];
  onPress?: () => void;
  filled?: boolean;
  accessibilityLabel?: string;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? `Tombol ${String(name).replace(/-/g, " ")}`}
      accessibilityState={{ disabled: !onPress }}
      style={({ pressed }) => [styles.iconButton, filled && styles.iconButtonFilled, pressed && styles.pressed, focused && styles.focused]}
    >
      <Ionicons
        name={name}
        size={iconSize.standard}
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
  loading = false,
  accessibilityHint,
}: {
  label: string;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  icon?: ComponentProps<typeof Ionicons>["name"];
  disabled?: boolean;
  loading?: boolean;
  accessibilityHint?: string;
}) {
  const [focused, setFocused] = useState(false);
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
      disabled={disabled || loading}
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      accessibilityLiveRegion={loading ? "polite" : "none"}
      style={({ pressed }) => [
        styles.button,
        variantStyle,
        pressed && !disabled && styles.pressed,
        focused && styles.focused,
        (disabled || loading) && styles.disabled,
      ]}
    >
      {loading ? <ActivityIndicator color={variant === "primary" || variant === "danger" ? colors.white : colors.text} /> : icon ? (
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
            variant !== "danger" && { color: colors.actionPrimary },
          (disabled || loading) && variant !== "primary" && variant !== "danger" && { color: colors.textDisabled },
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
  error,
  keyboardType,
  autoCapitalize,
  helper,
  onBlur,
  editable = true,
}: {
  label?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  multiline?: boolean;
  icon?: ComponentProps<typeof Ionicons>["name"];
  error?: string;
  keyboardType?: "default" | "email-address" | "numeric";
  autoCapitalize?: "none" | "sentences" | "words";
  helper?: string;
  onBlur?: () => void;
  editable?: boolean;
}) {
  return (
    <View style={styles.fieldWrap}>
      {label ? <Text style={styles.fieldLabel}>{label}</Text> : null}
      <View style={[styles.field, multiline && styles.fieldMultiline, error && styles.fieldError, !editable && styles.fieldDisabled]}>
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
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          onBlur={onBlur}
          editable={editable}
          accessibilityLabel={label ?? placeholder}
          accessibilityHint={error ?? helper}
          style={[styles.input, multiline && { textAlignVertical: "top" }]}
        />
      </View>
      {helper && !error ? <Text style={styles.fieldHelper}>{helper}</Text> : null}
      {error ? <FormFieldError message={error} /> : null}
    </View>
  );
}

const riskMap = {
  low: { label: "Risiko relatif rendah", bg: colors.riskLowSoft, fg: colors.riskLow, icon: "shield-checkmark" as const },
  medium: { label: "Perlu waspada", bg: colors.riskCautionSoft, fg: colors.riskCaution, icon: "warning" as const },
  high: { label: "Risiko tinggi", bg: colors.riskHighSoft, fg: colors.riskHigh, icon: "alert-circle" as const },
  critical: { label: "Kejadian kritis", bg: colors.riskHighSoft, fg: colors.riskCritical, icon: "warning" as const },
};

export function RiskBadge({ risk }: { risk: RiskLevel }) {
  const item = riskMap[risk];
  return (
    <View style={[styles.badge, { backgroundColor: item.bg }]} accessibilityLabel={item.label}>
      <Ionicons name={item.icon} size={15} color={item.fg} />
      <Text style={[styles.badgeText, { color: item.fg }]}>
        {item.label}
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
  review: { label: "Sedang diperiksa", bg: colors.infoSoft, fg: colors.info },
  verified: { label: "Terverifikasi", bg: colors.infoSoft, fg: colors.infoStrong },
  rejected: { label: "Ditolak", bg: colors.redSoft, fg: colors.red },
  expired: { label: "Kedaluwarsa", bg: colors.surfaceMuted, fg: colors.textSecondary },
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
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={styles.sectionTitleText}>{title}</Text>
      {action ? (
        <Pressable onPress={onAction} disabled={!onAction} accessibilityRole={onAction ? "button" : "text"} accessibilityLabel={action}>
          <Text style={[styles.sectionAction, !onAction && styles.sectionActionMuted]}>{action}</Text>
        </Pressable>
      ) : null}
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
  const [focused, setFocused] = useState(false);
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
      disabled={!onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: Boolean(selected), disabled: !onPress }}
      accessibilityLabel={`${label}, ${selected ? "dipilih" : "tidak dipilih"}`}
      style={({ pressed }) => [styles.chip, selected && styles.chipSelected, selected && { borderColor: toneColor }, pressed && styles.pressed, focused && styles.focused]}
    >
      {selected ? <Ionicons name="checkmark" size={16} color={toneColor} /> : null}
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

export function LoadingState({ label = "Memuat data…" }: { label?: string }) {
  return <View style={styles.feedback}><ActivityIndicator size="large" color={colors.brand} /><Text style={styles.feedbackTitle}>{label}</Text></View>;
}

export function LoadingOverlay({ visible, label = "Memproses…" }: { visible: boolean; label?: string }) {
  if (!visible) return null;
  return <View style={styles.loadingOverlay} accessibilityRole="progressbar"><View style={styles.loadingCard}><ActivityIndicator color={colors.brand} /><Text style={styles.feedbackTitle}>{label}</Text></View></View>;
}

export function RetryButton({ onPress, label = "Coba Lagi" }: { onPress: () => void; label?: string }) {
  return <Button label={label} variant="secondary" icon="refresh" onPress={onPress} />;
}

export function ErrorState({ title = "Data belum dapat dimuat", body, onRetry }: { title?: string; body: string; onRetry?: () => void }) {
  return <View style={styles.feedback}><Ionicons name="cloud-offline-outline" size={48} color={colors.red} /><Text style={styles.feedbackTitle}>{title}</Text><Text style={styles.feedbackBody}>{body}</Text>{onRetry ? <View style={styles.feedbackAction}><RetryButton onPress={onRetry} /></View> : null}</View>;
}

export function OfflineBanner({ visible = true, cachedAt, onRetry }: { visible?: boolean; cachedAt?: string; onRetry?: () => void }) {
  if (!visible) return null;
  return <View style={styles.offlineBanner} accessibilityRole="alert" accessibilityLiveRegion="polite"><Ionicons name="cloud-offline-outline" size={18} color={colors.white} /><Text style={styles.offlineText}>Mode offline · menampilkan data tersimpan{cachedAt ? ` dari ${cachedAt}` : ""}.</Text>{onRetry ? <Pressable onPress={onRetry} style={styles.bannerAction} accessibilityRole="button"><Text style={styles.bannerActionText}>Coba lagi</Text></Pressable> : null}</View>;
}

export function PermissionState({ title, body, onRetry, onSettings, onManual, onDemo }: { title: string; body: string; onRetry?: () => void; onSettings?: () => void; onManual?: () => void; onDemo?: () => void }) {
  return <View style={styles.feedback}><Ionicons name="location-outline" size={52} color={colors.brand} /><Text style={styles.feedbackTitle}>{title}</Text><Text style={styles.feedbackBody}>{body}</Text><View style={styles.feedbackAction}>{onRetry ? <Button label="Coba Izin Lagi" onPress={onRetry} /> : null}{onSettings ? <Button label="Buka Pengaturan" variant="secondary" onPress={onSettings} /> : null}{onManual ? <Button label="Pilih Manual" variant="secondary" onPress={onManual} /> : null}{onDemo ? <Button label="Gunakan Lokasi Demo" variant="ghost" onPress={onDemo} /> : null}</View></View>;
}

export function FormFieldError({ message }: { message: string }) {
  return <View style={styles.formError} accessibilityRole="alert"><Ionicons name="alert-circle-outline" size={15} color={colors.red} /><Text style={styles.formErrorText}>{message}</Text></View>;
}

export function ConfirmationModal({ visible, title, body, confirmLabel = "Konfirmasi", destructive = false, onConfirm, onCancel }: { visible: boolean; title: string; body: string; confirmLabel?: string; destructive?: boolean; onConfirm: () => void; onCancel: () => void }) {
  return <Modal visible={visible} transparent animationType="none" onRequestClose={onCancel} accessibilityViewIsModal><View style={styles.modalBackdrop}><View style={styles.modalCard}><Text style={styles.modalTitle}>{title}</Text><Text style={styles.modalBody}>{body}</Text><Button label={confirmLabel} variant={destructive ? "danger" : "primary"} onPress={onConfirm} /><Button label="Batal" variant="ghost" onPress={onCancel} /></View></View></Modal>;
}

export function Toast({ message, tone = "success" }: { message?: string; tone?: "success" | "error" }) {
  if (!message) return null;
  return <View style={[styles.toast, tone === "error" && styles.toastError]} accessibilityRole="alert" accessibilityLiveRegion="polite"><Ionicons name={tone === "error" ? "alert-circle" : "checkmark-circle"} size={18} color={colors.white} /><Text style={styles.toastText}>{message}</Text></View>;
}

export const PrimaryButton = (props: Omit<ComponentProps<typeof Button>, "variant">) => <Button {...props} variant="primary" />;
export const SecondaryButton = (props: Omit<ComponentProps<typeof Button>, "variant">) => <Button {...props} variant="secondary" />;
export const TertiaryButton = (props: Omit<ComponentProps<typeof Button>, "variant">) => <Button {...props} variant="ghost" />;
export const DestructiveButton = (props: Omit<ComponentProps<typeof Button>, "variant">) => <Button {...props} variant="danger" />;
export const TextField = Field;
export const FilterChip = ChoiceChip;
export const VerificationBadge = StatusBadge;
export const ConfirmationDialog = ConfirmationModal;
export const Snackbar = Toast;

export function PasswordField(props: Omit<ComponentProps<typeof Field>, "secureTextEntry"> & { visible?: boolean }) {
  return <Field {...props} secureTextEntry={!props.visible} />;
}

export function SearchField(props: ComponentProps<typeof Field>) {
  return <Field {...props} icon={props.icon ?? "search-outline"} />;
}

export function MapControlButton(props: ComponentProps<typeof IconButton>) {
  return <IconButton {...props} />;
}

export function FormSection({ title, helper, children }: { title: string; helper?: string; children: ReactNode }) {
  return <View style={styles.formSection}><Text style={styles.sectionTitleText}>{title}</Text>{helper ? <Text style={styles.fieldHelper}>{helper}</Text> : null}{children}</View>;
}

export function SegmentedControl({ options, value, onChange }: { options: { value: string; label: string }[]; value: string; onChange: (value: string) => void }) {
  return <View style={styles.segmented} accessibilityRole="radiogroup">{options.map((option) => <Pressable key={option.value} onPress={() => onChange(option.value)} style={[styles.segment, option.value === value && styles.segmentSelected]} accessibilityRole="radio" accessibilityState={{ selected: option.value === value }}><Text style={[styles.segmentText, option.value === value && styles.segmentTextSelected]}>{option.label}</Text></Pressable>)}</View>;
}

export function BottomSheet({ children, title }: { children: ReactNode; title?: string }) {
  return <View style={styles.bottomSheet}><View style={styles.sheetHandle} />{title ? <Text style={styles.sectionTitleText}>{title}</Text> : null}{children}</View>;
}

export function DemoModeBanner() {
  return <View style={styles.demoBanner} accessibilityRole="summary"><Ionicons name="flask-outline" size={18} color={colors.infoStrong} /><View style={styles.demoCopy}><Text style={styles.demoTitle}>Mode demonstrasi</Text><Text style={styles.demoBody}>Data dan estimasi pada tampilan ini digunakan untuk simulasi prototipe.</Text></View></View>;
}

export function RiskLegend({ updatedLabel = "Diperbarui beberapa saat lalu" }: { updatedLabel?: string }) {
  return <View style={styles.legend} accessibilityLabel={`Legenda risiko. Risiko relatif rendah, perlu waspada, risiko tinggi. ${updatedLabel}`}><Text style={styles.legendTitle}>Estimasi risiko relatif</Text><View style={styles.legendItems}><LegendItem color={colors.riskLow} icon="shield-checkmark" label="Rendah" /><LegendItem color={colors.riskCaution} icon="warning" label="Waspada" /><LegendItem color={colors.riskHigh} icon="alert-circle" label="Tinggi" /></View><Text style={styles.legendTime}>{updatedLabel}</Text></View>;
}

function LegendItem({ color, icon, label }: { color: string; icon: ComponentProps<typeof Ionicons>["name"]; label: string }) {
  return <View style={styles.legendItem}><Ionicons name={icon} size={14} color={color} /><Text style={styles.legendLabel}>{label}</Text></View>;
}

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.page },
  keyboard: { flex: 1 },
  scroll: { flexGrow: 1, alignItems: "center" },
  screenContent: { flexGrow: 1, width: "100%", maxWidth: sizes.contentMaxWidth, alignSelf: "center", padding: spacing.lg, gap: spacing.lg },
  header: { minHeight: touchTarget.comfortable, flexDirection: "row", alignItems: "center" },
  headerSide: { width: 48 },
  headerCenter: { flex: 1, alignItems: "center" },
  headerTitle: {
    ...typography.title,
    color: colors.text,
  },
  headerSubtitle: { ...typography.caption, color: colors.textSecondary, marginTop: 2, textAlign: "center" },
  iconButton: {
    width: touchTarget.minimum,
    height: touchTarget.minimum,
    borderRadius: radius.full,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconButtonFilled: {
    backgroundColor: colors.actionPrimary,
    borderColor: colors.actionPrimary,
  },
  pressed: { opacity: 0.78, transform: [{ scale: 0.98 }] },
  focused: { borderWidth: 2, borderColor: colors.focus },
  disabled: { backgroundColor: colors.actionDisabled, borderColor: colors.actionDisabled, opacity: 1 },
  button: {
    minHeight: touchTarget.minimum,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: spacing.sm,
  },
  button_primary: { backgroundColor: colors.actionPrimary },
  button_secondary: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.actionPrimary,
  },
  button_ghost: { backgroundColor: "transparent" },
  button_danger: { backgroundColor: colors.danger },
  buttonLabel: { ...typography.label, color: colors.white },
  fieldWrap: { gap: spacing.sm },
  fieldLabel: { ...typography.label, color: colors.text },
  field: {
    minHeight: touchTarget.minimum,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borderStrong,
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
  fieldError: { borderColor: colors.red },
  fieldDisabled: { backgroundColor: colors.surfaceMuted },
  input: { flex: 1, ...typography.body, color: colors.text, paddingVertical: spacing.sm },
  fieldHelper: { ...typography.caption, color: colors.textSecondary },
  badge: {
    alignSelf: "flex-start",
    minHeight: 30,
    borderRadius: radius.full,
    paddingHorizontal: 9,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  badgeText: { ...typography.caption, fontWeight: "700" },
  dot: { width: 7, height: 7, borderRadius: radius.full },
  sectionTitle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitleText: { ...typography.title, color: colors.text },
  sectionAction: { ...typography.label, color: colors.actionPrimary, paddingVertical: spacing.md, minHeight: touchTarget.minimum },
  sectionActionMuted: { color: colors.textTertiary },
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
    minHeight: touchTarget.minimum,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.white,
    flexDirection: "row",
    gap: spacing.xs,
  },
  chipSelected: { backgroundColor: colors.actionPrimarySoft },
  chipText: { ...typography.label, color: colors.textSecondary },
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
    backgroundColor: colors.infoSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xl,
  },
  emptyTitle: {
    ...typography.heading2,
    color: colors.text,
    textAlign: "center",
  },
  emptyBody: {
    marginTop: spacing.sm,
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: "center",
  },
  feedback: { flex: 1, minHeight: 260, alignItems: "center", justifyContent: "center", gap: spacing.md, padding: spacing.xl },
  feedbackTitle: { ...typography.title, color: colors.text, textAlign: "center" },
  feedbackBody: { ...typography.bodySmall, color: colors.textSecondary, textAlign: "center" },
  feedbackAction: { alignSelf: "stretch", gap: spacing.sm, marginTop: spacing.sm },
  loadingOverlay: { ...StyleSheet.absoluteFillObject, zIndex: zIndex.overlay, backgroundColor: colors.overlay, alignItems: "center", justifyContent: "center" },
  loadingCard: { minWidth: 180, padding: spacing.xl, borderRadius: radius.lg, backgroundColor: colors.white, alignItems: "center", gap: spacing.md },
  offlineBanner: { minHeight: touchTarget.minimum, paddingHorizontal: spacing.md, backgroundColor: colors.navy, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: spacing.sm },
  offlineText: { flex: 1, color: colors.white, ...typography.caption, fontWeight: "600" },
  bannerAction: { minHeight: touchTarget.minimum, minWidth: touchTarget.minimum, justifyContent: "center", paddingHorizontal: spacing.sm },
  bannerActionText: { ...typography.label, color: colors.white },
  formError: { flexDirection: "row", alignItems: "center", gap: spacing.xs },
  formErrorText: { flex: 1, ...typography.caption, color: colors.red },
  modalBackdrop: { flex: 1, padding: spacing.xl, backgroundColor: colors.overlay, justifyContent: "center" },
  modalCard: { padding: spacing.xl, borderRadius: radius.lg, backgroundColor: colors.white, gap: spacing.lg },
  modalTitle: { ...typography.heading3, color: colors.text },
  modalBody: { ...typography.body, color: colors.textSecondary },
  toast: { minHeight: touchTarget.minimum, paddingHorizontal: spacing.md, borderRadius: radius.md, backgroundColor: colors.success, flexDirection: "row", alignItems: "center", gap: spacing.sm },
  toastError: { backgroundColor: colors.red },
  toastText: { flex: 1, color: colors.white, ...typography.label },
  formSection: { gap: spacing.md },
  segmented: { minHeight: touchTarget.minimum, flexDirection: "row", borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, backgroundColor: colors.surface },
  segment: { flex: 1, minHeight: touchTarget.minimum, alignItems: "center", justifyContent: "center", paddingHorizontal: spacing.sm, borderRadius: radius.md },
  segmentSelected: { backgroundColor: colors.actionPrimarySoft, borderWidth: 2, borderColor: colors.actionPrimary },
  segmentText: { ...typography.label, color: colors.textSecondary, textAlign: "center" },
  segmentTextSelected: { color: colors.actionPrimary },
  bottomSheet: { borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, backgroundColor: colors.surfaceRaised, borderWidth: 1, borderColor: colors.border, padding: spacing.lg, gap: spacing.md, ...shadow.sheet },
  sheetHandle: { width: 48, height: 4, borderRadius: radius.full, backgroundColor: colors.borderStrong, alignSelf: "center" },
  demoBanner: { minHeight: touchTarget.minimum, flexDirection: "row", alignItems: "center", gap: spacing.sm, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radius.md, borderWidth: 1, borderColor: colors.info, backgroundColor: colors.infoSoft },
  demoCopy: { flex: 1 },
  demoTitle: { ...typography.label, color: colors.infoStrong },
  demoBody: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  legend: { gap: spacing.xs, padding: spacing.sm, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surfaceRaised, ...shadow.floating },
  legendTitle: { ...typography.caption, fontWeight: "700", color: colors.text },
  legendItems: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
  legendItem: { flexDirection: "row", alignItems: "center", gap: spacing.xs },
  legendLabel: { ...typography.caption, color: colors.textSecondary },
  legendTime: { ...typography.caption, color: colors.textTertiary },
});
