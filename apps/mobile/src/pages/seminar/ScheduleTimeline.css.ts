import { style } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import { surfaceCard } from '../../shared/ui/surface/surface.css';

export const root = style({
  paddingTop: '26px',
});

export const monthSection = style({});

export const monthSectionSpacing = style({
  selectors: {
    '& + &': {
      marginTop: '44px',
    },
  },
});

export const monthTitle = style({
  margin: '0 0 22px',
  fontSize: '1.7rem',
  letterSpacing: '-0.06em',
  wordBreak: 'keep-all',
});

export const list = style({
  display: 'grid',
  gap: '22px',
});

export const row = style({
  display: 'grid',
  gridTemplateColumns: '60px 1fr',
  gap: '16px',
  alignItems: 'start',
});

export const date = style({
  paddingTop: '24px',
  textAlign: 'center',
});

export const day = style({
  display: 'block',
  fontSize: '1.4rem',
  lineHeight: 1,
  letterSpacing: '-0.05em',
});

export const weekday = style({
  display: 'block',
  marginTop: '8px',
  color: '#a0a9bb',
  fontSize: '0.95rem',
  fontWeight: 700,
});

export const cardButton = style([
  surfaceCard,
  {
    width: '100%',
    padding: '22px 20px',
    borderRadius: vars.radius.xl,
    textAlign: 'left',
  },
]);

export const title = style({
  margin: 0,
  fontSize: '1.32rem',
  lineHeight: 1.2,
  letterSpacing: '-0.05em',
  wordBreak: 'keep-all',
});

export const meta = style({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  margin: '10px 0 0',
  color: semanticVars.color.textSecondary,
  fontSize: '0.9rem',
});

export const metaIcon = style({
  flex: 'none',
  color: '#c8cfdd',
});
