import { style, styleVariants } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import { caption2 } from '../../shared/styles/typography.css';

export const root = style({
  position: 'fixed',
  left: '50%',
  bottom: 0,
  zIndex: 20,
  display: 'grid',
  gridTemplateColumns: '1fr auto 1fr',
  alignItems: 'center',
  width: 'min(100%, 380px)',
  padding: '12px 28px calc(12px + env(safe-area-inset-bottom))',
  borderTop: `1px solid ${semanticVars.border.subtle}`,
  background: 'rgba(255, 255, 255, 0.98)',
  boxShadow: '0 -8px 24px rgba(77, 83, 94, 0.06)',
  transform: 'translateX(-50%)',
  backdropFilter: 'blur(16px)',
  '@media': {
    'screen and (max-width: 480px)': {
      width: '100%',
    },
  },
});

export const navItem = style([
  caption2,
  {
    display: 'grid',
    justifyItems: 'center',
    gap: '6px',
    color: semanticVars.color.textMuted,
  },
]);

export const navItemState = styleVariants({
  inactive: {},
  active: {
    color: semanticVars.color.textPrimary,
  },
});

export const navFab = style({
  display: 'grid',
  placeItems: 'center',
  width: '64px',
  height: '64px',
  margin: '-30px auto 0',
  borderRadius: '50%',
  background: semanticVars.gradient.brandPrimary,
  border: `4px solid ${semanticVars.color.shellBackground}`,
  color: semanticVars.color.textInverse,
  boxShadow: vars.shadow.fab,
});
