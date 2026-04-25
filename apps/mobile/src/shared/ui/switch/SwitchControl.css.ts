import { style } from '@vanilla-extract/css';
import { semanticVars } from '../../styles/semantic-tokens.css';
import { vars } from '../../styles/tokens.css';

export const root = style({
  position: 'relative',
  flexShrink: 0,
  width: '5.2rem',
  height: '3.2rem',
  border: 0,
  borderRadius: vars.radius.round,
  transition: 'background 160ms ease, opacity 160ms ease',
  selectors: {
    '&:disabled': {
      opacity: 0.54,
      cursor: 'wait',
    },
  },
});

export const knob = style({
  position: 'absolute',
  top: '0.3rem',
  left: '0.3rem',
  width: '2.6rem',
  height: '2.6rem',
  borderRadius: '50%',
  background: semanticVars.color.cardSurface,
  boxShadow: '0 0.2rem 0.8rem rgba(44, 48, 55, 0.16)',
  transition: 'transform 160ms ease',
});

export const knobChecked = style({
  transform: 'translateX(2rem)',
});

export const unchecked = style({
  background: vars.color.gray200,
});

export const checked = style({
  background: semanticVars.color.accentPrimary,
});
