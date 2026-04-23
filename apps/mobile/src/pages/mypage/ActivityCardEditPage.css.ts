import { style } from '@vanilla-extract/css';
import { body1, body3 } from '../../shared/styles/typography.css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import {
  subPageHeader,
  subPageSpacer,
  subPageTitle,
  subScreen,
} from '../../shared/ui/layout/PageLayout.css';

export const root = style([
  subScreen,
  {
    display: 'flex',
    flexDirection: 'column',
    minHeight: 'calc(100vh - 1rem)',
  },
]);

export const header = style([subPageHeader]);
export const title = style([subPageTitle]);
export const spacer = style([subPageSpacer]);

export const rows = style({
  display: 'grid',
  marginTop: '1.4rem',
  borderTop: `0.1rem solid ${semanticVars.border.subtle}`,
});

export const row = style({
  display: 'grid',
  gridTemplateColumns: '9.8rem 1fr',
  alignItems: 'center',
  minHeight: '5.8rem',
  width: '100%',
  padding: 0,
  border: 0,
  borderBottom: `0.1rem solid ${semanticVars.border.subtle}`,
  background: 'transparent',
  textAlign: 'left',
});

export const rowLabel = style([
  body3,
  {
    color: semanticVars.color.textPrimary,
  },
]);

export const rowValue = style([
  body1,
  {
    textAlign: 'left',
    color: semanticVars.color.accentPrimary,
  },
]);

export const rowValueMuted = style({
  color: semanticVars.color.textMuted,
});

export const action = style({
  marginTop: 'auto',
  paddingTop: '3.2rem',
  paddingBottom: 'calc(2.4rem + env(safe-area-inset-bottom))',
});

export const saveDisabled = style({
  background: vars.color.brand300,
  boxShadow: 'none',
});
