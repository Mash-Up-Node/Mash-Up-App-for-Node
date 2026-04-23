import { style, styleVariants } from '@vanilla-extract/css';
import { body4, caption1, caption3, subtitle1 } from '../../shared/styles/typography.css';
import { vars } from '../../shared/styles/tokens.css';

export const card = style({
  position: 'relative',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  minHeight: '28.2rem',
  padding: '1.6rem 1.6rem 2rem',
  borderRadius: '2rem',
  color: vars.color.white,
  textAlign: 'center',
});

export const cardTone = styleVariants({
  violet: {
    background: 'linear-gradient(180deg, #7c6bf1 0%, #7767ef 100%)',
  },
  crimson: {
    background: 'linear-gradient(180deg, #e13058 0%, #df3b5f 100%)',
  },
  gold: {
    background: 'linear-gradient(180deg, #ffd25a 0%, #ffcf4a 100%)',
  },
  teal: {
    background: 'linear-gradient(180deg, #2f9f92 0%, #2b9e94 100%)',
  },
  green: {
    background: 'linear-gradient(180deg, #5cb356 0%, #60b84f 100%)',
  },
  blue: {
    background: 'linear-gradient(180deg, #5c84ea 0%, #5a7fe3 100%)',
  },
});

export const head = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  gap: '1.2rem',
});

export const cornerLabel = style([
  caption1,
  {
    color: 'rgba(255, 255, 255, 0.92)',
  },
]);

export const mascotWrap = style({
  display: 'grid',
  placeItems: 'center',
  width: '100%',
  marginTop: '1rem',
  minHeight: '10.8rem',
});

export const mascotArt = style({
  width: '16.6rem',
  height: '10.6rem',
});

export const nickname = style([
  subtitle1,
  {
    marginTop: '0.8rem',
    color: vars.color.white,
  },
]);

export const chips = style({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: '0.8rem',
  width: '100%',
  marginTop: '1.6rem',
});

export const chip = style([
  body4,
  {
    minHeight: '2.8rem',
    padding: '0.6rem 1.6rem',
    borderRadius: vars.radius.round,
    color: 'rgba(255, 255, 255, 0.86)',
  },
]);

export const chipTone = styleVariants({
  violet: {
    background: 'rgba(98, 76, 222, 0.68)',
  },
  crimson: {
    background: 'rgba(184, 20, 66, 0.26)',
  },
  gold: {
    background: 'rgba(255, 186, 20, 0.36)',
  },
  teal: {
    background: 'rgba(0, 128, 118, 0.26)',
  },
  green: {
    background: 'rgba(40, 148, 28, 0.28)',
  },
  blue: {
    background: 'rgba(74, 111, 236, 0.32)',
  },
});

export const compact = style({
  minHeight: '22rem',
  paddingTop: '1.8rem',
  paddingBottom: '2.4rem',
});

export const compactArt = style({
  width: '14.4rem',
  height: '9.2rem',
});

export const emptyChip = style([
  caption3,
  {
    color: 'rgba(255, 255, 255, 0.76)',
  },
]);
