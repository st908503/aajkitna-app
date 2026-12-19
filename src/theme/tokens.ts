export type ColorToken =
  | 'background'
  | 'surface'
  | 'surfaceAlt'
  | 'textPrimary'
  | 'textSecondary'
  | 'primary'
  | 'onPrimary'
  | 'border'
  | 'controlBorder'
  | 'success'
  | 'warning'
  | 'error'
  | 'info';

export type AppColors = Record<ColorToken, string>;

export const lightColors: AppColors = {
  background: '#F5F7F4', surface: '#FFFFFF', surfaceAlt: '#EBF2EE',
  textPrimary: '#10251E', textSecondary: '#495C53', primary: '#0E5D47',
  onPrimary: '#FFFFFF', border: '#C9D6CF', controlBorder: '#74867C',
  success: '#117344', warning: '#855300', error: '#A12C3E', info: '#235A91',
};

export const darkColors: AppColors = {
  background: '#101814', surface: '#17241D', surfaceAlt: '#22322A',
  textPrimary: '#F1F6F2', textSecondary: '#BCCAC1', primary: '#7DE0AE',
  onPrimary: '#0C2C1D', border: '#3B4C42', controlBorder: '#83988B',
  success: '#88DFA5', warning: '#F6CD80', error: '#FFABB6', info: '#9CCEFF',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32, huge: 40, massive: 48 } as const;
export const radius = { sm: 8, md: 12, lg: 16, pill: 24 } as const;
export const touchTarget = 48;

export const typography = {
  amount: { fontSize: 36, lineHeight: 44, fontWeight: '700' },
  title: { fontSize: 28, lineHeight: 36, fontWeight: '700' },
  heading: { fontSize: 22, lineHeight: 28, fontWeight: '600' },
  cardTitle: { fontSize: 18, lineHeight: 26, fontWeight: '600' },
  body: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
  label: { fontSize: 14, lineHeight: 20, fontWeight: '500' },
  caption: { fontSize: 12, lineHeight: 18, fontWeight: '400' },
} as const;

export type TextVariant = keyof typeof typography;
