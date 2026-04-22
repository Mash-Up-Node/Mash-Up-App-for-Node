import { style } from '@vanilla-extract/css';
import { semanticVars } from '../../shared/styles/semantic-tokens.css';
import { vars } from '../../shared/styles/tokens.css';
import { subScreen } from '../../shared/ui/layout/PageLayout.css';

export const root = style([
  subScreen,
  {
    display: 'grid',
    gap: '20px',
  },
]);

export const hero = style({
  display: 'grid',
  gap: '18px',
});

export const title = style({
  margin: 0,
  fontSize: 'clamp(2rem, 9.4vw, 3.15rem)',
  lineHeight: 1.06,
  letterSpacing: '-0.08em',
  wordBreak: 'keep-all',
});

export const metaList = style({
  display: 'grid',
  gap: '14px',
});

export const metaItem = style({
  display: 'grid',
  gridTemplateColumns: 'auto 1fr',
  gap: '14px',
  alignItems: 'center',
  color: semanticVars.color.textSecondary,
});

export const metaItemAlignStart = style({
  alignItems: 'start',
});

export const metaTextStrong = style({
  display: 'block',
  color: semanticVars.color.textPrimary,
  fontSize: '1rem',
  letterSpacing: '-0.04em',
});

export const metaText = style({
  margin: '4px 0 0',
  color: semanticVars.color.textTertiary,
});

export const metaIconWrap = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '40px',
  height: '40px',
  borderRadius: vars.radius.sm,
  color: '#c8ceda',
  background: 'rgba(241, 244, 252, 0.9)',
});

export const locationCopy = style({
  display: 'grid',
  gridTemplateColumns: '1fr auto',
  gap: '12px',
  alignItems: 'start',
  minWidth: 0,
  '@media': {
    'screen and (max-width: 480px)': {
      gridTemplateColumns: '1fr',
    },
  },
});

export const mapCard = style({
  overflow: 'hidden',
  border: `1px solid rgba(235, 238, 247, 0.92)`,
  borderRadius: vars.radius.xl,
  background: 'rgba(255, 255, 255, 0.9)',
  boxShadow: '0 8px 20px rgba(120, 130, 165, 0.06)',
});

export const notice = style({
  display: 'grid',
  gap: '10px',
});

export const sectionTitle = style({
  margin: 0,
  fontSize: '1.65rem',
  letterSpacing: '-0.06em',
  wordBreak: 'keep-all',
});

export const noticeText = style({
  margin: 0,
  color: semanticVars.color.textSecondary,
  fontSize: '1rem',
  lineHeight: 1.5,
});

export const agendaList = style({
  display: 'grid',
  gap: '28px',
});

export const agendaGroup = style({
  display: 'grid',
  gap: '16px',
});

export const agendaHead = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
});

export const agendaTimePill = style({
  display: 'inline-flex',
  alignItems: 'center',
  padding: '10px 14px',
  borderRadius: vars.radius.round,
  background: 'rgba(126, 89, 255, 0.1)',
  color: semanticVars.color.accentPrimary,
  fontSize: '0.95rem',
  fontWeight: 800,
});

export const agendaItems = style({
  display: 'grid',
  gap: '14px',
});

export const agendaItem = style({
  display: 'grid',
  gridTemplateColumns: 'auto 1fr',
  gap: '14px',
  alignItems: 'start',
  padding: '0 0 20px',
  borderBottom: '1px solid rgba(229, 233, 244, 0.9)',
});

export const agendaOrder = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '34px',
  height: '34px',
  borderRadius: '50%',
  background: 'rgba(241, 244, 252, 0.94)',
  color: '#98a2b5',
  fontWeight: 800,
});

export const agendaCopy = style({
  display: 'grid',
  gap: '8px',
});

export const agendaTitleRow = style({
  display: 'flex',
  alignItems: 'baseline',
  justifyContent: 'space-between',
  gap: '12px',
});

export const agendaTitle = style({
  fontSize: '1rem',
  letterSpacing: '-0.05em',
  wordBreak: 'keep-all',
});

export const agendaStart = style({
  color: '#b0b8c7',
  fontWeight: 700,
});

export const agendaDescription = style({
  margin: 0,
  color: semanticVars.color.textSecondary,
});
