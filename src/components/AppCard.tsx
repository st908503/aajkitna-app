import { PropsWithChildren } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { useAppTheme } from '../theme/useAppTheme';

type AppCardProps = PropsWithChildren<{ style?: StyleProp<ViewStyle> }>;

export function AppCard({ children, style }: AppCardProps) {
  const theme = useAppTheme();
  return <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: theme.radius.lg, padding: theme.spacing.lg }, style]}>{children}</View>;
}

const styles = StyleSheet.create({ card: { borderWidth: 1 } });
