import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { isLoaded } from 'expo-font';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, type TextInputProps, View } from 'react-native';
import { AppText, type IconName } from './components';
import { color, font, radius, space } from './theme';

export function TextField({ label, numeric = false, style, onFocus, onBlur, ...props }: TextInputProps & {
  label: string;
  numeric?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const family = numeric ? font.number : font.body;

  return (
    <View style={styles.field}>
      <AppText variant="label" tint={color.muted}>{label}</AppText>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={color.muted}
        selectionColor={color.accent}
        onFocus={(event) => { setFocused(true); onFocus?.(event); }}
        onBlur={(event) => { setFocused(false); onBlur?.(event); }}
        style={[
          styles.input,
          isLoaded(family) && { fontFamily: family },
          props.multiline && styles.multiline,
          focused && styles.focused,
          style,
        ]}
        {...props}
      />
    </View>
  );
}

export function Choice({ label, selected, onPress, accessibilityLabel }: {
  label: string;
  selected: boolean;
  onPress: () => void;
  accessibilityLabel?: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [styles.choice, selected && styles.selected, pressed && styles.pressed]}
    >
      <AppText variant="label" tint={selected ? color.background : color.text}>{label}</AppText>
    </Pressable>
  );
}

export function IconButton({ name, label, onPress }: { name: IconName; label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
    >
      <MaterialIcons name={name} size={22} color={color.muted} accessible={false} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  field: { gap: space.xs },
  input: {
    minHeight: 48, paddingHorizontal: space.md, paddingVertical: space.sm,
    borderColor: color.border, borderWidth: 1, borderRadius: radius.md,
    backgroundColor: color.surface, color: color.text, fontSize: 16,
  },
  multiline: { minHeight: 88, textAlignVertical: 'top' },
  focused: { borderColor: color.accent },
  choice: {
    minHeight: 44, minWidth: 44, justifyContent: 'center', alignItems: 'center',
    paddingHorizontal: space.sm, paddingVertical: space.xs, borderWidth: 1,
    borderColor: color.border, borderRadius: radius.sm, backgroundColor: color.surface,
  },
  selected: { backgroundColor: color.accent, borderColor: color.accent },
  pressed: { opacity: 0.72 },
  iconButton: {
    width: 44, height: 44, justifyContent: 'center', alignItems: 'center',
    backgroundColor: color.raised, borderRadius: radius.sm,
  },
});
