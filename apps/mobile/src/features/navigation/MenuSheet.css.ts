import { style } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import { subtitle1 } from '../../shared/styles/typography.css';

export const backdrop = style({
  position: 'fixed',
  inset: 0,
  zIndex: 14,
  background: semanticVars.color.overlay,
});

export const sheet = style({
  position: 'fixed',
  top: '92px',
  right: 'max(18px, calc(50% - 195px))',
  zIndex: 16,
  display: 'grid',
  gap: '8px',
  minWidth: '188px',
  padding: '12px',
  border: `1px solid rgba(231, 235, 245, 0.9)`,
  borderRadius: vars.radius.lg,
  background: 'rgba(255, 255, 255, 0.96)',
  boxShadow: '0 18px 38px rgba(110, 101, 186, 0.16)',
  backdropFilter: 'blur(18px)',
});

export const action = style([
  subtitle1,
  {
    width: '100%',
    padding: '14px 16px',
    borderRadius: '16px',
    textAlign: 'left',
    selectors: {
      '&:hover': {
        background: semanticVars.color.fieldSurface,
      },
    },
  },
]);

export const danger = style({
  color: semanticVars.color.error,
});
