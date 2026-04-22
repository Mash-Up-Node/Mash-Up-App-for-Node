import { style } from '@vanilla-extract/css';

export const screen = style({
  position: 'relative',
  zIndex: 1,
  padding: '32px 24px 136px',
  '@media': {
    'screen and (max-width: 480px)': {
      paddingLeft: '24px',
      paddingRight: '24px',
    },
  },
});

export const subScreen = style([
  screen,
  {
    paddingBottom: '44px',
  },
]);

export const pageHeader = style({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: '16px',
});

export const subPageHeader = style({
  display: 'grid',
  gridTemplateColumns: 'auto 1fr auto',
  alignItems: 'center',
  gap: '12px',
  marginBottom: '22px',
});

export const centeredSubPageHeader = style({
  textAlign: 'center',
});

export const subPageTitle = style({
  fontSize: '1.02rem',
  fontWeight: 800,
  letterSpacing: '-0.04em',
});

export const subPageSpacer = style({
  width: '44px',
  height: '44px',
});
