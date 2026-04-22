import { style, styleVariants } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import {
  body1,
  body4,
  caption1,
  header1,
  subtitle1,
  title1,
} from '../../shared/styles/typography.css';

export const cardButton = style({
  display: 'grid',
  gap: '14px',
  width: '100%',
  padding: '20px 20px 18px',
  borderRadius: vars.radius.lg,
  border: `1px solid ${semanticVars.border.subtle}`,
  textAlign: 'left',
  boxShadow: semanticVars.shadow.card,
});

export const cardTone = styleVariants({
  sky: {
    background: semanticVars.color.cardSkySurface,
  },
  violet: {
    background: semanticVars.color.accentSurface,
  },
});

export const badge = style([
  caption1,
  {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    width: 'fit-content',
    padding: '6px 11px',
    borderRadius: vars.radius.round,
    fontWeight: vars.font.weightBold,
  },
]);

export const badgeTone = styleVariants({
  sky: {
    background: vars.color.skyBlue500,
    color: semanticVars.color.textInverse,
  },
  violet: {
    background: semanticVars.color.accentPrimary,
    color: semanticVars.color.textInverse,
  },
});

export const badgeIcon = style({
  width: '13px',
  height: '13px',
});

export const title = style([
  header1,
  {
    margin: 0,
    lineHeight: 1.14,
    letterSpacing: '-0.07em',
    wordBreak: 'keep-all',
  },
]);

export const metaList = style({
  display: 'grid',
  gap: '6px',
});

export const metaRow = style([
  body1,
  {
    display: 'flex',
    alignItems: 'center',
    gap: '9px',
    margin: 0,
    color: semanticVars.color.textSecondary,
    lineHeight: 1.2,
  },
]);

export const metaIcon = style({
  flex: 'none',
  width: '18px',
  height: '18px',
  color: vars.color.gray300,
});

export const noticeDivider = style({
  height: '1px',
  background: semanticVars.border.subtle,
});

export const attendancePanel = style({
  display: 'grid',
  gap: '14px',
  padding: '18px 14px 14px',
  borderRadius: '18px',
  background: semanticVars.color.cardSkySurfaceMuted,
});

export const panelMessage = style([
  body4,
  {
    margin: 0,
    color: semanticVars.color.textSecondary,
    lineHeight: 1.3,
    wordBreak: 'keep-all',
  },
]);

export const stepList = style({
  display: 'grid',
  gap: '18px',
});

export const stepRow = style({
  display: 'grid',
  gridTemplateColumns: 'auto 1fr auto',
  gap: '10px',
  alignItems: 'center',
});

export const stepDot = style({
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '20px',
  height: '20px',
  borderRadius: '50%',
});

export const stepDotTone = styleVariants({
  attend: {
    background: '#15c18d',
    selectors: {
      '&::after': {
        content: '""',
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        background: '#ffffff',
      },
    },
  },
  late: {
    background: '#ffb000',
    selectors: {
      '&::after': {
        content: '""',
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        background: '#ffffff',
      },
    },
  },
  absent: {
    background: '#e75472',
    selectors: {
      '&::after': {
        content: '""',
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        background: '#ffffff',
      },
    },
  },
  inactive: {
    background: '#cfd5e5',
    selectors: {
      '&::after': {
        content: '""',
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        background: '#ffffff',
      },
    },
  },
});

export const stepCopy = style({
  display: 'flex',
  alignItems: 'baseline',
  gap: '7px',
  minWidth: 0,
});

export const stepStage = style({
  color: semanticVars.color.textSecondary,
  fontSize: vars.font.sizeBody1,
});

export const stepStatus = style([
  body1,
  {
    fontWeight: vars.font.weightBold,
    wordBreak: 'keep-all',
  },
]);

export const stepTime = style({
  color: semanticVars.color.textSecondary,
  fontSize: vars.font.sizeBody1,
  textAlign: 'right',
});

export const placeholderPanel = style({
  display: 'grid',
  justifyItems: 'center',
  gap: '12px',
  padding: '22px 18px 20px',
  borderRadius: '18px',
  background: semanticVars.color.cardSkySurfaceMuted,
  textAlign: 'center',
});

export const placeholderImage = style({
  width: '118px',
  maxWidth: '100%',
  objectFit: 'contain',
});

export const placeholderFallback = style({
  width: '118px',
  transform: 'scale(0.45)',
  transformOrigin: 'center',
  margin: '-38px 0 -52px',
});

export const placeholderTitle = style([
  body4,
  {
    color: semanticVars.color.textSecondary,
    wordBreak: 'keep-all',
  },
]);

export const placeholderSubtitle = style([
  body4,
  {
    margin: 0,
    color: semanticVars.color.textMuted,
    wordBreak: 'keep-all',
  },
]);

export const noticePanel = style({
  display: 'grid',
  gap: '18px',
});

export const noticeTitle = style([
  subtitle1,
  {
    margin: 0,
  },
]);

export const noticeEmptyState = style({
  display: 'grid',
  justifyItems: 'center',
  gap: '10px',
  padding: '6px 0 0',
  textAlign: 'center',
});

export const noticeEmptyLabel = style({
  color: '#8e97a9',
  fontSize: '0.98rem',
  letterSpacing: '-0.04em',
});

export const cta = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '48px',
  borderRadius: '15px',
  background: '#bde5ff',
  color: '#4f99c6',
  fontSize: '1.4rem',
  fontWeight: 500,
  letterSpacing: '-0.04em',
});
