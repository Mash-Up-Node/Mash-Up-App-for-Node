import { style } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';

export const root = style({
  position: 'absolute',
  inset: 0,
  zIndex: 28,
  display: 'grid',
  alignContent: 'start',
  gap: '18px',
  overflow: 'auto',
  padding: '24px 20px calc(128px + env(safe-area-inset-bottom))',
  background: [
    `radial-gradient(circle at top right, rgba(125, 97, 255, 0.18), transparent 28%)`,
    `linear-gradient(180deg, rgba(248, 250, 255, 0.98), rgba(241, 244, 251, 0.98))`,
  ].join(', '),
});

export const header = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
});

export const chip = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: '12px 14px',
  borderRadius: vars.radius.round,
  background: 'rgba(255, 255, 255, 0.86)',
  color: semanticVars.color.accentPrimary,
  fontSize: '0.88rem',
  fontWeight: 800,
  boxShadow: '0 10px 24px rgba(117, 100, 194, 0.08)',
});

export const card = style({
  overflow: 'hidden',
  border: `1px solid rgba(255, 255, 255, 0.82)`,
  borderRadius: '32px',
  background: 'rgba(255, 255, 255, 0.92)',
  boxShadow: '0 24px 44px rgba(99, 103, 155, 0.16)',
});

export const image = style({
  display: 'block',
  width: '100%',
  aspectRatio: '3 / 4',
  objectFit: 'cover',
  background:
    'linear-gradient(180deg, rgba(230, 234, 245, 0.9), rgba(244, 246, 252, 0.95))',
});

export const copy = style({
  display: 'grid',
  gap: '8px',
  padding: '0 4px',
});

export const title = style({
  fontSize: '1.4rem',
  letterSpacing: '-0.04em',
});

export const description = style({
  margin: 0,
  color: semanticVars.color.textSecondary,
});

export const actions = style({
  display: 'grid',
  gap: '12px',
});
