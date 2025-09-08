// Design tokens for the Flow app

export const colors = {
  // Color palette (dark default)
  bg: '#0B0D10',
  card: 'rgba(255,255,255,0.04)',
  glassTint: 'rgba(255,255,255,0.06)',
  accent: '#FF3B30', // punch red
  accentAlt: '#FF8A65', // soft orange
  muted: '#9CA3AF',
  success: '#34C759',
  
  // Text colors
  textPrimary: '#FFFFFF',
  textSecondary: '#D1D5DB',
  textMuted: '#9CA3AF',
  
  // Status colors
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 40,
};

export const typography = {
  // Heading sizes
  heading1: 40,
  heading2: 32,
  heading3: 24,
  
  // Body sizes
  bodyLarge: 16,
  bodySmall: 14,
  
  // Font weights
  bold: '700',
  semiBold: '600',
  regular: '400',
  
  // Font family
  fontFamily: 'System',
};

export const borderRadius = {
  card: 16,
  button: 100, // Fully rounded
  modal: 24,
};

export const glassEffect = {
  blurRadius: 18,
  overlayAlpha: 0.06,
};

export const motion = {
  // Duration
  default: 320,
  short: 160,
  long: 520,
  
  // Easing curves
  entrance: [0.22, 1, 0.36, 1], // cubic-bezier(0.22, 1, 0.36, 1)
  linearOutSlowIn: [0, 0, 0.2, 1], // linear-out-slow-in
  
  // Microinteractions
  pressScale: 0.96,
  successPop: 1.06,
  pressDelay: 20,
};

export const elevation = {
  card: 2,
  modal: 8,
  fab: 6,
};