import { createGlobalTheme } from '@vanilla-extract/css';

export const vars = createGlobalTheme(':root', {
  color: {
    canvas: '#f7f7fb',
    surface: 'rgba(255, 255, 255, 0.96)',
    surfaceStrong: '#ffffff',
    line: '#e8ebf2',
    ink: '#252b35',
    muted: '#a2abbb',
    mutedStrong: '#6f7788',
    lavender: '#f2edff',
    lavenderStrong: '#e8e0ff',
    accent: '#6637f7',
    accentSoft: '#8c73ff',
    cyan: '#4cbfff',
    success: 'rgba(67, 174, 120, 0.92)',
    error: 'rgba(231, 90, 118, 0.94)',
    info: 'rgba(92, 116, 255, 0.92)',
  },
  shadow: {
    shell: '0 16px 36px rgba(89, 97, 122, 0.08)',
    card: '0 8px 20px rgba(130, 138, 170, 0.05)',
    emphasis: '0 10px 24px rgba(110, 101, 186, 0.06)',
    fab: '0 14px 26px rgba(103, 84, 215, 0.26)',
    toast: '0 18px 34px rgba(60, 70, 104, 0.18)',
  },
  radius: {
    sm: '14px',
    md: '18px',
    lg: '24px',
    xl: '28px',
    xxl: '30px',
    round: '999px',
  },
  font: {
    body: '"Pretendard", "Pretendard Variable", "SUIT", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif',
  },
});
