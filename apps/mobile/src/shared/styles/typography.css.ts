import { style } from '@vanilla-extract/css';
import { semanticVars } from './semantic-tokens.css';
import { vars } from './tokens.css';

const createTextStyle = (fontSize: string, fontWeight: string) =>
  style({
    fontFamily: semanticVars.font.body,
    fontSize,
    fontWeight,
    lineHeight: semanticVars.font.lineAuto,
    letterSpacing: semanticVars.font.letterTight,
  });

export const header1 = createTextStyle(vars.font.sizeHeader1, vars.font.weightBold);
export const header2 = createTextStyle(vars.font.sizeHeader2, vars.font.weightBold);

export const title1 = createTextStyle(vars.font.sizeTitle1, vars.font.weightSemibold);
export const title2 = createTextStyle(vars.font.sizeTitle2, vars.font.weightMedium);
export const title3 = createTextStyle(vars.font.sizeTitle3, vars.font.weightBold);

export const subtitle1 = createTextStyle(vars.font.sizeSubtitle1, vars.font.weightBold);
export const subtitle2 = createTextStyle(vars.font.sizeSubtitle2, vars.font.weightSemibold);
export const subtitle3 = createTextStyle(vars.font.sizeSubtitle3, vars.font.weightBold);

export const body1 = createTextStyle(vars.font.sizeBody1, vars.font.weightMedium);
export const body2 = createTextStyle(vars.font.sizeBody2, vars.font.weightRegular);
export const body3 = createTextStyle(vars.font.sizeBody3, vars.font.weightBold);
export const body4 = createTextStyle(vars.font.sizeBody4, vars.font.weightMedium);
export const body5 = createTextStyle(vars.font.sizeBody5, vars.font.weightRegular);

export const caption1 = createTextStyle(vars.font.sizeCaption1, vars.font.weightMedium);
export const caption2 = createTextStyle(vars.font.sizeCaption2, vars.font.weightMedium);
export const caption3 = createTextStyle(vars.font.sizeCaption3, vars.font.weightRegular);
