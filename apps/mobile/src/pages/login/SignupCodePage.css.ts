import { globalStyle, style, styleVariants } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import {
  body4,
  caption2,
  subtitle2,
  title1,
} from '../../shared/styles/typography.css';

export const root = style({
  position: 'relative',
  zIndex: 1,
  display: 'flex',
  minHeight: '100vh',
  flexDirection: 'column',
  padding: '5.6rem 1.6rem calc(1.6rem + env(safe-area-inset-bottom))',
});

export const header = style({
  position: 'absolute',
  top: 'calc(2.8rem + env(safe-area-inset-top))',
  right: '1.6rem',
  left: '1.6rem',
  display: 'grid',
  gridTemplateColumns: '4rem 1fr 4rem',
  alignItems: 'center',
});

export const headerButton = style({
  display: 'inline-flex',
  width: '4rem',
  height: '4rem',
  alignItems: 'center',
  justifyContent: 'center',
  color: semanticVars.color.textPrimary,
});

export const closeButton = style([
  headerButton,
  {
    fontSize: '3.2rem',
    fontWeight: vars.font.weightRegular,
    lineHeight: 1,
  },
]);

export const headerIcon = style({
  width: '2.4rem',
  height: '2.4rem',
});

export const headerTitle = style([
  body4,
  {
    margin: 0,
    color: semanticVars.color.textPrimary,
    textAlign: 'center',
    fontWeight: vars.font.weightBold,
  },
]);

export const content = style({
  display: 'grid',
  gap: '2.4rem',
  paddingTop: '5.6rem',
});

export const title = style([
  title1,
  {
    margin: 0,
    color: semanticVars.color.textPrimary,
    lineHeight: 1.25,
    letterSpacing: '-0.04em',
  },
]);

export const field = style({
  position: 'relative',
  display: 'grid',
  gap: '0.8rem',
});

const inputBase = style([
  subtitle2,
  {
    width: '100%',
    height: '8.2rem',
    padding: '2.4rem 1.8rem 1.3rem',
    border: `0.1rem solid ${semanticVars.border.accent}`,
    borderRadius: '1.2rem',
    background: semanticVars.color.cardSurface,
    color: semanticVars.color.textPrimary,
    boxShadow: '0 1rem 2.8rem rgba(106, 54, 255, 0.1)',
    caretColor: semanticVars.color.accentPrimary,
  },
]);

export const inputTone = styleVariants({
  default: {},
  error: {
    borderColor: semanticVars.color.error,
    boxShadow: '0 1rem 2.8rem rgba(221, 72, 99, 0.08)',
  },
});

export const input = [inputBase, inputTone.default].join(' ');
export const inputError = [inputBase, inputTone.error].join(' ');

export const fieldLabel = style([
  caption2,
  {
    position: 'absolute',
    zIndex: 1,
    margin: '1.6rem 0 0 1.8rem',
    color: semanticVars.color.textTertiary,
  },
]);

export const errorMessage = style([
  caption2,
  {
    margin: '0 0 0 0.4rem',
    color: semanticVars.color.error,
  },
]);

export const footer = style({
  display: 'grid',
  gap: '1.8rem',
  marginTop: 'auto',
});

export const logoutButton = style([
  body4,
  {
    width: '100%',
    padding: '0.8rem',
    color: semanticVars.color.textTertiary,
    textAlign: 'center',
  },
]);

globalStyle(`${inputBase}::placeholder`, {
  color: 'transparent',
});
