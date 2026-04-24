import { style, styleVariants } from '@vanilla-extract/css';
import { body1, body4, body5, subtitle1, subtitle2, title1 } from '../../shared/styles/typography.css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';

export const root = style({
  minHeight: '100vh',
  background: semanticVars.color.pageBackground,
});

export const hero = style({
  position: 'relative',
  paddingBottom: '14rem',
  background: 'linear-gradient(180deg, #6434F5 0%, #7A45FF 100%)',
  color: semanticVars.color.textInverse,
  overflow: 'hidden',
});

export const heroHeader = style({
  position: 'sticky',
  top: 0,
  zIndex: 4,
  display: 'grid',
  gridTemplateColumns: '4.4rem 1fr 4.4rem',
  alignItems: 'center',
  padding: `calc(1.8rem + env(safe-area-inset-top)) 2rem 0`,
  background: 'linear-gradient(180deg, rgba(100, 52, 245, 0.98) 0%, rgba(122, 69, 255, 0.96) 100%)',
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
  gap: '2.4rem',
  alignItems: 'end',
  padding: '5.4rem 2rem 0',
});

export const heroCopy = style({
  minWidth: 0,
});

export const heroTitle = style([
  title1,
  {
    margin: 0,
    fontSize: '5.2rem',
    lineHeight: 1.1,
    letterSpacing: '-0.05em',
    color: semanticVars.color.textInverse,
    wordBreak: 'keep-all',
  },
]);

export const heroText = style([
  body1,
  {
    margin: '2rem 0 0',
    color: 'rgba(255, 255, 255, 0.9)',
  },
]);

export const heroIllustration = style({
  alignSelf: 'center',
  marginRight: '0.4rem',
  paddingBottom: '1rem',
});

export const heroPopcornIcon = style({
  width: '10.6rem',
  height: '10.6rem',
  color: '#D0C0FF',
  filter: 'drop-shadow(0 1.2rem 2.4rem rgba(58, 33, 148, 0.16))',
});

export const sheet = style({
  position: 'relative',
  zIndex: 2,
  marginTop: '-7.2rem',
  padding: '3.8rem 2rem calc(4rem + env(safe-area-inset-bottom))',
  borderRadius: '4rem 4rem 0 0',
  background: semanticVars.color.pageBackground,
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
    fontSize: '2rem',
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
  gridTemplateColumns: '7.6rem minmax(0, 1fr)',
  alignItems: 'center',
  gap: '2rem',
  width: '100%',
  padding: '2.4rem 2rem 2rem',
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
  width: '7.6rem',
  height: '7.6rem',
  borderRadius: '2rem',
  color: semanticVars.color.accentPrimary,
});

export const cardIconClaimable = style({
  color: semanticVars.color.accentPrimary,
});

export const cardIconCompleted = style({
  color: '#C2B4F7',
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
    fontSize: '2rem',
    color: semanticVars.color.textPrimary,
    wordBreak: 'keep-all',
  },
]);

export const rewardLabel = style([
  body4,
  {
    fontSize: '1.6rem',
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
  zIndex: 20,
  background: semanticVars.color.overlay,
});

export const popup = style({
  position: 'fixed',
  left: '50%',
  top: '50%',
  zIndex: 21,
  display: 'grid',
  justifyItems: 'center',
  width: 'min(calc(100% - 4rem), 32.8rem)',
  padding: '0 2rem 2rem',
  borderRadius: '3rem',
  background: 'transparent',
  transform: 'translate(-50%, -50%)',
});

export const popupArt = style({
  width: '19rem',
  marginBottom: '1rem',
});

export const popupTitle = style([
  title1,
  {
    margin: 0,
    textAlign: 'center',
    color: semanticVars.color.textInverse,
    whiteSpace: 'pre-line',
    wordBreak: 'keep-all',
  },
]);

export const popupDescription = style([
  body1,
  {
    margin: '1rem 0 2.4rem',
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.9)',
    whiteSpace: 'pre-line',
  },
]);
