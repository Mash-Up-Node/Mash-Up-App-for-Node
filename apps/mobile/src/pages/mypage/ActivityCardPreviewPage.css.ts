import { style } from '@vanilla-extract/css';
import { body2 } from '../../shared/styles/typography.css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import { subPageHeader, subPageSpacer, subPageTitle, subScreen } from '../../shared/ui/layout/PageLayout.css';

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

export const content = style({
  display: 'grid',
  placeItems: 'center',
  flex: 1,
  paddingTop: '4rem',
});

export const card = style({
  width: '100%',
  maxWidth: '29rem',
});

export const actions = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '0.8rem',
  marginTop: '3.2rem',
  paddingBottom: 'calc(2.4rem + env(safe-area-inset-bottom))',
});

export const downloadButton = style({
  background: vars.color.gray800,
  color: semanticVars.color.textInverse,
  boxShadow: 'none',
});

export const editButton = style({
  boxShadow: 'none',
});

export const helper = style([
  body2,
  {
    marginTop: '2rem',
    color: semanticVars.color.textTertiary,
    textAlign: 'center',
  },
]);
