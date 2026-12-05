import { Platform, StyleSheet } from 'react-native';

export const color = {
  background: '#111214',
  tabBar: '#16181C',
  surface: '#1A1C20',
  raised: '#22252A',
  border: '#272A30',
  text: '#F4F5F7',
  muted: '#9CA3AF',
  accent: '#C8F135',
  accentSurface: '#262E0B',
  accentText: '#D8F768',
  errorSurface: '#3B1518',
  errorText: '#FCA5A5',
};

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 };
export const radius = { sm: 4, md: 6 };

export const font = {
  heading: 'PlusJakartaSans_700Bold',
  body: 'DMSans_400Regular',
  label: 'DMSans_600SemiBold',
  number: 'JetBrainsMono_500Medium',
};

export const type = StyleSheet.create({
  heading: { fontFamily: font.heading, fontSize: 24, lineHeight: 30, letterSpacing: -0.4 },
  section: { fontFamily: font.heading, fontSize: 20, lineHeight: 26, letterSpacing: -0.25 },
  title: { fontFamily: font.label, fontSize: 16, lineHeight: 22 },
  body: { fontFamily: font.body, fontSize: 14, lineHeight: 20 },
  small: { fontFamily: font.body, fontSize: 12, lineHeight: 16 },
  label: { fontFamily: font.label, fontSize: 14, lineHeight: 18 },
  mono: {
    fontFamily: font.number,
    fontSize: 12,
    lineHeight: 18,
    fontVariant: ['tabular-nums'],
  },
});

export const fallbackFont = {
  [font.heading]: { fontWeight: '700' },
  [font.body]: undefined,
  [font.label]: { fontWeight: '600' },
  [font.number]: { fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' }) },
} as const;
