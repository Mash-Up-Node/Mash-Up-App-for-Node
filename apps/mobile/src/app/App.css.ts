import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../shared/styles/tokens.css';
import { semanticVars } from '../shared/styles/semantic-tokens.css';

export const appRoot = style({
  display: 'flex',
  justifyContent: 'center',
  minHeight: '100vh',
  padding: '0 18px',
  '@media': {
    'screen and (max-width: 480px)': {
      padding: 0,
    },
  },
});

export const phoneShell = style({
  position: 'relative',
  width: 'min(100%, 430px)',
  minHeight: '100vh',
  overflow: 'hidden',
  background: [
    `linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(249, 250, 253, 0.99))`,
    semanticVars.color.shellBackground,
  ].join(', '),
  boxShadow: semanticVars.shadow.shell,
  selectors: {
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: '0 auto auto 0',
      width: '100%',
      height: '240px',
      pointerEvents: 'none',
      background: [
        `radial-gradient(circle at 0% 0%, rgba(150, 119, 255, 0.08), transparent 34%)`,
        `radial-gradient(circle at 100% 0%, rgba(82, 197, 255, 0.08), transparent 30%)`,
      ].join(', '),
    },
  },
  '@media': {
    'screen and (max-width: 480px)': {
      width: '100%',
      boxShadow: 'none',
    },
  },
});

export const phoneShellLogin = style({
  background: [
    `linear-gradient(180deg, rgba(248, 244, 255, 0.98), rgba(245, 247, 252, 0.98))`,
    semanticVars.color.shellBackground,
  ].join(', '),
});

export const flashToast = style({
  position: 'fixed',
  top: 'calc(18px + env(safe-area-inset-top))',
  left: '50%',
  zIndex: 34,
  width: 'min(calc(100% - 36px), 394px)',
  padding: '14px 18px',
  border: `1px solid rgba(255, 255, 255, 0.8)`,
  borderRadius: vars.radius.md,
  color: semanticVars.color.textInverse,
  fontSize: '0.94rem',
  fontWeight: 700,
  backdropFilter: 'blur(14px)',
  boxShadow: semanticVars.shadow.toast,
  transform: 'translateX(-50%)',
  pointerEvents: 'none',
});

export const flashTone = styleVariants({
  success: {
    background: semanticVars.color.success,
  },
  error: {
    background: semanticVars.color.error,
  },
  info: {
    background: semanticVars.color.info,
  },
});
