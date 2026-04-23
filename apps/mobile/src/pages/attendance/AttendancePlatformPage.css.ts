import { style, styleVariants } from '@vanilla-extract/css';
import { body4, body5, subtitle2, title3 } from '../../shared/styles/typography.css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import { subScreen } from '../../shared/ui/layout/PageLayout.css';

export const root = style([
  subScreen,
  {
    background: semanticVars.color.pageBackground,
  },
]);

export const list = style({
  display: 'grid',
  gap: '1.6rem',
});

export const memberButton = style({
  width: '100%',
  padding: 0,
  border: 0,
  background: 'transparent',
  textAlign: 'left',
});

export const memberCard = style({
  display: 'grid',
  gridTemplateColumns: '7rem 0.1rem minmax(0, 1fr)',
  gap: '1.4rem',
  alignItems: 'center',
  padding: '2rem 1.6rem',
  borderRadius: '1.8rem',
  border: `0.1rem solid ${semanticVars.border.subtle}`,
  background: semanticVars.color.cardSurface,
});

export const memberName = style([
  subtitle2,
  {
    color: semanticVars.color.textPrimary,
    wordBreak: 'keep-all',
  },
]);

export const verticalDivider = style({
  width: '0.1rem',
  alignSelf: 'stretch',
  background: semanticVars.border.subtle,
});

export const timeline = style({
  display: 'grid',
  gridAutoFlow: 'column',
  gridAutoColumns: 'minmax(0, 1fr)',
  gap: '0.6rem',
  minWidth: 0,
});

export const checkpoint = style({
  position: 'relative',
  display: 'grid',
  justifyItems: 'center',
  gap: '0.4rem',
  minWidth: 0,
});

export const checkpointTrack = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  minHeight: '2.8rem',
  selectors: {
    '&::after': {
      content: '""',
      position: 'absolute',
      top: '1.35rem',
      left: 'calc(50% + 1.2rem)',
      right: '-0.9rem',
      height: '0.1rem',
      background: semanticVars.border.subtle,
    },
  },
});

export const checkpointLast = style({
  selectors: {
    '&::after': {
      display: 'none',
    },
  },
});

export const node = style({
  display: 'grid',
  placeItems: 'center',
  width: '2.4rem',
  height: '2.4rem',
  borderRadius: '50%',
  background: vars.color.gray200,
  color: vars.color.white,
});

export const nodeTone = styleVariants({
  attend: {
    background: semanticVars.color.success,
  },
  late: {
    background: semanticVars.color.warning,
  },
  absent: {
    background: semanticVars.color.error,
  },
  inactive: {
    background: vars.color.gray200,
  },
  final: {
    background: vars.color.gray200,
  },
  'final-warning': {
    background: semanticVars.color.warning,
  },
});

export const nodeInnerDot = style({
  width: '0.9rem',
  height: '0.9rem',
  borderRadius: '50%',
  background: vars.color.white,
});

export const nodeCheck = style({
  width: '1.2rem',
  height: '1.2rem',
});

export const nodeWarning = style({
  width: '1.2rem',
  height: '1.2rem',
});

export const checkpointPrimary = style([
  body5,
  {
    color: semanticVars.color.textSecondary,
    whiteSpace: 'nowrap',
  },
]);

export const checkpointSecondary = style([
  body5,
  {
    color: semanticVars.color.textTertiary,
    whiteSpace: 'nowrap',
  },
]);

export const overlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: 30,
  background: semanticVars.color.overlay,
});

export const sheet = style({
  position: 'fixed',
  bottom: 0,
  left: '50%',
  zIndex: 31,
  width: 'min(100%, 380px)',
  maxHeight: '75vh',
  overflowY: 'auto',
  padding: '1rem 2rem calc(2.4rem + env(safe-area-inset-bottom))',
  borderRadius: '2.4rem 2.4rem 0 0',
  background: semanticVars.color.cardSurface,
  transform: 'translateX(-50%)',
  boxShadow: '0 -1.8rem 4rem rgba(44, 48, 55, 0.18)',
});

export const sheetHandle = style({
  width: '4rem',
  height: '0.4rem',
  margin: '0 auto 1.8rem',
  borderRadius: vars.radius.round,
  background: vars.color.gray200,
});

export const scorePanel = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '1.6rem 1.8rem',
  borderRadius: '1.6rem',
  background: 'rgba(239, 244, 255, 0.96)',
});

export const scoreLabel = style([
  body4,
  {
    color: semanticVars.color.textPrimary,
  },
]);

export const scoreValue = style([
  title3,
  {
    color: semanticVars.color.accentPrimary,
  },
]);

export const profileCard = style({
  marginTop: '1.8rem',
});

export const introSection = style({
  marginTop: '2rem',
  paddingBottom: '0.8rem',
});

export const introTitle = style([
  subtitle2,
  {
    color: semanticVars.color.textPrimary,
  },
]);

export const introEmpty = style([
  body4,
  {
    marginTop: '1rem',
    color: semanticVars.color.textMuted,
  },
]);

export const birthRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.6rem',
  marginTop: '1rem',
  color: semanticVars.color.textSecondary,
});

export const inlineIcon = style({
  width: '1.4rem',
  height: '1.4rem',
  color: vars.color.brand300,
  flexShrink: 0,
});

export const bio = style([
  body4,
  {
    marginTop: '0.6rem',
    color: semanticVars.color.textPrimary,
  },
]);

export const chipList = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.8rem',
  marginTop: '1.2rem',
});

export const chip = style([
  body5,
  {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.6rem',
    minHeight: '3rem',
    padding: '0.5rem 1.2rem',
    borderRadius: vars.radius.round,
    border: `0.1rem solid ${semanticVars.border.surfaceStrong}`,
    background: vars.color.white,
    color: semanticVars.color.textSecondary,
  },
]);
