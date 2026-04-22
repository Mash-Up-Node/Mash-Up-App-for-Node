import { style } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import { body1, body2, body4, subtitle1, title1 } from '../../shared/styles/typography.css';
import { subScreen } from '../../shared/ui/layout/PageLayout.css';

export const root = style([
  subScreen,
  {
    display: 'grid',
    gap: '22px',
    paddingTop: '26px',
  },
]);

export const hero = style({
  display: 'grid',
  gap: '18px',
});

export const title = style([
  title1,
  {
    margin: '8px 0 0',
    fontSize: '2.6rem',
    lineHeight: 1.12,
    letterSpacing: '-0.08em',
    wordBreak: 'keep-all',
  },
]);

export const metaList = style({
  display: 'grid',
  gap: '10px',
});

export const metaItem = style([
  body1,
  {
    display: 'grid',
    gridTemplateColumns: 'auto minmax(0, 1fr)',
    gap: '10px',
    alignItems: 'center',
    color: semanticVars.color.textSecondary,
    lineHeight: 1.25,
  },
]);

export const metaItemAlignStart = style({
  alignItems: 'start',
});

export const metaIconWrap = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '22px',
  height: '22px',
  color: vars.color.gray300,
});

export const metaTextStrong = style([
  body1,
  {
    display: 'block',
    color: semanticVars.color.textPrimary,
    wordBreak: 'keep-all',
  },
]);

export const metaText = style([
  body4,
  {
    margin: '3px 0 0',
    color: semanticVars.color.textMuted,
    lineHeight: 1.35,
  },
]);

export const locationCopy = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) auto',
  gap: '10px',
  alignItems: 'start',
  minWidth: 0,
  '@media': {
    'screen and (max-width: 380px)': {
      gridTemplateColumns: '1fr',
    },
  },
});

export const copyButton = style({
  minWidth: '86px',
  marginTop: '1px',
});

export const mapCard = style({
  overflow: 'hidden',
  borderRadius: '18px',
});

export const mapImage = style({
  display: 'block',
  width: '100%',
  objectFit: 'cover',
});

export const mapFallback = style({
  width: '100%',
});

export const section = style({
  display: 'grid',
  gap: '10px',
});

export const sectionTitle = style([
  subtitle1,
  {
    margin: 0,
    wordBreak: 'keep-all',
  },
]);

export const noticeText = style([
  body2,
  {
    margin: 0,
    color: semanticVars.color.textSecondary,
    lineHeight: 1.55,
    whiteSpace: 'pre-line',
  },
]);

export const agendaList = style({
  display: 'grid',
  gap: '30px',
});

export const agendaGroup = style({
  display: 'grid',
  gap: '16px',
});

export const agendaHead = style({
  display: 'grid',
  gridTemplateColumns: 'auto 1fr',
  gap: '12px',
  alignItems: 'center',
});

export const agendaTimePill = style({
  justifySelf: 'end',
  display: 'inline-flex',
  alignItems: 'center',
  padding: '8px 14px',
  borderRadius: vars.radius.round,
  background: semanticVars.color.accentSurface,
  color: semanticVars.color.accentPrimary,
  fontSize: vars.font.sizeBody4,
  fontWeight: vars.font.weightBold,
});

export const agendaItems = style({
  display: 'grid',
  gap: '14px',
});

export const agendaItem = style({
  display: 'grid',
  gridTemplateColumns: 'auto minmax(0, 1fr)',
  gap: '14px',
  alignItems: 'start',
  paddingBottom: '18px',
  borderBottom: '1px solid rgba(229, 233, 244, 0.94)',
});

export const agendaOrder = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '28px',
  height: '28px',
  borderRadius: '50%',
  background: semanticVars.color.fieldSurface,
  color: semanticVars.color.textMuted,
  fontWeight: vars.font.weightBold,
  fontSize: vars.font.sizeBody4,
});

export const agendaCopy = style({
  display: 'grid',
  gap: '5px',
});

export const agendaTitleRow = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) auto',
  gap: '12px',
  alignItems: 'baseline',
});

export const agendaTitle = style([
  body1,
  {
    fontWeight: vars.font.weightBold,
    wordBreak: 'keep-all',
  },
]);

export const agendaStart = style({
  color: semanticVars.color.textMuted,
  fontWeight: vars.font.weightBold,
  fontSize: vars.font.sizeBody4,
});

export const ctaButton = style({
  marginTop: '8px',
});
