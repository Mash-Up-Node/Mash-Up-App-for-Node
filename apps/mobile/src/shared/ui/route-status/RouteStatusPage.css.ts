import { keyframes, style } from '@vanilla-extract/css';
import { semanticVars } from '../../styles/semantic-tokens.css';
import { body4, title3 } from '../../styles/typography.css';

const spin = keyframes({
  to: {
    transform: 'rotate(360deg)',
  },
});

export const root = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100%',
  padding: '10rem 2.4rem 13.6rem',
  background: semanticVars.color.pageBackground,
});

export const spinner = style({
  width: '3.2rem',
  height: '3.2rem',
  border: `0.4rem solid ${semanticVars.color.accentSurfaceStrong}`,
  borderTopColor: semanticVars.color.accentPrimary,
  borderRadius: '50%',
  animation: `${spin} 820ms linear infinite`,
});

export const title = style([
  title3,
  {
    margin: '1.8rem 0 0',
    color: semanticVars.color.textPrimary,
    textAlign: 'center',
  },
]);

export const message = style([
  body4,
  {
    maxWidth: '28rem',
    margin: '1rem 0 0',
    color: semanticVars.color.textSecondary,
    lineHeight: 1.45,
    textAlign: 'center',
  },
]);

export const action = style({
  marginTop: '2.4rem',
});
