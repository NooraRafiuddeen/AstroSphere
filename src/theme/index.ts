export const colors = {
  background: '#0B1120',
  surface: '#111A2D',
  card: '#172238',
  cardRaised: '#1C2941',
  primary: '#7C3AED',
  primaryPressed: '#6D28D9',
  accent: '#38BDF8',
  text: '#F8FAFC',
  secondaryText: '#94A3B8',
  mutedText: '#64748B',
  border: '#29364D',
  success: '#34D399',
  danger: '#FB7185',
  white: '#FFFFFF',
  overlay: 'rgba(2, 6, 23, 0.78)',
} as const;

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
} as const;

export const radius = {
  sm: 12,
  md: 18,
  lg: 24,
  pill: 999,
} as const;

export const typography = {
  caption: 12,
  small: 14,
  body: 16,
  subheading: 18,
  heading: 24,
  display: 32,
} as const;

export const shadows = {
  card: {
    shadowColor: '#020617',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.24,
    shadowRadius: 18,
    elevation: 5,
  },
} as const;

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;
