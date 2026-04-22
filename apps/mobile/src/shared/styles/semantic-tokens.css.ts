import { createGlobalTheme } from '@vanilla-extract/css';
import { vars } from './tokens.css';

export const semanticVars = createGlobalTheme(':root', {
  color: {
    pageBackground: vars.color.canvas,
    shellBackground: vars.color.surfaceStrong,
    textPrimary: vars.color.ink,
    textSecondary: vars.color.mutedStrong,
    textTertiary: vars.color.muted,
    textInverse: vars.color.surfaceStrong,
    accentPrimary: vars.color.accent,
    accentSecondary: vars.color.cyan,
    accentSurface: vars.color.lavender,
    accentSurfaceStrong: vars.color.lavenderStrong,
    cardSurface: vars.color.surface,
    cardSurfaceStrong: 'rgba(255, 255, 255, 0.98)',
    fieldSurface: 'rgba(245, 247, 252, 0.9)',
    badgeSurface: 'rgba(237, 241, 249, 0.92)',
    overlay: 'rgba(33, 37, 47, 0.48)',
    success: vars.color.success,
    error: vars.color.error,
    info: vars.color.info,
    positive: '#3394ff',
    warning: '#ff9b00',
    pink: '#ef4ca7',
    carrot: '#ff8b4d',
  },
  border: {
    subtle: vars.color.line,
    surface: 'rgba(231, 235, 245, 0.8)',
    surfaceStrong: 'rgba(228, 233, 245, 0.96)',
    whiteSoft: 'rgba(255, 255, 255, 0.82)',
  },
  shadow: {
    shell: vars.shadow.shell,
    card: vars.shadow.card,
    emphasis: vars.shadow.emphasis,
    fab: vars.shadow.fab,
    toast: vars.shadow.toast,
  },
  font: {
    body: vars.font.body,
  },
});
