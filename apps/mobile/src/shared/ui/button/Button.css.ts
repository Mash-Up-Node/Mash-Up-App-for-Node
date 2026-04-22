import { recipe } from '@vanilla-extract/recipes';
import { semanticVars } from '../../styles/semantic-tokens.css';
import { vars } from '../../styles/tokens.css';

export const buttonRecipe = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    borderRadius: vars.radius.lg,
    border: '1px solid transparent',
    fontWeight: 800,
    letterSpacing: '-0.04em',
    textAlign: 'center',
    transition: 'transform 120ms ease, box-shadow 120ms ease, background 120ms ease',
    selectors: {
      '&:disabled': {
        opacity: 0.48,
        cursor: 'not-allowed',
      },
    },
  },
  variants: {
    tone: {
      primary: {
        background: 'linear-gradient(135deg, #9879ff 0%, #53bdfa 100%)',
        color: semanticVars.color.textInverse,
        boxShadow: '0 14px 30px rgba(103, 84, 215, 0.22)',
      },
      gradient: {
        background: 'linear-gradient(90deg, #af90ff 0%, #53bdfa 100%)',
        color: semanticVars.color.textInverse,
        boxShadow: '0 12px 28px rgba(114, 112, 209, 0.18)',
      },
      secondary: {
        borderColor: 'rgba(105, 116, 143, 0.18)',
        background: 'rgba(255, 255, 255, 0.92)',
        color: semanticVars.color.textPrimary,
        boxShadow: '0 8px 20px rgba(120, 130, 165, 0.06)',
      },
      subtle: {
        background: semanticVars.color.badgeSurface,
        color: semanticVars.color.textSecondary,
      },
      outline: {
        borderColor: 'rgba(203, 211, 228, 0.92)',
        background: 'rgba(255, 255, 255, 0.9)',
        color: semanticVars.color.textSecondary,
      },
      softAccent: {
        background: 'rgba(118, 88, 255, 0.12)',
        color: semanticVars.color.accentPrimary,
      },
    },
    size: {
      compact: {
        padding: '12px 14px',
        fontSize: '0.92rem',
      },
      md: {
        padding: '16px 18px',
        fontSize: '0.98rem',
      },
      lg: {
        padding: '18px 20px',
        fontSize: '1rem',
      },
      hero: {
        padding: '18px 18px',
        fontSize: '1.15rem',
        letterSpacing: '-0.06em',
        boxShadow: '0 14px 28px rgba(103, 53, 247, 0.18)',
      },
    },
    fullWidth: {
      true: {
        width: '100%',
      },
      false: {},
    },
  },
  defaultVariants: {
    tone: 'primary',
    size: 'lg',
    fullWidth: true,
  },
});
