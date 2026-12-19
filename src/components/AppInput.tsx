import { useState } from 'react';
import { StyleProp, StyleSheet, TextInput, TextInputProps, TextStyle, View } from 'react-native';

import { AppText } from './AppText';
import { useAppTheme } from '../theme/useAppTheme';

type AppInputProps = Omit<TextInputProps, 'style'> & {
  label: string;
  helperText?: string;
  errorText?: string;
  style?: StyleProp<TextStyle>;
};

export function AppInput({ label, helperText, errorText, editable = true, style, accessibilityHint, ...props }: AppInputProps) {
  const [focused, setFocused] = useState(false);
  const theme = useAppTheme();
  const message = errorText ?? helperText;
  const borderColor = errorText ? theme.colors.error : focused ? theme.colors.info : theme.colors.controlBorder;

  return (
    <View>
      <AppText variant="label" style={styles.label}>{label}</AppText>
      <TextInput
        {...props}
        accessibilityHint={accessibilityHint ?? message}
        accessibilityLabel={label}
        accessibilityState={{ disabled: !editable }}
        editable={editable}
        onBlur={(event) => { setFocused(false); props.onBlur?.(event); }}
        onFocus={(event) => { setFocused(true); props.onFocus?.(event); }}
        placeholderTextColor={theme.colors.textSecondary}
        style={[styles.input, { backgroundColor: theme.colors.surface, borderColor, borderRadius: theme.radius.md, color: theme.colors.textPrimary, minHeight: theme.touchTarget, opacity: editable ? 1 : 0.52 }, style]}
      />
      {message ? <AppText accessibilityLiveRegion={errorText ? 'polite' : 'none'} variant="caption" style={{ color: errorText ? theme.colors.error : theme.colors.textSecondary, marginTop: theme.spacing.xs }}>{message}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({ label: { marginBottom: 8 }, input: { borderWidth: 1, paddingHorizontal: 12, paddingVertical: 10 } });
