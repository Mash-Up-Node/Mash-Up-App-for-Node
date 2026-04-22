import { globalStyle } from '@vanilla-extract/css';
import { semanticVars } from './semantic-tokens.css';

globalStyle('html, body, #root', {
  margin: 0,
  minHeight: '100%',
});

globalStyle('html', {
  fontSize: '62.5%',
});

globalStyle('body', {
  minHeight: '100vh',
  color: semanticVars.color.textPrimary,
  background: semanticVars.color.pageBackground,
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
  letterSpacing: semanticVars.font.letterTight,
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
