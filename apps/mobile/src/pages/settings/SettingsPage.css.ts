import { style } from '@vanilla-extract/css';
import { body4, caption2, subtitle2 } from '../../shared/styles/typography.css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { subScreen } from '../../shared/ui/layout/PageLayout.css';

export const root = style([
  subScreen,
  {
    paddingTop: '22px',
  },
]);

export const list = style({
  margin: '14px -24px 0',
  borderTop: `1px solid ${semanticVars.border.subtle}`,
});

export const row = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '1.6rem',
  minHeight: '8.8rem',
  padding: '2.2rem 2.4rem',
  borderBottom: `1px solid ${semanticVars.border.subtle}`,
});

export const rowButton = style([
  row,
  {
    width: '100%',
    background: 'transparent',
    textAlign: 'left',
  },
]);

export const rowText = style({
  display: 'grid',
  gap: '0.6rem',
  minWidth: 0,
});

export const rowTitle = style([
  subtitle2,
  {
    color: semanticVars.color.textPrimary,
  },
]);

export const logoutTitle = style([
  subtitle2,
  {
    color: semanticVars.color.error,
  },
]);

export const rowDescription = style([
  caption2,
  {
    color: semanticVars.color.textTertiary,
  },
]);

export const statusText = style([
  body4,
  {
    color: semanticVars.color.textSecondary,
  },
]);
