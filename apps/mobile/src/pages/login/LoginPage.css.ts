import { globalStyle, style, styleVariants } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import { body1, body2, body4, caption1, header1, title1 } from '../../shared/styles/typography.css';

export const root = style({
  position: 'relative',
  zIndex: 1,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: '28px',
  minHeight: '100vh',
  padding: '34px 24px 32px',
  '@media': {
    'screen and (max-width: 480px)': {
      paddingLeft: '24px',
      paddingRight: '24px',
    },
  },
});

export const top = style({
  display: 'grid',
  gap: '18px',
});

export const brandBadge = style([
  caption1,
  {
    width: 'fit-content',
    padding: '10px 14px',
    border: `1px solid rgba(106, 54, 255, 0.12)`,
    borderRadius: vars.radius.round,
    background: 'rgba(255, 255, 255, 0.72)',
    color: semanticVars.color.accentPrimary,
    boxShadow: '0 10px 24px rgba(106, 54, 255, 0.08)',
  },
]);

export const title = style([
  header1,
  {
    margin: 0,
    fontSize: 'clamp(2.6rem, 11vw, 4.5rem)',
    lineHeight: 0.95,
    letterSpacing: '-0.05em',
    wordBreak: 'keep-all',
  },
]);

export const copy = style([
  body1,
  {
    margin: 0,
    maxWidth: '31ch',
    color: semanticVars.color.textSecondary,
  },
]);

export const previewGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '14px',
});

export const previewCard = style({
  position: 'relative',
  overflow: 'hidden',
  padding: '18px',
  border: `1px solid rgba(255, 255, 255, 0.6)`,
  borderRadius: '28px',
  color: semanticVars.color.textInverse,
  boxShadow: '0 18px 32px rgba(110, 101, 186, 0.16)',
  selectors: {
    '&::after': {
      content: '""',
      position: 'absolute',
      inset: 'auto -26px -26px auto',
      width: '120px',
      height: '120px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.12)',
    },
  },
});

export const previewTone = styleVariants({
  primary: {
    background: 'linear-gradient(145deg, #885fff 0%, #5ea0ff 100%)',
  },
  secondary: {
    background: 'linear-gradient(145deg, #272d38 0%, #4a5672 100%)',
  },
});

export const previewEyebrow = style({
  position: 'relative',
  zIndex: 1,
  display: 'block',
  fontSize: vars.font.sizeCaption1,
  fontWeight: vars.font.weightMedium,
  opacity: 0.8,
});

export const previewValue = style([
  title1,
  {
    position: 'relative',
    zIndex: 1,
    display: 'block',
    marginTop: '14px',
    fontSize: '2rem',
    lineHeight: 1,
  },
]);

export const previewMeta = style([
  caption1,
  {
    position: 'relative',
    zIndex: 1,
    margin: '12px 0 0',
    opacity: 0.88,
  },
]);

export const panel = style({
  padding: '24px',
  border: `1px solid rgba(255, 255, 255, 0.82)`,
  borderRadius: '32px',
  background: 'rgba(255, 255, 255, 0.82)',
  backdropFilter: 'blur(16px)',
  boxShadow: '0 18px 40px rgba(110, 101, 186, 0.12)',
});

export const panelHead = style({});

export const panelTitle = style([
  title1,
  {
    margin: 0,
    fontSize: '1.45rem',
    letterSpacing: '-0.06em',
  },
]);

export const panelCopy = style([
  body2,
  {
    margin: '8px 0 0',
    color: semanticVars.color.textSecondary,
  },
]);

export const field = style({
  display: 'grid',
  gap: '10px',
  marginTop: '18px',
});

export const fieldLabel = style([
  body4,
  {
    color: semanticVars.color.textSecondary,
    fontWeight: vars.font.weightBold,
  },
]);

export const input = style({
  padding: '16px 18px',
  border: `1px solid ${semanticVars.border.subtle}`,
  borderRadius: vars.radius.md,
  background: semanticVars.color.fieldSurface,
  color: semanticVars.color.textPrimary,
  boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.66)',
});

globalStyle(`${input}::placeholder`, {
  color: '#b4bccb',
});
