import { globalStyle, style } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import { subScreen } from '../../shared/ui/layout/PageLayout.css';

export const root = style([
  subScreen,
  {
    minHeight: '100vh',
    paddingTop: '24px',
  },
]);

export const emptyState = style({
  display: 'grid',
  alignContent: 'space-between',
  minHeight: 'calc(100vh - 96px)',
  padding: '12px 0 18px',
});

export const emptyTitle = style({
  maxWidth: '5ch',
  margin: '10px 0 0',
  fontSize: 'clamp(2.45rem, 10.2vw, 3.7rem)',
  lineHeight: 1.02,
  letterSpacing: '-0.09em',
  wordBreak: 'keep-all',
});

export const emptyArt = style({
  width: 'min(100%, 330px)',
  margin: '0 auto',
  opacity: 0.84,
});

export const emptyCopy = style({
  margin: '0 auto 38px',
  maxWidth: '8ch',
  textAlign: 'center',
  fontSize: '1.4rem',
  fontWeight: 800,
  lineHeight: 1.2,
  letterSpacing: '-0.06em',
  wordBreak: 'keep-all',
});

export const content = style({
  display: 'grid',
  gap: '24px',
  paddingTop: '24px',
});

export const headingTitle = style({
  margin: 0,
  fontSize: '1.72rem',
  lineHeight: 1.12,
  letterSpacing: '-0.07em',
  wordBreak: 'keep-all',
});

export const headingCopy = style({
  margin: '10px 0 0',
  color: semanticVars.color.textSecondary,
});

export const personList = style({
  display: 'grid',
  gap: '18px',
});

export const card = style({
  display: 'grid',
  gap: '18px',
  padding: '22px',
  border: `1px solid rgba(228, 233, 245, 0.96)`,
  borderRadius: '30px',
  background: 'rgba(255, 255, 255, 0.94)',
  boxShadow: '0 10px 24px rgba(110, 101, 186, 0.06)',
});

export const cardHead = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
});

export const badge = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: '8px 14px',
  borderRadius: vars.radius.round,
  background: 'rgba(255, 110, 159, 0.12)',
  color: semanticVars.color.pink,
  fontWeight: 800,
});

export const platform = style({
  color: semanticVars.color.textSecondary,
  fontWeight: 700,
});

export const cardCopy = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
});

export const personName = style({
  fontSize: '1.24rem',
  letterSpacing: '-0.06em',
  wordBreak: 'keep-all',
});

export const date = style({
  color: semanticVars.color.textSecondary,
  fontSize: '0.92rem',
  fontWeight: 700,
});

export const messageField = style({
  display: 'grid',
  gap: '10px',
});

export const fieldLabel = style({
  color: semanticVars.color.textSecondary,
  fontSize: '0.95rem',
  fontWeight: 700,
});

export const textarea = style({
  padding: '16px 18px',
  border: `1px solid ${semanticVars.border.subtle}`,
  borderRadius: vars.radius.lg,
  background: semanticVars.color.fieldSurface,
  color: semanticVars.color.textPrimary,
  fontSize: '0.95rem',
  lineHeight: 1.45,
});

globalStyle(`${textarea}::placeholder`, {
  color: '#b4bccb',
});
