import { globalStyle } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';
import { semanticVars } from '../../styles/semantic-tokens.css';
import { vars } from '../../styles/tokens.css';

export const iconButtonRecipe = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: vars.radius.sm,
    border: '1px solid transparent',
    transition: 'transform 120ms ease, background 120ms ease, color 120ms ease',
  },
  variants: {
    tone: {
      plain: {
        background: 'transparent',
        color: semanticVars.color.textPrimary,
      },
      subtle: {
        background: 'rgba(255, 255, 255, 0.82)',
        color: semanticVars.color.textPrimary,
        boxShadow: '0 10px 24px rgba(117, 100, 194, 0.08)',
      },
      accent: {
        background: semanticVars.color.accentPrimary,
        color: semanticVars.color.textInverse,
        boxShadow: '0 14px 26px rgba(101, 54, 248, 0.18)',
      },
      question: {
        borderRadius: vars.radius.round,
        background: '#161718',
        color: semanticVars.color.textInverse,
      },
      inverted: {
        background: 'transparent',
        color: semanticVars.color.textInverse,
      },
    },
    size: {
      md: {
        width: '44px',
        height: '44px',
      },
      lg: {
        width: '48px',
        height: '48px',
      },
      camera: {
        width: '52px',
        height: '52px',
        borderRadius: '18px',
      },
      book: {
        width: '42px',
        height: '42px',
      },
    },
  },
  defaultVariants: {
    tone: 'plain',
    size: 'md',
  },
});

globalStyle(`${iconButtonRecipe.classNames.base} > svg`, {
  width: '24px',
  height: '24px',
});
