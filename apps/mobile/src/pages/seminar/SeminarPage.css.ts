import { style, styleVariants } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import { screen, pageHeader } from '../../shared/ui/layout/PageLayout.css';
import { surfaceCard } from '../../shared/ui/surface/surface.css';

export const root = style([screen]);

export const heroHeader = style([
  pageHeader,
  {
    alignItems: 'flex-start',
  },
]);

export const heroHeaderCopy = style({
  minWidth: 0,
  maxWidth: 'min(304px, calc(100% - 64px))',
});

export const heroTitle = style({
  margin: 0,
  fontSize: 'clamp(2.25rem, 8.8vw, 3.6rem)',
  lineHeight: 1.08,
  letterSpacing: '-0.075em',
  wordBreak: 'keep-all',
  overflowWrap: 'break-word',
});

export const heroAccent = style({
  color: semanticVars.color.accentPrimary,
});

export const tabRow = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  margin: '30px -24px 0',
  padding: '0 24px',
  borderBottom: '1px solid rgba(40, 45, 55, 0.18)',
});

export const tabButton = style({
  position: 'relative',
  padding: '18px 8px 18px',
  color: semanticVars.color.textPrimary,
  fontSize: '1rem',
  fontWeight: 800,
  letterSpacing: '-0.04em',
});

export const tabButtonState = styleVariants({
  inactive: {},
  active: {
    selectors: {
      '&::after': {
        content: '""',
        position: 'absolute',
        right: '18px',
        bottom: '-1px',
        left: '18px',
        height: '4px',
        borderRadius: vars.radius.round,
        background: semanticVars.color.textPrimary,
      },
    },
  },
});

export const weekPanel = style({
  display: 'grid',
  gap: '20px',
  paddingTop: '30px',
});

export const heroArtWrap = style({
  display: 'grid',
  placeItems: 'center',
  padding: '10px 0 0',
});

export const heroCaption = style({
  margin: '2px 0 0',
  color: '#4b2db8',
  fontSize: 'clamp(1.85rem, 6.8vw, 2.5rem)',
  textAlign: 'center',
  fontWeight: 800,
  letterSpacing: '-0.07em',
  wordBreak: 'keep-all',
});

export const highlightList = style({
  display: 'grid',
  gap: '12px',
  marginTop: '8px',
});

export const highlightCard = style([
  surfaceCard,
  {
    padding: '18px 18px 16px',
    borderRadius: vars.radius.lg,
  },
]);

export const highlightBadge = style({
  display: 'inline-flex',
  alignItems: 'center',
  padding: '7px 11px',
  borderRadius: vars.radius.round,
  background: semanticVars.color.accentSurface,
  color: semanticVars.color.accentPrimary,
  fontSize: '0.78rem',
  fontWeight: 800,
});

export const highlightTitle = style({
  display: 'block',
  marginTop: '12px',
  fontSize: '1.02rem',
  lineHeight: 1.3,
  letterSpacing: '-0.04em',
  wordBreak: 'keep-all',
});

export const highlightBody = style({
  display: 'block',
  marginTop: '6px',
  color: semanticVars.color.textSecondary,
});
