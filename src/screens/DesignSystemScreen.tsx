import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppButton } from '../components/AppButton';
import { AppCard } from '../components/AppCard';
import { AppInput } from '../components/AppInput';
import { AppText } from '../components/AppText';
import { Screen } from '../components/Screen';
import { useAppTheme } from '../theme/useAppTheme';

export function DesignSystemScreen() {
  const theme = useAppTheme();
  const [note, setNote] = useState('');
  const [actionCount, setActionCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  const runPreviewAction = () => {
    if (loading) return;
    setLoading(true);
    timeoutRef.current = setTimeout(() => {
      setActionCount((count) => count + 1);
      setLoading(false);
      timeoutRef.current = null;
    }, 900);
  };

  return (
    <Screen contentStyle={{ gap: theme.spacing.lg, paddingHorizontal: theme.spacing.xxl }}>
      <View style={{ gap: theme.spacing.xs }}>
        <AppText accessibilityRole="header" variant="title">AajKitna</AppText>
        <AppText style={{ color: theme.colors.textSecondary }}>Design-system foundation · {theme.colorScheme} system appearance</AppText>
      </View>

      <AppCard>
        <AppText variant="label" style={{ color: theme.colors.textSecondary }}>DEVELOPMENT PREVIEW</AppText>
        <AppText numeric variant="amount" style={styles.amount}>₹1,250.00</AppText>
        <AppText variant="heading">आज का बजट</AppText>
        <AppText style={{ color: theme.colors.textSecondary, marginTop: theme.spacing.xs }}>System font scaling, Hindi text, and tabular monetary figures are enabled.</AppText>
      </AppCard>

      <AppCard>
        <AppText variant="cardTitle">Buttons</AppText>
        <View style={[styles.stack, { marginTop: theme.spacing.md }]}>
          <AppButton label="Save preview" loading={loading} onPress={runPreviewAction} accessibilityHint="Runs a temporary design-system action." testID="loading-button" />
          <AppButton label="Secondary action" variant="secondary" onPress={() => setActionCount((count) => count + 1)} />
          <AppButton label="Unavailable action" disabled onPress={() => setActionCount((count) => count + 100)} />
          <AppButton label="Text action" variant="text" onPress={() => setActionCount((count) => count + 1)} />
          <AppText variant="caption" accessibilityLiveRegion="polite" style={{ color: theme.colors.textSecondary }}>Completed preview actions: {actionCount}</AppText>
        </View>
      </AppCard>

      <AppCard>
        <AppText variant="cardTitle">Inputs</AppText>
        <View style={[styles.stack, { marginTop: theme.spacing.md }]}>
          <AppInput label="Preview note" value={note} onChangeText={setNote} placeholder="Type to verify keyboard and scrolling" helperText="Optional synthetic text only." returnKeyType="done" />
          <AppInput label="Amount example" value="₹1,250.00" editable={false} errorText="Example validation message: enter an amount within the allowed range." keyboardType="decimal-pad" />
        </View>
      </AppCard>

      <AppCard>
        <AppText variant="cardTitle">Accessibility baseline</AppText>
        <AppText style={{ color: theme.colors.textSecondary, marginTop: theme.spacing.sm }}>Controls have visible focus treatment, text error messages, accessible labels, and 48-point minimum targets.</AppText>
      </AppCard>
    </Screen>
  );
}

const styles = StyleSheet.create({ amount: { marginTop: 8 }, stack: { gap: 12 } });
