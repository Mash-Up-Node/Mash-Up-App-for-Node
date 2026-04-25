import {
  globalStyle,
  keyframes,
  style,
  styleVariants,
} from '@vanilla-extract/css';
import {
  body1,
  body3,
  body4,
  subtitle1,
  subtitle2,
  title3,
} from '../../shared/styles/typography.css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import { subScreen } from '../../shared/ui/layout/PageLayout.css';

const carrotRain = keyframes({
  '0%': {
    opacity: 0,
    transform: 'translateY(-4rem) scale(0.72)',
  },
  '15%': {
    opacity: 1,
  },
  '100%': {
    opacity: 0,
    transform: 'translateY(22rem) scale(1)',
  },
});

const feverFloat = keyframes({
  '0%': {
    opacity: 0,
    transform: 'translate3d(0, 2rem, 0) scale(0.78) rotate(-8deg)',
  },
  '20%': {
    opacity: 1,
  },
  '100%': {
    opacity: 0.22,
    transform: 'translate3d(0, -14rem, 0) scale(1.08) rotate(16deg)',
  },
});

const feverPulse = keyframes({
  '0%, 100%': {
    transform: 'scale(1)',
  },
  '50%': {
    transform: 'scale(1.07)',
  },
});

export const root = style([
  subScreen,
  {
    position: 'relative',
    display: 'grid',
    gap: '0',
    paddingBottom: '0',
    background: semanticVars.color.pageBackground,
    overflow: 'hidden',
  },
]);

export const header = style({
  zIndex: 3,
  marginBottom: '0.4rem',
});

export const heroSection = style({
  position: 'relative',
  margin: '0 -2.4rem',
  padding: '0 2.4rem 0',
  background: semanticVars.color.pageBackground,
});

export const heroStage = style({
  display: 'grid',
  placeItems: 'center',
  minHeight: '46rem',
  paddingTop: '2.6rem',
});

export const heroArtFrame = style({
  width: '24.6rem',
  height: '24.6rem',
});

export const carrotRainLayer = style({
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
  zIndex: 4,
  overflow: 'hidden',
});

export const carrotParticle = style({
  position: 'absolute',
  width: '6rem',
  height: '6rem',
  opacity: 0,
  animation: `${carrotRain} 1.2s ease-out forwards`,
});

export const feverLayer = style({
  position: 'absolute',
  inset: 0,
  zIndex: 15,
  display: 'grid',
  placeItems: 'center',
  pointerEvents: 'none',
  overflow: 'hidden',
  background:
    'radial-gradient(circle at 50% 36%, rgba(255,255,255,0.1), rgba(0,0,0,0.78) 58%, rgba(0,0,0,0.9) 100%)',
});

export const feverParticle = style({
  position: 'absolute',
  width: '8rem',
  height: '8rem',
  opacity: 0,
  filter: 'drop-shadow(0 0 1.6rem rgba(255, 255, 255, 0.9))',
  animation: `${feverFloat} 3s ease-out infinite`,
});

export const feverCopy = style({
  position: 'relative',
  zIndex: 1,
  display: 'grid',
  justifyItems: 'center',
  gap: '1.2rem',
  color: semanticVars.color.textInverse,
  textAlign: 'center',
  animation: `${feverPulse} 900ms ease-in-out infinite`,
});

export const feverTitle = style({
  fontSize: '4.4rem',
  fontWeight: vars.font.weightBold,
  letterSpacing: '-0.08em',
  textShadow:
    '0 0 0.4rem #ffffff, 0 0 1.2rem rgba(255,255,255,0.8), 0.4rem 0.4rem 0 rgba(37, 39, 46, 0.95)',
});

export const feverCountdown = style({
  fontSize: '5.6rem',
  fontWeight: vars.font.weightBold,
  lineHeight: 1,
  textShadow:
    '0 0 0.4rem #ffffff, 0 0 1.2rem rgba(255,255,255,0.8), 0.4rem 0.4rem 0 rgba(37, 39, 46, 0.95)',
});

globalStyle(`${heroArtFrame} > *`, {
  width: '100%',
  height: '100%',
  objectFit: 'contain',
});

globalStyle(`${carrotParticle} > *`, {
  width: '100%',
  height: '100%',
  objectFit: 'contain',
});

globalStyle(`${feverParticle} > *`, {
  width: '100%',
  height: '100%',
  objectFit: 'contain',
});

export const motto = style([
  body4,
  {
    position: 'relative',
    zIndex: 2,
    width: 'fit-content',
    margin: '0 auto 1.8rem',
    padding: '1.1rem 2.4rem',
    borderRadius: vars.radius.round,
    background: semanticVars.color.badgeSurface,
    color: semanticVars.color.textSecondary,
  },
]);

export const rankingSection = style({
  margin: '0 -2.4rem -4.4rem',
  padding: '3.2rem 2.4rem 4rem',
  background: semanticVars.color.pageBackground,
  color: semanticVars.color.textPrimary,
  borderTop: `0.1rem solid ${semanticVars.border.subtle}`,
  touchAction: 'pan-y',
});

export const sectionTitle = style([
  body1,
  {
    margin: '0 0 3.8rem',
    color: semanticVars.color.textPrimary,
    fontSize: '2.4rem',
    fontWeight: vars.font.weightBold,
  },
]);

export const tabRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '3rem',
  marginBottom: '3.4rem',
});

export const tabButton = style([
  subtitle1,
  {
    position: 'relative',
    padding: '0 0 1.2rem',
    color: semanticVars.color.textMuted,
    transition: 'color 160ms ease',
  },
]);

export const tabActive = style({
  color: semanticVars.color.textPrimary,
  selectors: {
    '&::after': {
      content: '""',
      position: 'absolute',
      right: 0,
      bottom: '-0.2rem',
      left: 0,
      height: '0.2rem',
      borderRadius: vars.radius.round,
      background: semanticVars.color.textPrimary,
    },
  },
});

export const myRankCard = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '1.2rem',
  marginBottom: '2.4rem',
  padding: '1.5rem 1.8rem',
  borderRadius: '1.2rem',
  background: vars.color.brand100,
});

export const myRankText = style([
  body1,
  {
    color: semanticVars.color.textPrimary,
  },
]);

export const myRankAccent = style({
  color: semanticVars.color.accentPrimary,
});

export const score = style([
  body1,
  {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: semanticVars.color.textPrimary,
    flexShrink: 0,
  },
]);

export const rankList = style({
  display: 'grid',
  gap: '1rem',
});

export const list = style({
  display: 'grid',
});

export const item = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '1.6rem',
  height: '3.6rem',
});

export const profile = style({
  display: 'flex',
  alignItems: 'center',
  gap: '1.2rem',
  minWidth: 0,
  flex: 1,
});

export const badge = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '2.4rem',
  height: '2.4rem',
  borderRadius: '50%',
  color: semanticVars.color.textInverse,
  fontSize: '1.4rem',
  fontWeight: vars.font.weightBold,
  flexShrink: 0,
});

export const badgeTone = styleVariants({
  first: {
    background: 'linear-gradient(145deg, #7b6df3 0%, #8be5ff 100%)',
  },
  second: {
    background: 'linear-gradient(145deg, #f37bd2 0%, #ff9f7f 100%)',
  },
  third: {
    background: 'linear-gradient(145deg, #9b95c9 0%, #7180d6 100%)',
  },
});

export const rankNumber = style([
  body3,
  {
    width: '2.3rem',
    textAlign: 'center',
    color: semanticVars.color.textMuted,
    flexShrink: 0,
  },
]);

export const profileName = style([
  body3,
  {
    color: semanticVars.color.textPrimary,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
]);

export const placeholderName = style({
  color: semanticVars.color.textMuted,
});

export const nameTone = styleVariants({
  first: {
    background: 'linear-gradient(90deg, #7b6df3 0%, #8be5ff 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  second: {
    background: 'linear-gradient(90deg, #f37bd2 0%, #ff9f7f 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  third: {
    background: 'linear-gradient(90deg, #8f90c8 0%, #6f82d9 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
});

export const rankDivider = style({
  height: '0.8rem',
  margin: '0.5rem 0 0',
  borderTop: `0.1rem dashed ${semanticVars.border.subtle}`,
});

export const listCaption = style([
  body4,
  {
    margin: '4rem 0 0',
    color: semanticVars.color.textSecondary,
    textAlign: 'center',
    lineHeight: 1.55,
  },
]);

export const ctaButton = style([
  subtitle2,
  {
    width: '100%',
    margin: '3rem 0 2rem 0',
    padding: '1.9rem 2rem',
    borderRadius: '2rem',
    background: semanticVars.gradient.brandPrimary,
    color: semanticVars.color.textInverse,
  },
]);

export const emptyPanel = style({
  display: 'grid',
  placeItems: 'center',
  minHeight: '30rem',
  padding: '9rem 2.4rem 2rem',
});

export const emptyCopy = style([
  body4,
  {
    margin: 0,
    color: semanticVars.color.textMuted,
    textAlign: 'center',
    whiteSpace: 'pre-line',
    lineHeight: 1.5,
  },
]);

export const helpOverlay = style({
  position: 'absolute',
  inset: 0,
  zIndex: 20,
  display: 'grid',
  alignItems: 'center',
  justifyItems: 'center',
});

export const helpBackdrop = style({
  position: 'absolute',
  inset: 0,
  background: 'rgba(0, 0, 0, 0.58)',
});

export const helpContent = style({
  position: 'relative',
  zIndex: 1,
  width: 'min(100%, 34rem)',
  display: 'grid',
  justifyItems: 'center',
  gap: '2rem',
  padding: '3.2rem 2.4rem 2.8rem',
  textAlign: 'center',
});

export const guideArt = style({
  width: '22rem',
  height: '18rem',
  overflow: 'visible',
});

export const helpCopy = style({
  display: 'grid',
  gap: '0.8rem',
});

export const helpTitle = style([
  title3,
  {
    margin: 0,
    color: semanticVars.color.textInverse,
  },
]);

export const helpDescription = style([
  body1,
  {
    margin: 0,
    color: semanticVars.color.textInverse,
  },
]);

export const helpButton = style([
  subtitle2,
  {
    minWidth: '12rem',
    padding: '1.6rem 2.4rem',
    borderRadius: vars.radius.md,
    background: semanticVars.gradient.brandPrimary,
    color: semanticVars.color.textInverse,
  },
]);
