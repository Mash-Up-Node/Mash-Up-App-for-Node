import { style, styleVariants } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import {
  body1,
  body4,
  body5,
  subtitle1,
  subtitle2,
  title1,
} from '../../shared/styles/typography.css';
import { vars } from '../../shared/styles/tokens.css';

const missionHeaderHeight = 'calc(6.2rem + env(safe-area-inset-top))';

export const root = style({
  minHeight: '100vh',
  background: semanticVars.color.pageBackground,
});

export const hero = style({
  position: 'relative',
  paddingBottom: '12rem',
  background: vars.color.brand500,
  color: semanticVars.color.textInverse,
  overflow: 'hidden',
});

export const heroHeader = style({
  position: 'sticky',
  top: 0,
  zIndex: 12,
  display: 'grid',
  gridTemplateColumns: '4.4rem 1fr 4.4rem',
  alignItems: 'center',
  minHeight: missionHeaderHeight,
  padding: `calc(1.8rem + env(safe-area-inset-top)) 2rem 0`,
  background: vars.color.brand500,
});

export const headerBackButton = style({
  display: 'grid',
  placeItems: 'center',
  width: '4.4rem',
  height: '4.4rem',
  padding: 0,
  border: 0,
  background: 'transparent',
  color: semanticVars.color.textInverse,
});

export const heroHeaderTitle = style([
  subtitle2,
  {
    justifySelf: 'center',
    color: semanticVars.color.textInverse,
  },
]);

export const carrotButton = style({
  display: 'grid',
  placeItems: 'center',
  justifySelf: 'end',
  width: '4.4rem',
  height: '4.4rem',
  padding: 0,
  border: 0,
  background: 'transparent',
});

export const carrotIcon = style({
  width: '4.2rem',
  height: '4.2rem',
  color: '#FFA15D',
});

export const heroBody = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) auto',
  gap: '1.6rem',
  alignItems: 'end',
  padding: '3.4rem 2rem 0',
});

export const heroCopy = style({
  minWidth: 0,
});

export const heroTitle = style([
  title1,
  {
    margin: 0,
    fontSize: '2.8rem',
    lineHeight: 1.18,
    letterSpacing: '-0.04em',
    color: semanticVars.color.textInverse,
    wordBreak: 'keep-all',
  },
]);

export const heroText = style([
  body1,
  {
    margin: '1.2rem 0 0',
    fontSize: '1.5rem',
    color: 'rgba(255, 255, 255, 0.9)',
  },
]);

export const heroIllustration = style({
  alignSelf: 'center',
  marginRight: '0.4rem',
  paddingBottom: '1rem',
});

export const heroPopcornIcon = style({
  width: '8.8rem',
  height: '8.8rem',
  objectFit: 'contain',
  filter: 'drop-shadow(0 1.2rem 2.4rem rgba(58, 33, 148, 0.16))',
});

export const sheet = style({
  position: 'sticky',
  top: missionHeaderHeight,
  zIndex: 2,
  marginTop: '-6.2rem',
  padding: '3.2rem 2rem calc(4rem + env(safe-area-inset-bottom))',
  borderRadius: '4rem 4rem 0 0',
  background: semanticVars.color.pageBackground,
  overflow: 'visible',
});

export const sheetPinned = style({
  maxHeight: `calc(100dvh - ${missionHeaderHeight})`,
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  selectors: {
    '&::-webkit-scrollbar': {
      display: 'none',
    },
  },
  scrollbarWidth: 'none',
});

export const surpriseCard = style({
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: '7.6rem minmax(0, 1fr)',
  gap: '1.8rem',
  alignItems: 'center',
  width: '100%',
  marginBottom: '3.2rem',
  padding: '1.8rem 2rem 1.8rem 1.8rem',
  border: `0.1rem solid ${semanticVars.border.subtle}`,
  borderRadius: '2.8rem',
  background: semanticVars.color.cardSurface,
  textAlign: 'left',
  boxShadow: '0 1.2rem 3rem rgba(45, 48, 74, 0.05)',
});

export const surpriseTimer = style([
  body5,
  {
    position: 'absolute',
    left: '1.8rem',
    top: '-1rem',
    padding: '0.6rem 1.1rem',
    borderRadius: vars.radius.round,
    background: semanticVars.color.accentPrimary,
    color: semanticVars.color.textInverse,
  },
]);

export const surpriseIcon = style({
  display: 'grid',
  placeItems: 'center',
  width: '7.6rem',
  height: '7.6rem',
  borderRadius: '2rem',
  background: '#EEE5FF',
});

export const surpriseCopy = style({
  display: 'grid',
  gap: '0.6rem',
});

export const surpriseTitle = style([
  subtitle2,
  {
    color: semanticVars.color.textPrimary,
  },
]);

export const group = style({
  display: 'grid',
  gap: '2rem',
  marginTop: '4.4rem',
});

export const groupTitle = style([
  subtitle1,
  {
    margin: 0,
    fontSize: '1.8rem',
    color: semanticVars.color.textPrimary,
  },
]);

export const groupSubtitle = style([
  body4,
  {
    margin: '0.8rem 0 0',
    color: semanticVars.color.textTertiary,
  },
]);

export const cardList = style({
  display: 'grid',
  gap: '1.8rem',
});

export const card = style({
  display: 'grid',
  gridTemplateColumns: '6.8rem minmax(0, 1fr)',
  alignItems: 'center',
  gap: '1.6rem',
  width: '100%',
  padding: '2rem 1.8rem 1.8rem',
  border: `0.1rem solid ${semanticVars.border.whiteSoft}`,
  borderRadius: '2.6rem',
  background: semanticVars.color.cardSurface,
  textAlign: 'left',
  boxShadow: '0 1rem 2.8rem rgba(45, 48, 74, 0.04)',
  selectors: {
    '&:disabled': {
      cursor: 'default',
      opacity: 1,
    },
  },
});

export const cardClaimable = style({
  borderColor: '#62A6FF',
  boxShadow: '0 0 0 0.1rem #62A6FF',
});

export const cardCompleted = style({
  opacity: 0.48,
});

export const cardIcon = style({
  display: 'grid',
  placeItems: 'center',
  width: '6.8rem',
  height: '6.8rem',
  borderRadius: '2rem',
  color: semanticVars.color.accentPrimary,
});

export const cardIconClaimable = style({
  color: semanticVars.color.accentPrimary,
});

export const cardIconCompleted = style({
  color: '#C2B4F7',
});

export const cardAssetIcon = style({
  width: '4.8rem',
  height: '4.8rem',
  objectFit: 'contain',
  filter: 'drop-shadow(0 0.8rem 1.4rem rgba(106, 54, 255, 0.08))',
});

export const cardIconTone = styleVariants({
  attendance: {
    background: '#EEE5FF',
  },
  fire: {
    background: '#FFECEF',
    color: '#F7A600',
  },
  carrot: {
    background: '#FFECEC',
    color: semanticVars.color.carrot,
  },
  popcorn: {
    background: '#EEE5FF',
    color: '#D1C3FA',
  },
  target: {
    background: '#F5F2FF',
    color: '#E04E7A',
  },
  surprise: {
    background: '#EEE5FF',
  },
});

export const cardCopy = style({
  display: 'grid',
  gap: '0.6rem',
  minWidth: 0,
});

export const cardTitle = style([
  subtitle2,
  {
    fontSize: '1.6rem',
    color: semanticVars.color.textPrimary,
    wordBreak: 'keep-all',
  },
]);

export const rewardLabel = style([
  body4,
  {
    fontSize: '1.4rem',
    color: semanticVars.color.textSecondary,
  },
]);

export const completeLabel = style([
  body4,
  {
    color: semanticVars.color.accentPrimary,
  },
]);

export const progressBlock = style({
  paddingTop: '0.8rem',
});

export const track = style({
  overflow: 'hidden',
  height: '0.8rem',
  borderRadius: vars.radius.round,
  background: '#EFE6FF',
});

export const fill = style({
  height: '100%',
  borderRadius: vars.radius.round,
  background: semanticVars.gradient.brandPrimary,
});

export const popupScrim = style({
  position: 'fixed',
  inset: 0,
  zIndex: 40,
  background: 'rgba(18, 20, 28, 0.8)',
  backdropFilter: 'blur(0.3rem)',
  WebkitBackdropFilter: 'blur(0.3rem)',
  touchAction: 'none',
});

export const popup = style({
  position: 'fixed',
  left: '50%',
  top: '50%',
  zIndex: 41,
  display: 'grid',
  justifyItems: 'center',
  width: 'min(calc(100% - 4rem), 32.8rem)',
  padding: '0 2rem 2rem',
  borderRadius: '3rem',
  background: 'transparent',
  transform: 'translate(-50%, -50%)',
  pointerEvents: 'auto',
});

export const popupArt = style({
  width: '19rem',
  marginBottom: '1rem',
  objectFit: 'contain',
  filter: 'drop-shadow(0 1.8rem 3rem rgba(0, 0, 0, 0.28))',
});

export const popupButton = style({
  width: '12.8rem',
  borderRadius: '1.2rem',
});

export const popupTitle = style([
  title1,
  {
    margin: 0,
    textAlign: 'center',
    color: semanticVars.color.textInverse,
    whiteSpace: 'pre-line',
    wordBreak: 'keep-all',
    textShadow: '0 0.2rem 1.2rem rgba(0, 0, 0, 0.55)',
  },
]);

export const popupDescription = style([
  body1,
  {
    margin: '1rem 0 2.4rem',
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.9)',
    whiteSpace: 'pre-line',
    textShadow: '0 0.2rem 1rem rgba(0, 0, 0, 0.5)',
  },
]);
