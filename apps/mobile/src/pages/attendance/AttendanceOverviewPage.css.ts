import { style, styleVariants } from '@vanilla-extract/css';
import { body4, body5, subtitle1, title3 } from '../../shared/styles/typography.css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { subScreen } from '../../shared/ui/layout/PageLayout.css';

export const root = style([
  subScreen,
  {
    background: semanticVars.color.pageBackground,
  },
]);

export const noticeBanner = style({
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
  padding: '1.4rem 1.6rem',
  borderRadius: '1.2rem',
  border: `0.1rem solid ${semanticVars.border.subtle}`,
  background: semanticVars.color.cardSurface,
});

export const noticeIcon = style({
  width: '2rem',
  height: '2rem',
  color: semanticVars.color.accentPrimary,
  flexShrink: 0,
});

export const noticeText = style([
  body4,
  {
    color: semanticVars.color.textPrimary,
  },
]);

export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '1.6rem',
  marginTop: '1.6rem',
});

export const cardButton = style({
  width: '100%',
  padding: 0,
  border: 0,
  background: 'transparent',
  textAlign: 'left',
});

export const card = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  minHeight: '20.2rem',
  padding: '2rem 1.6rem 1.8rem',
  borderRadius: '1.8rem',
  border: `0.1rem solid ${semanticVars.border.subtle}`,
  background: semanticVars.color.cardSurface,
  boxShadow: '0 0.4rem 1.2rem rgba(124, 107, 241, 0.04)',
});

export const mascotArt = style({
  width: '11rem',
  height: '7.6rem',
});

export const platformName = style([
  subtitle1,
  {
    marginTop: '0.8rem',
    color: semanticVars.color.textPrimary,
  },
]);

export const divider = style({
  width: '100%',
  height: '0.1rem',
  marginTop: '1.4rem',
  background: semanticVars.border.subtle,
});

export const metrics = style({
  display: 'grid',
  gridAutoFlow: 'column',
  justifyContent: 'stretch',
  width: '100%',
  marginTop: '1.2rem',
});

export const metricsSingle = style({
  justifyContent: 'center',
});

export const metric = style({
  display: 'grid',
  justifyItems: 'center',
  gap: '0.2rem',
  position: 'relative',
  selectors: {
    '&:not(:first-child)::before': {
      content: '""',
      position: 'absolute',
      top: '0.2rem',
      bottom: '0.2rem',
      left: 0,
      width: '0.1rem',
      background: semanticVars.border.subtle,
    },
  },
});

export const metricLabel = style([
  body5,
  {
    color: semanticVars.color.textTertiary,
  },
]);

export const metricValue = style([
  title3,
  {
    color: semanticVars.color.textPrimary,
  },
]);

export const metricTone = styleVariants({
  positive: {
    color: semanticVars.color.successStrong,
  },
  warning: {
    color: semanticVars.color.warningStrong,
  },
  negative: {
    color: semanticVars.color.errorStrong,
  },
  muted: {
    color: semanticVars.color.textMuted,
  },
});
