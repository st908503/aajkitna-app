import { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppTheme } from '../theme/useAppTheme';

type ScreenProps = PropsWithChildren<{ scrollable?: boolean; contentStyle?: ViewStyle }>;

export function Screen({ children, scrollable = true, contentStyle }: ScreenProps) {
  const theme = useAppTheme();
  return (
    <SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={[styles.safeArea, { backgroundColor: theme.colors.background }]}>
      {scrollable ? <ScrollView contentContainerStyle={[styles.content, { padding: theme.spacing.lg }, contentStyle]} keyboardShouldPersistTaps="handled">{children}</ScrollView> : children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ safeArea: { flex: 1 }, content: { flexGrow: 1 } });
