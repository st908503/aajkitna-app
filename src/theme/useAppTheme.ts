import { useColorScheme } from 'react-native';

import { darkColors, lightColors, radius, spacing, touchTarget, typography } from './tokens';

export type AppTheme = {
  colorScheme: 'light' | 'dark';
  colors: typeof lightColors;
  spacing: typeof spacing;
  radius: typeof radius;
  touchTarget: typeof touchTarget;
  typography: typeof typography;
};

const lightTheme: AppTheme = { colorScheme: 'light', colors: lightColors, spacing, radius, touchTarget, typography };
const darkTheme: AppTheme = { colorScheme: 'dark', colors: darkColors, spacing, radius, touchTarget, typography };

export function useAppTheme(): AppTheme {
  return useColorScheme() === 'dark' ? darkTheme : lightTheme;
}
