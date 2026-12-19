import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { AppText } from './AppText';
import { useAppTheme } from '../theme/useAppTheme';

type AppButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'text';
  disabled?: boolean;
  loading?: boolean;
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

export function AppButton({ label, onPress, variant = 'primary', disabled = false, loading = false, accessibilityHint, style, testID }: AppButtonProps) {
  const theme = useAppTheme();
  const [focused, setFocused] = useState(false);
  const unavailable = disabled || loading;
  const colors = variant === 'primary'
    ? { backgroundColor: theme.colors.primary, text: theme.colors.onPrimary, borderColor: theme.colors.primary }
    : variant === 'secondary'
      ? { backgroundColor: theme.colors.surface, text: theme.colors.primary, borderColor: theme.colors.controlBorder }
      : { backgroundColor: 'transparent', text: theme.colors.primary, borderColor: 'transparent' };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityHint={accessibilityHint}
      accessibilityLabel={label}
      accessibilityState={{ disabled: unavailable, busy: loading }}
      disabled={unavailable}
      onBlur={() => setFocused(false)}
      onFocus={() => setFocused(true)}
      onPress={() => { if (!unavailable) onPress(); }}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.backgroundColor, borderColor: colors.borderColor, borderRadius: theme.radius.md, minHeight: theme.touchTarget, opacity: unavailable ? 0.52 : pressed ? 0.84 : 1 },
        focused && { borderColor: theme.colors.info, borderWidth: 3 },
        style,
      ]}
      testID={testID}
    >
      <AppText variant="label" style={{ color: colors.text, opacity: loading ? 0 : 1 }}>{label}</AppText>
      {loading ? <View pointerEvents="none" style={styles.loader}><ActivityIndicator color={colors.text} /></View> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', borderWidth: 1, justifyContent: 'center', paddingHorizontal: 16, position: 'relative' },
  loader: { alignItems: 'center', bottom: 0, justifyContent: 'center', left: 0, position: 'absolute', right: 0, top: 0 },
});
