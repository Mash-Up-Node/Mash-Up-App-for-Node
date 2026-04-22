import { style } from '@vanilla-extract/css';
import { vars } from '../../styles/tokens.css';
import { semanticVars } from '../../styles/semantic-tokens.css';

export const surfaceCard = style({
  border: `1px solid ${semanticVars.border.surface}`,
  background: semanticVars.color.cardSurface,
  boxShadow: semanticVars.shadow.card,
});

export const surfaceCardStrong = style([
  surfaceCard,
  {
    background: semanticVars.color.cardSurfaceStrong,
    border: `1px solid ${semanticVars.border.surfaceStrong}`,
  },
]);

export const roundedCard = style({
  borderRadius: vars.radius.xl,
});
