import { style, styleVariants } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import {
  body1,
  body4,
  title1,
  title3,
} from '../../shared/styles/typography.css';

export const root = style({
  minHeight: 'calc(100vh - 280px)',
  background: semanticVars.color.pageBackground,
});

export const emptyState = style({
  display: 'grid',
  justifyItems: 'center',
  gap: '14px',
  paddingTop: '132px',
  textAlign: 'center',
});

export const emptyArt = style({
  width: '132px',
  objectFit: 'contain',
});

export const emptyFallback = style({
  width: '132px',
  transform: 'scale(0.48)',
  transformOrigin: 'center',
  margin: '-44px 0 -60px',
});

export const emptyText = style([
  body1,
  {
    color: semanticVars.color.textSecondary,
    fontSize: '1.15rem',
    lineHeight: 1.45,
    wordBreak: 'keep-all',
  },
]);

export const monthSection = style({});

export const monthSectionSpacing = style({
  selectors: {
    '& + &': {
      marginTop: '36px',
    },
  },
});

export const monthTitle = style([
  title1,
  {
    margin: '0 0 20px',
    fontSize: '2rem',
    fontWeight: vars.font.weightBold,
    letterSpacing: '-0.07em',
    wordBreak: 'keep-all',
  },
]);

export const list = style({
  display: 'grid',
  gap: '18px',
});

export const row = style({
  display: 'grid',
  gridTemplateColumns: '36px minmax(0, 1fr)',
  gap: '16px',
  alignItems: 'start',
});

export const date = style({
  paddingTop: '18px',
  textAlign: 'center',
});

export const day = style({
  display: 'block',
  fontSize: vars.font.sizeSubtitle1,
  fontWeight: vars.font.weightBold,
  lineHeight: 1,
});

export const weekday = style({
  display: 'block',
  marginTop: '4px',
  color: semanticVars.color.textMuted,
  fontSize: vars.font.sizeCaption1,
  fontWeight: vars.font.weightBold,
});

export const cardButton = style({
  width: '100%',
  padding: '18px 18px 16px',
  borderRadius: vars.radius.lg,
  border: `1px solid ${semanticVars.border.subtle}`,
  background: semanticVars.color.cardSurface,
  textAlign: 'left',
  boxShadow: semanticVars.shadow.card,
});

export const cardTone = styleVariants({
  default: {},
  highlighted: {
    borderColor: semanticVars.border.accent,
    boxShadow: '0 0 0 1px rgba(106, 54, 255, 0.06)',
  },
});

export const title = style([
  title1,
  {
    margin: 0,
    lineHeight: 1.18,
    fontSize: '1.6rem',
    letterSpacing: '-0.06em',
    wordBreak: 'keep-all',
  },
]);

export const meta = style([
  body4,
  {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    margin: '10px 0 0',
    color: semanticVars.color.textSecondary,
    lineHeight: 1.3,
  },
]);

export const metaIcon = style({
  flex: 'none',
  width: '18px',
  height: '18px',
  color: vars.color.gray300,
});
