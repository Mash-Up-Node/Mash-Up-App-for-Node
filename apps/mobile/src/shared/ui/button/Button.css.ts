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
    fontFamily: semanticVars.font.body,
    lineHeight: semanticVars.font.lineAuto,
    letterSpacing: semanticVars.font.letterTight,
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
        background: semanticVars.gradient.brandPrimary,
        color: semanticVars.color.textInverse,
        boxShadow: semanticVars.shadow.emphasis,
      },
      gradient: {
        background: semanticVars.gradient.brandPrimary,
        color: semanticVars.color.textInverse,
        boxShadow: semanticVars.shadow.emphasis,
      },
      secondary: {
        borderColor: semanticVars.border.subtle,
        background: semanticVars.color.cardSurface,
        color: semanticVars.color.textPrimary,
        boxShadow: semanticVars.shadow.card,
      },
      subtle: {
        background: semanticVars.color.badgeSurface,
        color: semanticVars.color.textSecondary,
      },
      outline: {
        borderColor: semanticVars.border.subtle,
        background: semanticVars.color.cardSurface,
        color: semanticVars.color.textSecondary,
      },
      softAccent: {
        background: semanticVars.color.accentSurface,
        color: semanticVars.color.accentPrimary,
      },
    },
    size: {
      compact: {
        padding: '12px 14px',
        fontSize: vars.font.sizeBody4,
        fontWeight: vars.font.weightMedium,
      },
      md: {
        padding: '16px 18px',
        fontSize: vars.font.sizeBody1,
        fontWeight: vars.font.weightMedium,
      },
      lg: {
        padding: '18px 20px',
        fontSize: vars.font.sizeBody1,
        fontWeight: vars.font.weightMedium,
      },
      hero: {
        padding: '18px 18px',
        fontSize: vars.font.sizeSubtitle1,
        fontWeight: vars.font.weightBold,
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
