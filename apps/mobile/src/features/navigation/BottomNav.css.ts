import { style, styleVariants } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';

export const root = style({
  position: 'fixed',
  right: '50%',
  bottom: '18px',
  zIndex: 20,
  display: 'grid',
  gridTemplateColumns: '1fr auto 1fr',
  alignItems: 'end',
  width: 'min(calc(100% - 24px), 406px)',
  padding: '12px 22px calc(12px + env(safe-area-inset-bottom))',
  borderRadius: '30px',
  background: 'rgba(255, 255, 255, 0.98)',
  boxShadow: '0 8px 28px rgba(112, 120, 155, 0.12)',
  transform: 'translateX(50%)',
  backdropFilter: 'blur(12px)',
  '@media': {
    'screen and (max-width: 480px)': {
      width: 'calc(100% - 24px)',
    },
  },
});

export const navItem = style({
  display: 'grid',
  justifyItems: 'center',
  gap: '6px',
  color: '#a6afbf',
  fontSize: '0.82rem',
  fontWeight: 700,
  letterSpacing: '-0.03em',
});

export const navItemState = styleVariants({
  inactive: {},
  active: {
    color: semanticVars.color.textPrimary,
  },
});

export const navFab = style({
  display: 'grid',
  placeItems: 'center',
  width: '70px',
  height: '70px',
  margin: '-24px auto 0',
  borderRadius: '50%',
  background: 'linear-gradient(145deg, #7e4fff 0%, #5b31ee 100%)',
  color: semanticVars.color.textInverse,
  boxShadow: vars.shadow.fab,
});
