import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { isLoaded } from 'expo-font';
import type { ComponentProps, PropsWithChildren, ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type TextProps,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { color, fallbackFont, radius, space, type } from './theme';

export type IconName = ComponentProps<typeof MaterialIcons>['name'];

export function AppText({
  variant = 'body',
  tint = color.text,
  style,
  ...props
}: TextProps & { variant?: keyof typeof type; tint?: string }) {
  const { fontFamily, ...metrics } = type[variant];
  const familyStyle = isLoaded(fontFamily) ? { fontFamily } : fallbackFont[fontFamily];

  return <Text style={[metrics, familyStyle, { color: tint }, style]} {...props} />;
}

export function Screen({
  title,
  subtitle,
  left,
  right,
  bottomInset = false,
  aboveScroll,
  children,
}: PropsWithChildren<{
  title: string;
  subtitle?: string;
  left?: ReactNode;
  right?: ReactNode;
  bottomInset?: boolean;
  aboveScroll?: ReactNode;
}>) {
  const edges: Edge[] = ['left', 'right', 'top'];
  if (bottomInset) edges.push('bottom');

  return (
    <SafeAreaView style={styles.screen} edges={edges}>
      {title && (
        <View style={styles.header}>
          {left}
          <View style={styles.copy}>
            {subtitle && <AppText variant="small" tint={color.muted}>{subtitle}</AppText>}
            <AppText accessibilityRole="header" variant="heading">{title}</AppText>
          </View>
          {right}
        </View>
      )}
      {aboveScroll && <View style={styles.fixedContent}>{aboveScroll}</View>}
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        automaticallyAdjustContentInsets={false}
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={[styles.content, Boolean(aboveScroll) && styles.contentAfterFixed]}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function Section({ title, action, children }: PropsWithChildren<{
  title: string;
  action?: ReactNode;
}>) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <AppText accessibilityRole="header" variant="section" style={styles.copy}>{title}</AppText>
        {action}
      </View>
      {children}
    </View>
  );
}

export function Card({ children }: PropsWithChildren) {
  return <View style={styles.card}>{children}</View>;
}

export function IconTile({ name, accent = false }: { name: IconName; accent?: boolean }) {
  return (
    <View style={[styles.iconTile, accent && styles.accentTile]} importantForAccessibility="no-hide-descendants">
      <MaterialIcons name={name} size={21} color={accent ? color.accentText : color.muted} />
    </View>
  );
}

export function Button({ label, onPress, icon, variant = 'primary', accessibilityLabel, disabled = false }: {
  label: string;
  onPress: () => void;
  icon?: IconName;
  variant?: 'primary' | 'secondary' | 'text';
  accessibilityLabel?: string;
  disabled?: boolean;
}) {
  const tint = { primary: color.background, secondary: color.text, text: color.accent }[variant];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, styles[variant], (pressed || disabled) && styles.pressed]}
    >
      {icon && <MaterialIcons name={icon} size={20} color={tint} accessible={false} />}
      <AppText variant="label" tint={tint} style={styles.buttonLabel}>{label}</AppText>
    </Pressable>
  );
}

export function Feedback({ kind, title, message, onRetry }: {
  kind: 'loading' | 'empty' | 'error';
  title: string;
  message?: string;
  onRetry?: () => void;
}) {
  const tint = kind === 'error' ? color.errorText : color.text;
  return (
    <View style={[styles.feedback, kind === 'error' && styles.error]}>
      <View
        accessibilityRole={kind === 'error' ? 'alert' : undefined}
        accessibilityLiveRegion="polite"
        accessibilityState={{ busy: kind === 'loading' }}
        style={styles.feedbackCopy}
      >
        {kind === 'loading' ? (
          <ActivityIndicator color={color.accent} accessible={false} />
        ) : (
          <MaterialIcons name={kind === 'error' ? 'error-outline' : 'inbox'} size={22} color={tint} accessible={false} />
        )}
        <View style={styles.copy}>
          <AppText variant="title" tint={tint}>{title}</AppText>
          {message && <AppText tint={kind === 'error' ? tint : color.muted}>{message}</AppText>}
        </View>
      </View>
      {onRetry && <Button variant="secondary" label="Tekrar dene" onPress={onRetry} />}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.md,
    paddingHorizontal: space.lg, paddingTop: space.sm, paddingBottom: space.lg,
    borderBottomWidth: 1, borderBottomColor: color.border,
  },
  content: {
    width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: space.lg,
    paddingTop: space.lg, paddingBottom: space.xl, gap: space.xl,
  },
  fixedContent: {
    width: '100%', maxWidth: 560, alignSelf: 'center', padding: space.lg,
    borderBottomWidth: 1, borderBottomColor: color.border,
  },
  contentAfterFixed: { paddingTop: space.md },
  copy: { flex: 1, gap: space.xs },
  section: { gap: space.sm },
  sectionHeader: {
    flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: space.sm, minHeight: 44,
  },
  card: {
    backgroundColor: color.surface, borderColor: color.border, borderWidth: 1,
    borderRadius: radius.md, overflow: 'hidden',
  },
  button: {
    minHeight: 48, minWidth: 48, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', borderRadius: radius.md, gap: space.sm,
    paddingVertical: space.md, paddingHorizontal: space.lg,
  },
  buttonLabel: { flexShrink: 1, textAlign: 'center' },
  primary: { backgroundColor: color.accent },
  secondary: { backgroundColor: color.raised, borderWidth: 1, borderColor: color.border },
  text: { paddingRight: 0, paddingLeft: space.sm },
  pressed: { opacity: 0.72 },
  iconTile: {
    width: 40, height: 40, alignItems: 'center', justifyContent: 'center',
    borderRadius: radius.sm, backgroundColor: color.raised,
  },
  accentTile: { backgroundColor: color.accentSurface },
  feedback: {
    padding: space.lg, gap: space.md, backgroundColor: color.surface,
    borderWidth: 1, borderColor: color.border, borderRadius: radius.md,
  },
  feedbackCopy: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  error: { backgroundColor: color.errorSurface },
});
