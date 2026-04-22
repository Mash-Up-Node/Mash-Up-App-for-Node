import { style, styleVariants } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { subScreen } from '../../shared/ui/layout/PageLayout.css';

export const root = style([
  subScreen,
  {
    paddingTop: '22px',
  },
]);

export const list = style({
  margin: '14px -24px 0',
  borderTop: '1px solid rgba(229, 233, 244, 0.95)',
});

export const item = style({
  display: 'grid',
  gridTemplateColumns: 'auto 1fr',
  gap: '16px',
  alignItems: 'center',
  width: '100%',
  padding: '26px 24px',
  borderBottom: '1px solid rgba(229, 233, 244, 0.95)',
  textAlign: 'left',
  fontSize: '0.98rem',
  fontWeight: 800,
  letterSpacing: '-0.04em',
});

export const iconWrap = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '32px',
  height: '32px',
});

export const iconTone = styleVariants({
  birthday: { color: '#b7c4e9' },
  mascot: { color: '#d38cff' },
  carrot: { color: semanticVars.color.carrot },
  notifications: { color: '#ffb403' },
  settings: { color: '#a7b0c0' },
});
