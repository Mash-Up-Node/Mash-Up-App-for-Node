import { style } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import {
  body1,
  body4,
  subtitle1,
  subtitle2,
  title1,
} from '../../shared/styles/typography.css';
import { vars } from '../../shared/styles/tokens.css';

export const root = style({
  minHeight: '100vh',
  padding: `calc(1.8rem + env(safe-area-inset-top)) 2rem calc(4rem + env(safe-area-inset-bottom))`,
  background: semanticVars.color.pageBackground,
  color: semanticVars.color.textPrimary,
});

export const topBar = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
});

export const topIconButton = style({
  display: 'grid',
  placeItems: 'center',
  width: '4.4rem',
  height: '4.4rem',
  padding: 0,
  border: 0,
  background: 'transparent',
  color: semanticVars.color.textPrimary,
});

export const bookButton = style({
  display: 'grid',
  placeItems: 'center',
  width: '3.4rem',
  height: '3.4rem',
  padding: 0,
  border: 0,
  borderRadius: '0.9rem',
  background: semanticVars.gradient.brandPrimary,
  boxShadow: '0 0.8rem 1.8rem rgba(84, 33, 230, 0.2)',
  color: semanticVars.color.textInverse,
});

export const bookIcon = style({
  width: '1.8rem',
  height: '1.8rem',
});

export const title = style([
  title1,
  {
    margin: '3.4rem 0 0',
    fontSize: '2.8rem',
    lineHeight: 1.22,
    letterSpacing: '-0.04em',
    color: semanticVars.color.textPrimary,
    wordBreak: 'keep-all',
    whiteSpace: 'nowrap',
  },
]);

export const titleAccent = style({
  color: semanticVars.color.accentPrimary,
});

export const shortcutRow = style({
  display: 'flex',
  gap: '2.4rem',
  marginTop: '3.6rem',
});

export const shortcutButton = style({
  display: 'grid',
  justifyItems: 'center',
  gap: '1rem',
  padding: 0,
  border: 0,
  background: 'transparent',
  color: semanticVars.color.textPrimary,
});

export const shortcutCard = style({
  display: 'grid',
  placeItems: 'center',
  width: '8.4rem',
  height: '8.4rem',
  borderRadius: '1.6rem',
  border: `0.1rem solid ${semanticVars.border.subtle}`,
  background: semanticVars.color.cardSurface,
  boxShadow: semanticVars.shadow.card,
});

export const shortcutIcon = style({
  width: '3.2rem',
  height: '3.2rem',
  color: semanticVars.color.accentPrimary,
});

export const shortcutIconMuted = style({
  width: '3.2rem',
  height: '3.2rem',
  color: '#C7B8F7',
});

export const shortcutAssetIcon = style({
  width: '5.4rem',
  height: '5.4rem',
  objectFit: 'contain',
  filter: 'drop-shadow(0 0.8rem 1.4rem rgba(106, 54, 255, 0.08))',
});

export const shortcutLabel = style([
  subtitle1,
  {
    color: semanticVars.color.textPrimary,
  },
]);

export const stage = style({
  position: 'relative',
  marginTop: '5.6rem',
  paddingTop: '0.4rem',
  background: 'transparent',
  outline: 'none',
});

export const sceneArt = style({
  display: 'block',
  width: '100%',
  maxWidth: '35rem',
  margin: '0 auto',
  objectFit: 'contain',
  filter: 'drop-shadow(0 1.8rem 2.8rem rgba(45, 48, 74, 0.06))',
});

export const speechBubble = style([
  body4,
  {
    position: 'absolute',
    left: '50%',
    bottom: '18.4rem',
    minWidth: '16rem',
    maxWidth: '20rem',
    padding: '1.3rem 2rem',
    borderRadius: vars.radius.round,
    border: `0.2rem solid ${semanticVars.color.accentPrimary}`,
    background: semanticVars.color.cardSurface,
    color: semanticVars.color.textPrimary,
    transform: 'translateX(-50%)',
    boxShadow: '0 1rem 2.6rem rgba(57, 62, 79, 0.08)',
    textAlign: 'center',
    wordBreak: 'keep-all',
  },
  {
    selectors: {
      '&::after': {
        content: '""',
        position: 'absolute',
        left: '50%',
        bottom: '-1.3rem',
        width: '1.8rem',
        height: '1.8rem',
        borderRight: `0.2rem solid ${semanticVars.color.accentPrimary}`,
        borderBottom: `0.2rem solid ${semanticVars.color.accentPrimary}`,
        background: semanticVars.color.cardSurface,
        transform: 'translateX(-50%) rotate(45deg)',
      },
    },
  },
]);

export const platformPill = style([
  body4,
  {
    display: 'block',
    width: 'fit-content',
    margin: '0.2rem auto 0',
    padding: '0.8rem 2rem',
    borderRadius: vars.radius.round,
    background: '#E8ECF7',
    color: semanticVars.color.textSecondary,
  },
]);

export const statusCard = style({
  marginTop: '2.4rem',
  padding: '2.4rem 2rem 2rem',
  borderRadius: '2.8rem',
  background: semanticVars.color.cardSurface,
  boxShadow: '0 1.8rem 4.8rem rgba(45, 48, 74, 0.08)',
});

export const statusHead = style({
  display: 'grid',
  gridTemplateColumns: '1fr auto',
  alignItems: 'center',
  gap: '1.2rem',
});

export const levelRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
  minWidth: 0,
});

export const levelBadge = style({
  padding: '0.6rem 1rem',
  borderRadius: '0.9rem',
  background: semanticVars.gradient.brandPrimary,
  color: semanticVars.color.textInverse,
  fontSize: '1.6rem',
  fontWeight: vars.font.weightBold,
  lineHeight: 1,
});

export const levelLabel = style([
  subtitle2,
  {
    color: semanticVars.color.textPrimary,
  },
]);

export const pointsLeft = style([
  body4,
  {
    color: semanticVars.color.textTertiary,
    whiteSpace: 'nowrap',
  },
]);

export const progressTrack = style({
  overflow: 'hidden',
  height: '1rem',
  marginTop: '1.6rem',
  borderRadius: vars.radius.round,
  background: '#F0E9FF',
});

export const progressFill = style({
  height: '100%',
  borderRadius: vars.radius.round,
  background: semanticVars.gradient.brandPrimary,
});

export const feedButton = style({
  display: 'grid',
  justifyItems: 'center',
  gap: '0.4rem',
  width: '100%',
  marginTop: '1.6rem',
  padding: '1.7rem 1.6rem 1.5rem',
  border: 0,
  borderRadius: '1.8rem',
  background: '#F3ECFF',
  color: semanticVars.color.accentPrimary,
});

export const feedButtonEmpty = style({
  background: '#F5F1FF',
  color: '#B4A9DE',
});

export const feedTitle = style([
  subtitle2,
  {
    color: 'inherit',
  },
]);

export const feedMeta = style([
  body4,
  {
    color: semanticVars.color.textSecondary,
  },
]);

export const sheetScrim = style({
  position: 'fixed',
  inset: 0,
  zIndex: 30,
  background: semanticVars.color.overlay,
});

export const sheet = style({
  position: 'fixed',
  right: '50%',
  bottom: 0,
  zIndex: 31,
  width: 'min(calc(100% - 1.6rem), 36.4rem)',
  padding: '1.2rem 2rem calc(2.6rem + env(safe-area-inset-bottom))',
  borderRadius: '3.2rem 3.2rem 0 0',
  background: semanticVars.color.cardSurface,
  transform: 'translateX(50%)',
  boxShadow: '0 -2rem 5rem rgba(36, 38, 57, 0.24)',
});

export const sheetHandle = style({
  width: '4rem',
  height: '0.5rem',
  margin: '0 auto 2.2rem',
  borderRadius: vars.radius.round,
  background: vars.color.gray200,
});

export const sheetTitle = style([
  title1,
  {
    margin: 0,
    textAlign: 'center',
    color: semanticVars.color.textPrimary,
    wordBreak: 'keep-all',
  },
]);

export const sheetCopy = style([
  body1,
  {
    margin: '0.8rem 0 0',
    textAlign: 'center',
    color: semanticVars.color.textSecondary,
    wordBreak: 'keep-all',
  },
]);

export const rewardGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gap: '1rem',
  margin: '2.8rem 0 3rem',
});

export const rewardCard = style({
  display: 'grid',
  justifyItems: 'center',
  gap: '1.1rem',
  minHeight: '12.2rem',
  padding: '1.8rem 0.8rem 1.6rem',
  borderRadius: '1.8rem',
  background: '#EEF2FB',
});

export const rewardDone = style({
  background: '#EEE5FF',
});

export const rewardActive = style({
  boxShadow: `inset 0 0 0 0.2rem ${semanticVars.color.accentPrimary}`,
});

export const rewardIcon = style({
  display: 'grid',
  placeItems: 'center',
  width: '5.2rem',
  height: '5.2rem',
  color: semanticVars.color.accentPrimary,
});

export const rewardIconPopcorn = style({
  color: '#D7CEF8',
});

export const rewardGlyph = style({
  width: '4.8rem',
  height: '4.8rem',
  objectFit: 'contain',
  filter: 'drop-shadow(0 0.6rem 1.2rem rgba(106, 54, 255, 0.08))',
});

export const rewardLabel = style([
  subtitle1,
  {
    color: semanticVars.color.textPrimary,
    textAlign: 'center',
  },
]);

export const sheetConfirmButton = style({
  width: '100%',
  height: '6.6rem',
  border: 0,
  borderRadius: '2rem',
  background: semanticVars.gradient.brandPrimary,
  color: semanticVars.color.textInverse,
  fontSize: '2rem',
  fontWeight: vars.font.weightBold,
});
