import { style, styleVariants } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import { screen, pageHeader } from '../../shared/ui/layout/PageLayout.css';

export const root = style([screen]);

export const header = style([pageHeader]);

export const profileTitle = style({
  margin: 0,
  fontSize: 'clamp(2.35rem, 8.8vw, 3.3rem)',
  lineHeight: 1.04,
  letterSpacing: '-0.075em',
  wordBreak: 'keep-all',
  overflowWrap: 'break-word',
});

export const introBlock = style({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: '20px',
  marginTop: '34px',
  paddingBottom: '22px',
  borderBottom: `1px solid ${semanticVars.border.subtle}`,
});

export const sectionTitle = style({
  margin: 0,
  fontSize: '1.65rem',
  letterSpacing: '-0.06em',
  wordBreak: 'keep-all',
});

export const introText = style({
  margin: '12px 0 0',
  color: '#c0c7d6',
  fontSize: '1rem',
  letterSpacing: '-0.04em',
});

export const scorePanel = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginTop: '28px',
  padding: '28px 18px',
  borderRadius: vars.radius.xl,
  background: 'rgba(242, 246, 255, 0.9)',
});

export const scoreLabel = style({
  color: '#51596b',
  fontSize: '1rem',
  fontWeight: 800,
});

export const scoreValue = style({
  color: semanticVars.color.accentPrimary,
  fontSize: '1.95rem',
  letterSpacing: '-0.06em',
});

export const activitySection = style({
  marginTop: '30px',
});

export const activityCard = style({
  marginTop: '18px',
  padding: '20px 18px 22px',
  borderRadius: '34px',
  background: 'linear-gradient(180deg, #ffd45d 0%, #ffcc4d 100%)',
  color: semanticVars.color.textInverse,
  boxShadow: '0 14px 30px rgba(255, 201, 84, 0.16)',
});

export const activityCardHead = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  fontWeight: 800,
});

export const activityArt = style({
  display: 'grid',
  placeItems: 'center',
});

export const activityName = style({
  display: 'block',
  marginTop: '2px',
  fontSize: '1.6rem',
  textAlign: 'center',
  letterSpacing: '-0.07em',
  wordBreak: 'keep-all',
});

export const activityPlatform = style({
  display: 'block',
  width: 'fit-content',
  margin: '12px auto 0',
  padding: '10px 18px',
  borderRadius: vars.radius.round,
  background: 'rgba(249, 180, 0, 0.36)',
  fontSize: '0.94rem',
  fontWeight: 700,
});

export const activityIndicator = style({
  width: '12px',
  height: '12px',
  margin: '20px auto 0',
  borderRadius: '50%',
  background: '#454d63',
});

export const historySection = style({
  marginTop: '28px',
});

export const historyChip = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: '64px',
  marginTop: '16px',
  padding: '10px 14px',
  borderRadius: vars.radius.sm,
  background: 'rgba(255, 255, 255, 0.82)',
  color: '#8f98ab',
  fontSize: '0.94rem',
  fontWeight: 800,
});

export const historyList = style({
  display: 'grid',
  gap: '18px',
  marginTop: '18px',
});

export const historyItem = style({
  display: 'grid',
  gridTemplateColumns: '88px 1fr auto',
  gap: '16px',
  alignItems: 'center',
});

export const historyIcon = style({
  display: 'grid',
  placeItems: 'center',
  width: '76px',
  height: '76px',
  borderRadius: vars.radius.lg,
});

export const historyIconTone = styleVariants({
  miss: {
    background: 'rgba(255, 103, 129, 0.12)',
  },
  attend: {
    background: 'rgba(46, 209, 163, 0.14)',
  },
  bonus: {
    background: 'rgba(94, 182, 255, 0.14)',
  },
});

export const historyCopy = style({});

export const historyTitle = style({
  display: 'block',
  margin: 0,
  fontSize: '1rem',
  letterSpacing: '-0.05em',
  wordBreak: 'keep-all',
});

export const historySubtitle = style({
  margin: '6px 0 0',
  color: semanticVars.color.textTertiary,
  fontSize: '0.9rem',
});

export const historyPoints = style({
  textAlign: 'right',
});

export const historyPointsValue = style({
  display: 'block',
  margin: 0,
  fontSize: '0.98rem',
  letterSpacing: '-0.05em',
});

export const historyPointsTone = styleVariants({
  positive: {
    color: semanticVars.color.positive,
  },
  muted: {
    color: '#a4acbc',
  },
});

export const historyPointsTotal = style({
  display: 'block',
  marginTop: '8px',
  color: semanticVars.color.textTertiary,
  fontSize: '0.9rem',
});
