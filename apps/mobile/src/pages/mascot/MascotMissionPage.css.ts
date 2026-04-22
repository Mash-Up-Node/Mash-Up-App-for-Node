import { style, styleVariants } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';

export const root = style({
  padding: 0,
  background: 'linear-gradient(180deg, #6433f4 0%, #7f4eff 100%)',
});

export const hero = style({
  position: 'relative',
  minHeight: '360px',
  padding: '28px 24px 40px',
  color: semanticVars.color.textInverse,
  selectors: {
    '&::after': {
      content: '""',
      position: 'absolute',
      inset: 'auto 0 0',
      height: '40px',
      borderRadius: '36px 36px 0 0',
      background: '#f8f8fd',
    },
  },
});

export const heroHeader = style({
  position: 'relative',
  zIndex: 1,
  display: 'grid',
  gridTemplateColumns: '42px 1fr 42px',
  alignItems: 'center',
});

export const heroHeaderTitle = style({
  justifySelf: 'center',
  fontSize: '1.2rem',
  fontWeight: 800,
});

export const heroDeco = style({
  justifySelf: 'end',
  fontSize: '2rem',
});

export const heroCopy = style({
  position: 'relative',
  zIndex: 1,
  marginTop: '52px',
});

export const heroTitle = style({
  maxWidth: '7ch',
  margin: 0,
  fontSize: 'clamp(2.25rem, 8.8vw, 3.2rem)',
  lineHeight: 1.12,
  letterSpacing: '-0.09em',
  wordBreak: 'keep-all',
});

export const heroText = style({
  margin: '16px 0 0',
  color: 'rgba(255, 255, 255, 0.88)',
  fontSize: '0.98rem',
});

export const popcornWrap = style({
  position: 'absolute',
  right: '20px',
  top: '138px',
  width: '118px',
  zIndex: 1,
});

export const sheet = style({
  position: 'relative',
  zIndex: 1,
  display: 'grid',
  gap: '34px',
  padding: '14px 24px 140px',
  background: '#f8f8fd',
});

export const group = style({
  display: 'grid',
  gap: '18px',
});

export const groupTitle = style({
  margin: 0,
  fontSize: '1.55rem',
  lineHeight: 1.1,
  letterSpacing: '-0.06em',
  wordBreak: 'keep-all',
});

export const groupSubtitle = style({
  margin: '8px 0 0',
  color: '#b0b7c5',
  fontSize: '0.94rem',
});

export const cardList = style({
  display: 'grid',
  gap: '16px',
});

export const card = style({
  display: 'grid',
  gridTemplateColumns: '64px minmax(0, 1fr)',
  gap: '14px',
  padding: '16px',
  borderRadius: vars.radius.xl,
  background: 'rgba(255, 255, 255, 0.98)',
  boxShadow: '0 10px 24px rgba(118, 127, 149, 0.06)',
});

export const icon = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '64px',
  height: '64px',
  borderRadius: '20px',
  background: 'rgba(238, 229, 255, 0.95)',
  color: semanticVars.color.accentPrimary,
});

export const iconTone = styleVariants({
  attendance: {},
  fire: {
    background: 'rgba(255, 232, 236, 0.96)',
    color: semanticVars.color.warning,
  },
  carrot: {
    background: 'rgba(255, 233, 235, 0.98)',
    color: semanticVars.color.carrot,
  },
  popcorn: {
    background: 'rgba(238, 229, 255, 0.95)',
    color: '#c0b2ff',
  },
});

export const copy = style({
  display: 'grid',
  gap: '8px',
  minWidth: 0,
});

export const cardTitle = style({
  fontSize: '1.16rem',
  lineHeight: 1.25,
  letterSpacing: '-0.07em',
  wordBreak: 'keep-all',
  overflowWrap: 'break-word',
});

export const reward = style({
  color: semanticVars.color.textSecondary,
  fontSize: '0.9rem',
});

export const track = style({
  position: 'relative',
  overflow: 'hidden',
  height: '14px',
  borderRadius: vars.radius.round,
  background:
    'linear-gradient(90deg, rgba(228, 220, 255, 0.9), rgba(235, 239, 249, 0.96))',
});

export const fill = style({
  height: '100%',
  borderRadius: 'inherit',
  background:
    'linear-gradient(90deg, rgba(156, 120, 255, 0.95), rgba(103, 53, 247, 0.98))',
});
