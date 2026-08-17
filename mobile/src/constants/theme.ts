export const Colors = {
  dark: {
    background: '#0f172a',       // Slate 900
    surface: '#1e293b',          // Slate 800
    surfaceLight: '#334155',     // Slate 700
    border: '#334155',           // Slate 700
    primary: '#3b82f6',          // Blue 500
    primaryGlow: 'rgba(59, 130, 246, 0.15)',
    secondary: '#6366f1',        // Indigo 500
    success: '#10b981',          // Emerald 500
    successGlow: 'rgba(16, 185, 129, 0.15)',
    warning: '#f59e0b',          // Amber 500
    warningGlow: 'rgba(245, 158, 11, 0.15)',
    danger: '#ef4444',           // Red 500
    dangerGlow: 'rgba(239, 68, 68, 0.15)',
    textPrimary: '#f8fafc',      // Slate 50
    textSecondary: '#cbd5e1',    // Slate 300
    textMuted: '#94a3b8',        // Slate 400
    tabBar: '#0f172a',
    tabBarActive: '#3b82f6',
    tabBarInactive: '#64748b',
    card: '#1e293b',
    text: '#f8fafc',
    tint: '#3b82f6',
    icon: '#cbd5e1',
    tabIconDefault: '#64748b',
    tabIconSelected: '#3b82f6',
  },
  light: {
    background: '#0f172a',
    surface: '#1e293b',
    surfaceLight: '#334155',
    border: '#334155',
    primary: '#3b82f6',
    primaryGlow: 'rgba(59, 130, 246, 0.15)',
    secondary: '#6366f1',
    success: '#10b981',
    successGlow: 'rgba(16, 185, 129, 0.15)',
    warning: '#f59e0b',
    warningGlow: 'rgba(245, 158, 11, 0.15)',
    danger: '#ef4444',
    dangerGlow: 'rgba(239, 68, 68, 0.15)',
    textPrimary: '#f8fafc',
    textSecondary: '#cbd5e1',
    textMuted: '#94a3b8',
    tabBar: '#0f172a',
    tabBarActive: '#3b82f6',
    tabBarInactive: '#64748b',
    card: '#1e293b',
    text: '#f8fafc',
    tint: '#3b82f6',
    icon: '#cbd5e1',
    tabIconDefault: '#64748b',
    tabIconSelected: '#3b82f6',
  },
};

export type ThemeColor = keyof typeof Colors.dark;

export const Typography = {
  fontSizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 22,
    xxl: 28,
    title: 32,
  },
  fontWeights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
};

export const Fonts = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
};

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 12,
  four: 16,
  five: 20,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const BottomTabInset = 64;
export const MaxContentWidth = 1200;
