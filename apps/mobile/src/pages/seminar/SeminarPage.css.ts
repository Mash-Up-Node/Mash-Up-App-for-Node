import { style, styleVariants } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import { body1, title1 } from '../../shared/styles/typography.css';
import { pageHeader, screen } from '../../shared/ui/layout/PageLayout.css';

export const root = style([
  screen,
  {
    paddingTop: '28px',
    background: semanticVars.color.shellBackground,
  },
]);

export const heroHeader = style([
  pageHeader,
  {
    alignItems: 'flex-start',
  },
]);

export const heroHeaderCopy = style({
  minWidth: 0,
  maxWidth: 'calc(100% - 60px)',
});

export const heroTitle = style({
  margin: 0,
  fontFamily: semanticVars.font.body,
  fontSize: '2.4rem',
  fontWeight: vars.font.weightBold,
  lineHeight: 1.08,
  letterSpacing: '-0.08em',
  wordBreak: 'keep-all',
});

export const heroAccent = style({
  color: semanticVars.color.accentPrimary,
});

export const tabRow = style({
  position: 'sticky',
  top: 0,
  zIndex: 12,
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  margin: '26px -24px 0',
  padding: '0 24px',
  borderBottom: `1px solid ${semanticVars.border.subtle}`,
  background: semanticVars.color.shellBackground,
});

export const tabButton = style([
  body1,
  {
    position: 'relative',
    padding: '14px 8px 16px',
    color: semanticVars.color.textMuted,
    fontWeight: vars.font.weightBold,
  },
]);

export const tabButtonState = styleVariants({
  inactive: {},
  active: {
    color: semanticVars.color.textPrimary,
    fontWeight: vars.font.weightBold,
    selectors: {
      '&::after': {
        content: '""',
        position: 'absolute',
        right: '8px',
        bottom: '-1px',
        left: '8px',
        height: '3px',
        borderRadius: vars.radius.round,
        background: semanticVars.color.textPrimary,
      },
    },
  },
});

export const weekPanel = style({
  display: 'grid',
  gap: '20px',
  paddingTop: '24px',
});

export const freeState = style({
  display: 'grid',
  justifyItems: 'center',
  gap: '22px',
  padding: '12px 0 6px',
});

export const freeIllustrationFrame = style({
  width: '100%',
  maxWidth: '304px',
  display: 'grid',
  justifyItems: 'center',
});

export const freeIllustration = style({
  width: '100%',
  objectFit: 'contain',
});

export const freeIllustrationFallback = style({
  width: '100%',
  maxWidth: '304px',
  transform: 'scale(0.92)',
  transformOrigin: 'center top',
});

export const freeTitle = style([
  title1,
  {
    margin: 0,
    fontSize: '2.35rem',
    lineHeight: 1.12,
    letterSpacing: '-0.08em',
    textAlign: 'center',
    wordBreak: 'keep-all',
  },
]);

export const freeButtonWrap = style({
  width: '100%',
  maxWidth: '256px',
});

export const allPanel = style({
  margin: '0 -24px -136px',
  padding: '24px 24px 136px',
  background: semanticVars.color.pageBackground,
});
