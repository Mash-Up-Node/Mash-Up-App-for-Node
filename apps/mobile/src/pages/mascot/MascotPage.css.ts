import { style, styleVariants } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import { subScreen } from '../../shared/ui/layout/PageLayout.css';

export const root = style([
  subScreen,
  {
    minHeight: '100vh',
    paddingTop: '26px',
  },
]);

export const title = style({
  margin: '28px 0 0',
  fontSize: 'clamp(2.1rem, 8.6vw, 3.2rem)',
  lineHeight: 1.12,
  letterSpacing: '-0.09em',
  wordBreak: 'keep-all',
});

export const titleAccent = style({
  color: semanticVars.color.accentPrimary,
});

export const shortcutRow = style({
  display: 'flex',
  gap: '14px',
  marginTop: '28px',
});

export const shortcutCard = style({
  display: 'grid',
  justifyItems: 'center',
  gap: '10px',
  width: '110px',
  padding: '14px 12px',
  border: `1px solid rgba(229, 233, 244, 0.98)`,
  borderRadius: vars.radius.lg,
  background: 'rgba(255, 255, 255, 0.94)',
  boxShadow: '0 8px 20px rgba(123, 129, 154, 0.05)',
});

export const shortcutActive = style({
  background: 'rgba(237, 231, 255, 0.94)',
});

export const shortcutLabel = style({
  fontSize: '1rem',
  letterSpacing: '-0.05em',
});

export const shortcutIcon = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '56px',
  height: '56px',
  borderRadius: '18px',
  background: 'rgba(255, 255, 255, 0.9)',
  color: semanticVars.color.accentPrimary,
});

export const shortcutIconTone = styleVariants({
  default: {},
  popcorn: {
    color: '#b9b0ff',
  },
});

export const roomPanel = style({
  marginTop: '34px',
});

export const platformPill = style({
  display: 'block',
  width: 'fit-content',
  margin: '-4px auto 0',
  padding: '8px 22px',
  borderRadius: vars.radius.round,
  background: 'rgba(225, 232, 245, 0.92)',
  color: semanticVars.color.textSecondary,
  fontSize: '0.92rem',
  fontWeight: 700,
});

export const statusCard = style({
  display: 'grid',
  gap: '16px',
  marginTop: '26px',
  padding: '22px',
  border: `1px solid rgba(228, 232, 244, 0.95)`,
  borderRadius: '30px',
  background: 'rgba(255, 255, 255, 0.96)',
  boxShadow: '0 10px 24px rgba(110, 101, 186, 0.06)',
});

export const statusHead = style({
  display: 'grid',
  gridTemplateColumns: '1fr auto',
  alignItems: 'start',
  gap: '10px 14px',
});

export const statusMain = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '10px',
  minWidth: 0,
});

export const levelBadge = style({
  padding: '8px 12px',
  borderRadius: vars.radius.sm,
  background: semanticVars.color.accentPrimary,
  color: semanticVars.color.textInverse,
  fontSize: '0.92rem',
  fontWeight: 800,
});

export const statusTitle = style({
  minWidth: 0,
  fontSize: '1.16rem',
  lineHeight: 1.2,
  letterSpacing: '-0.07em',
  wordBreak: 'keep-all',
});

export const pointsLeft = style({
  color: semanticVars.color.textTertiary,
  fontSize: '0.88rem',
  lineHeight: 1.2,
  fontWeight: 700,
  whiteSpace: 'nowrap',
});

export const progressTrack = style({
  position: 'relative',
  overflow: 'hidden',
  height: '14px',
  borderRadius: vars.radius.round,
  background:
    'linear-gradient(90deg, rgba(228, 220, 255, 0.9), rgba(235, 239, 249, 0.96))',
});

export const progressFill = style({
  height: '100%',
  borderRadius: 'inherit',
  background:
    'linear-gradient(90deg, rgba(156, 120, 255, 0.95), rgba(103, 53, 247, 0.98))',
});

export const feedButton = style({
  display: 'grid',
  justifyItems: 'center',
  gap: '4px',
  padding: '18px 20px',
  borderRadius: vars.radius.lg,
  background: 'rgba(239, 233, 255, 0.92)',
  color: semanticVars.color.accentPrimary,
});

export const feedTitle = style({
  fontSize: '1.38rem',
  fontWeight: 800,
  letterSpacing: '-0.06em',
});

export const feedMeta = style({
  color: semanticVars.color.textSecondary,
  fontSize: '0.92rem',
  fontWeight: 700,
});

export const introBackdrop = style({
  position: 'fixed',
  inset: 0,
  zIndex: 18,
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'center',
  padding: '0 18px 0',
  background: semanticVars.color.overlay,
});

export const introSheet = style({
  width: 'min(100%, 430px)',
  padding: '12px 22px 26px',
  borderRadius: '34px 34px 0 0',
  background: 'rgba(255, 255, 255, 0.98)',
  boxShadow: '0 -16px 48px rgba(39, 47, 71, 0.18)',
});

export const handle = style({
  width: '48px',
  height: '6px',
  margin: '0 auto 18px',
  borderRadius: vars.radius.round,
  background: 'rgba(213, 218, 230, 0.96)',
});

export const introTitle = style({
  margin: 0,
  textAlign: 'center',
  fontSize: '1.42rem',
  lineHeight: 1.2,
  letterSpacing: '-0.07em',
  wordBreak: 'keep-all',
});

export const introCopy = style({
  margin: '8px 0 0',
  textAlign: 'center',
  color: semanticVars.color.textSecondary,
  fontSize: '0.96rem',
});

export const rewardGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gap: '12px',
  marginTop: '24px',
});

export const rewardCard = style({
  display: 'grid',
  justifyItems: 'center',
  gap: '8px',
  minHeight: '124px',
  padding: '16px 10px',
  borderRadius: vars.radius.lg,
  background: 'rgba(240, 243, 251, 0.96)',
  color: semanticVars.color.textPrimary,
});

export const rewardDone = style({
  background: 'rgba(236, 228, 255, 0.98)',
  color: semanticVars.color.accentPrimary,
});

export const rewardLabel = style({
  fontSize: '0.95rem',
  lineHeight: 1,
  letterSpacing: '-0.04em',
});

export const rewardMeta = style({
  color: semanticVars.color.textSecondary,
  fontSize: '0.8rem',
  fontWeight: 700,
});

export const rewardIcon = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '52px',
  height: '52px',
  borderRadius: vars.radius.md,
  background: 'rgba(255, 255, 255, 0.88)',
  color: 'currentColor',
});
