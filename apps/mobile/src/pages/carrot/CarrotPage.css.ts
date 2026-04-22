import { style, styleVariants } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import { subScreen } from '../../shared/ui/layout/PageLayout.css';

export const root = style([
  subScreen,
  {
    display: 'grid',
    gap: '16px',
  },
]);

export const heroWrap = style({
  display: 'grid',
  placeItems: 'center',
  paddingTop: '10px',
});

export const motto = style({
  width: 'fit-content',
  margin: '0 auto',
  padding: '11px 18px',
  borderRadius: vars.radius.round,
  background: 'rgba(231, 236, 247, 0.76)',
  color: semanticVars.color.textSecondary,
  fontSize: '0.95rem',
});

export const rankingPanel = style({
  display: 'grid',
  justifyItems: 'center',
  gap: '12px',
  marginTop: '12px',
  paddingTop: '32px',
  borderTop: '8px solid rgba(238, 241, 248, 0.88)',
  textAlign: 'center',
});

export const sectionTitle = style({
  margin: 0,
  fontSize: '1.65rem',
  letterSpacing: '-0.06em',
  wordBreak: 'keep-all',
});

export const roundLabel = style({
  color: semanticVars.color.accentPrimary,
  fontSize: '2.35rem',
  lineHeight: 1,
  letterSpacing: '-0.07em',
});

export const rangePill = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: '13px 18px',
  borderRadius: '16px',
  background: 'rgba(231, 236, 247, 0.88)',
  color: '#97a0b4',
  fontSize: '0.98rem',
  fontWeight: 800,
});

export const countdown = style({
  margin: 0,
  color: semanticVars.color.textSecondary,
  fontSize: '0.95rem',
});

export const countdownStrong = style({
  color: semanticVars.color.textPrimary,
  fontSize: '1.2em',
});

export const tabRow = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '16px',
  marginTop: '6px',
  borderBottom: '2px solid rgba(40, 45, 55, 0.1)',
});

export const tabButton = style({
  position: 'relative',
  padding: '14px 0 18px',
  color: '#c6cedc',
  fontSize: '1.05rem',
  fontWeight: 900,
  letterSpacing: '-0.06em',
});

export const tabState = styleVariants({
  inactive: {},
  active: {
    color: semanticVars.color.textPrimary,
    selectors: {
      '&::after': {
        content: '""',
        position: 'absolute',
        right: 0,
        bottom: '-2px',
        left: 0,
        height: '4px',
        borderRadius: vars.radius.round,
        background: semanticVars.color.textPrimary,
      },
    },
  },
});

export const myRankCard = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '16px',
  padding: '20px 18px',
  borderRadius: '20px',
  background: 'rgba(162, 130, 255, 0.18)',
  fontSize: '0.98rem',
  fontWeight: 900,
});

export const myRankText = style({
  color: semanticVars.color.textPrimary,
  letterSpacing: '-0.04em',
});

export const score = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  color: semanticVars.color.textPrimary,
  fontWeight: 900,
});

export const list = style({
  display: 'grid',
  gap: '18px',
});

export const item = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '18px',
});

export const profile = style({
  display: 'flex',
  alignItems: 'center',
  gap: '14px',
});

export const badge = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  color: semanticVars.color.textInverse,
  fontSize: '1rem',
  fontWeight: 900,
  boxShadow: '0 12px 20px rgba(127, 149, 240, 0.18)',
});

export const badgeTone = styleVariants({
  default: {
    background: 'linear-gradient(145deg, #79a8ff 0%, #93f0d1 100%)',
  },
  second: {
    background: 'linear-gradient(145deg, #f08ce9 0%, #ffb38c 100%)',
  },
  third: {
    background: 'linear-gradient(145deg, #d88eff 0%, #7db8ff 100%)',
  },
});

export const profileName = style({
  fontSize: '0.98rem',
  letterSpacing: '-0.05em',
});
