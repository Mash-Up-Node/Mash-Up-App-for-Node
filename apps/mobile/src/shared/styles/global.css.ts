import { globalStyle } from '@vanilla-extract/css';
import { semanticVars } from './semantic-tokens.css';

globalStyle('html, body, #root', {
  margin: 0,
  minHeight: '100%',
});

globalStyle('body', {
  minHeight: '100vh',
  color: semanticVars.color.textPrimary,
  background: [
    `radial-gradient(circle at 0% 0%, rgba(157, 124, 255, 0.08), transparent 22%)`,
    `radial-gradient(circle at 100% 20%, rgba(89, 201, 255, 0.07), transparent 20%)`,
    semanticVars.color.pageBackground,
  ].join(', '),
  lineHeight: 1.5,
  fontWeight: 400,
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale',
  textRendering: 'optimizeLegibility',
});

globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
});

globalStyle('body, button, input, textarea', {
  fontFamily: semanticVars.font.body,
});

globalStyle('button, input, textarea', {
  border: 0,
});

globalStyle('button', {
  background: 'none',
  color: 'inherit',
  cursor: 'pointer',
});

globalStyle('input, textarea', {
  width: '100%',
  background: 'transparent',
  outline: 'none',
});

globalStyle('textarea', {
  resize: 'none',
});
