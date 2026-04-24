import { style, styleVariants } from '@vanilla-extract/css';
import { semanticVars } from '../shared/styles/semantic-tokens.css';
import { body4 } from '../shared/styles/typography.css';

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
  width: 'min(100%, 380px)',
  minHeight: '100vh',
  overflow: 'visible',
  background: semanticVars.color.shellBackground,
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
        `radial-gradient(circle at 0% 0%, rgba(106, 54, 255, 0.08), transparent 34%)`,
        `radial-gradient(circle at 100% 0%, rgba(49, 193, 255, 0.08), transparent 30%)`,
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
    `linear-gradient(180deg, rgba(245, 241, 255, 0.92), rgba(248, 247, 252, 0.96))`,
    semanticVars.color.shellBackground,
  ].join(', '),
});

export const flashToast = style([
  body4,
  {
    position: 'fixed',
    top: 'calc(14px + env(safe-area-inset-top))',
    left: '50%',
    zIndex: 34,
    width: 'min(calc(100% - 72px), 31.2rem)',
    padding: '1.7rem 2.2rem',
    border: 0,
    borderRadius: '2rem',
    color: semanticVars.color.textInverse,
    textAlign: 'center',
    backdropFilter: 'blur(10px)',
    boxShadow: semanticVars.shadow.toast,
    transform: 'translateX(-50%)',
    pointerEvents: 'none',
  },
]);

export const flashTone = styleVariants({
  success: {
    background: 'rgba(44, 48, 55, 0.94)',
  },
  error: {
    background: 'rgba(44, 48, 55, 0.94)',
  },
  info: {
    background: 'rgba(44, 48, 55, 0.94)',
  },
});
