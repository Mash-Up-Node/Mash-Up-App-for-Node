import { style } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import {
  caption1,
  header1,
  subtitle2,
} from '../../shared/styles/typography.css';

export const root = style({
  position: 'relative',
  zIndex: 1,
  display: 'flex',
  minHeight: '100vh',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: '3.2rem',
  padding: '8.4rem 2rem 3.2rem',
});

export const hero = style({
  display: 'grid',
  justifyItems: 'center',
  gap: '1.6rem',
  textAlign: 'center',
});

export const brandMark = style({
  display: 'inline-flex',
  width: '7.2rem',
  height: '7.2rem',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '2.4rem',
  background: semanticVars.gradient.brandPrimary,
  color: semanticVars.color.textInverse,
  fontSize: '3rem',
  fontWeight: vars.font.weightBold,
  boxShadow: semanticVars.shadow.fab,
});

export const brandLabel = style([
  caption1,
  {
    margin: 0,
    color: semanticVars.color.accentPrimary,
  },
]);

export const title = style([
  header1,
  {
    margin: '1.4rem 0 0',
    color: semanticVars.color.textPrimary,
    fontSize: '3.2rem',
    lineHeight: 1.18,
    letterSpacing: '-0.04em',
    wordBreak: 'keep-all',
  },
]);

export const panel = style({
  display: 'grid',
  gap: '1.4rem',
});

export const naverButton = style([
  subtitle2,
  {
    minHeight: '5.8rem',
    borderRadius: '1.8rem',
    background: '#03C75A',
    color: semanticVars.color.textInverse,
    boxShadow: '0 1.2rem 2.4rem rgba(3, 199, 90, 0.18)',
    selectors: {
      '&:not(:disabled):active': {
        transform: 'translateY(0.1rem) scale(0.99)',
      },
      '&:disabled': {
        background: '#8BDFAF',
      },
    },
  },
]);

export const naverSymbol = style({
  display: 'inline-flex',
  width: '2.2rem',
  height: '2.2rem',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '0.6rem',
  background: semanticVars.color.textInverse,
  color: '#03C75A',
  fontSize: vars.font.sizeSubtitle3,
  fontWeight: vars.font.weightBold,
});
