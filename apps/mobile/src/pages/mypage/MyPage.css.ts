import { style, styleVariants } from '@vanilla-extract/css';
import {
  body1,
  body4,
  body5,
  header1,
  header2,
  subtitle2,
  title3,
} from '../../shared/styles/typography.css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import { pageHeader, screen } from '../../shared/ui/layout/PageLayout.css';

export const root = style([screen]);
export const header = style([pageHeader]);

export const profileTitle = style([
  header1,
  {
    margin: 0,
    color: semanticVars.color.textPrimary,
  },
]);

export const section = style({
  paddingBottom: '2rem',
  borderBottom: `0.1rem solid ${semanticVars.border.subtle}`,
});

export const introSection = style([
  section,
  {
    marginTop: '2.8rem',
  },
]);

export const sectionTitle = style([
  title3,
  {
    margin: 0,
    color: semanticVars.color.textPrimary,
  },
]);

export const introHeader = style({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: '1.6rem',
});

export const editButton = style({
  minWidth: '5.6rem',
  marginTop: '-0.2rem',
});

export const introEmpty = style([
  body1,
  {
    margin: '1.2rem 0 0',
    color: semanticVars.color.textMuted,
  },
]);

export const introContent = style({
  marginTop: '1.2rem',
});

export const birthRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.6rem',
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
    margin: '0.4rem 0 0',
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
    minHeight: '3.2rem',
    padding: '0.6rem 1.2rem',
    borderRadius: vars.radius.round,
    border: `0.1rem solid ${vars.color.gray300}`,
    color: semanticVars.color.textSecondary,
    background: vars.color.white,
  },
]);

export const scoreSection = style([
  section,
  {
    marginTop: '2rem',
  },
]);

export const scorePanel = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginTop: '2rem',
  padding: '2rem 1.6rem',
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
  header2,
  {
    color: semanticVars.color.accentPrimary,
  },
]);

export const activitySection = style([
  section,
  {
    marginTop: '2rem',
  },
]);

export const cardButton = style({
  width: '100%',
  marginTop: '1.6rem',
  background: 'transparent',
  border: 0,
  padding: 0,
  textAlign: 'left',
});

export const activityDots = style({
  display: 'flex',
  justifyContent: 'center',
  gap: '0.8rem',
  marginTop: '1.4rem',
});

export const dotButton = style({
  width: '0.8rem',
  height: '0.8rem',
  borderRadius: '50%',
  border: 0,
  padding: 0,
  background: vars.color.gray200,
});

export const dotActive = style({
  background: vars.color.gray700,
});

export const historySection = style({
  marginTop: '2rem',
});

export const generationChip = style([
  body4,
  {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '3.2rem',
    marginTop: '1.6rem',
    padding: '0.4rem 0.8rem',
    borderRadius: '0.8rem',
    background: vars.color.white,
    color: semanticVars.color.textMuted,
  },
]);

export const historyList = style({
  display: 'grid',
  gap: '1.8rem',
  marginTop: '1.8rem',
});

export const historyItem = style({
  display: 'grid',
  gridTemplateColumns: '4.8rem 1fr auto',
  gap: '1.4rem',
  alignItems: 'center',
});

export const historyIcon = style({
  width: '4.8rem',
  height: '4.8rem',
});

export const historyContent = style({
  minWidth: 0,
});

export const historyTitle = style([
  subtitle2,
  {
    display: 'block',
    color: semanticVars.color.textPrimary,
  },
]);

export const historySubtitle = style([
  body5,
  {
    display: 'block',
    marginTop: '0.4rem',
    color: semanticVars.color.textTertiary,
  },
]);

export const historyScore = style({
  textAlign: 'right',
});

export const historyDelta = style([
  subtitle2,
  {
    display: 'block',
  },
]);

export const historyDeltaTone = styleVariants({
  positive: {
    color: semanticVars.color.positive,
  },
  negative: {
    color: semanticVars.color.error,
  },
  neutral: {
    color: semanticVars.color.textSecondary,
  },
});

export const historyTotal = style([
  body5,
  {
    display: 'block',
    marginTop: '0.4rem',
    color: semanticVars.color.textTertiary,
  },
]);
