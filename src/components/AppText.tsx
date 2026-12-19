import { StyleProp, Text, TextProps, TextStyle } from 'react-native';

import { TextVariant } from '../theme/tokens';
import { useAppTheme } from '../theme/useAppTheme';

type AppTextProps = TextProps & {
  variant?: TextVariant;
  numeric?: boolean;
  style?: StyleProp<TextStyle>;
};

export function AppText({ variant = 'body', numeric = false, style, ...props }: AppTextProps) {
  const theme = useAppTheme();
  return <Text {...props} style={[theme.typography[variant], { color: theme.colors.textPrimary }, numeric && { fontVariant: ['tabular-nums'] }, style]} />;
}
