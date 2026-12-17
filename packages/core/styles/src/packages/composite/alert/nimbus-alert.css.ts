import {
  globalStyle,
  style as vanillaStyle,
  styleVariants,
} from "@vanilla-extract/css";

import { varsThemeBase } from "../../../themes";
import { inNorteUi } from "../../../themes/inNorteUi";

const alertVars = varsThemeBase.components.alert;

const base = vanillaStyle({
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "flex-start",
  position: "relative",
  width: "100%",
  borderStyle: "solid",
  borderWidth: alertVars.borderWidth,
  borderRadius: alertVars.borderRadius,
  // Forced-colors mode drops the background and the Norte UI themes have no
  // border, so an outline keeps the edge of the Alert visible there.
  "@media": {
    "(forced-colors: active)": {
      selectors: {
        [inNorteUi("&")]: { outline: "1px solid CanvasText" },
      },
    },
  },
});

export const appearance = styleVariants({
  primary: [
    base,
    {
      backgroundColor: alertVars.primary.background,
      borderColor: varsThemeBase.colors.primary.surfaceHighlight,
      color: varsThemeBase.colors.primary.textLow,
    },
  ],
  success: [
    base,
    {
      backgroundColor: alertVars.success.background,
      borderColor: varsThemeBase.colors.success.surfaceHighlight,
      color: varsThemeBase.colors.success.textLow,
    },
  ],
  warning: [
    base,
    {
      backgroundColor: alertVars.warning.background,
      borderColor: varsThemeBase.colors.warning.surfaceHighlight,
      color: varsThemeBase.colors.warning.textLow,
    },
  ],
  danger: [
    base,
    {
      backgroundColor: alertVars.danger.background,
      borderColor: varsThemeBase.colors.danger.surfaceHighlight,
      color: varsThemeBase.colors.danger.textLow,
    },
  ],
  neutral: [
    base,
    {
      backgroundColor: alertVars.neutral.background,
      borderColor: varsThemeBase.colors.neutral.surfaceHighlight,
      color: varsThemeBase.colors.neutral.textLow,
    },
  ],
});

export const container = vanillaStyle({
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "flex-start",
  paddingTop: alertVars.padding,
  paddingBottom: alertVars.padding,
  paddingLeft: alertVars.padding,
  paddingRight: alertVars.padding,
  boxSizing: "border-box",
  flex: 1,
  gap: alertVars.gap,
});

export const container__body = vanillaStyle({
  display: "flex",
  flexDirection: "column",
  flex: 1,
  gap: alertVars.body.gap,
});

export const container__content = vanillaStyle({
  display: "flex",
  flexDirection: "column",
  gap: alertVars.content.gap,
  lineHeight: alertVars.content.lineHeight,
  fontSize: alertVars.content.fontSize,
  fontFamily: varsThemeBase.fontFamily.sans,
});

const container__close = vanillaStyle({
  appearance: "none",
  background: "transparent",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: alertVars.close.padding,
  borderStyle: "solid",
  borderColor: "transparent",
  borderWidth: varsThemeBase.shape.border.width[1],
  // The button sits in the corner of the Alert, so it takes the same radius.
  borderRadius: alertVars.borderRadius,
  transition: `all ${varsThemeBase.motion.speed.base}`,
  ":focus": {
    boxShadow: varsThemeBase.utils.focus,
  },
});

export const container__close_appearance = styleVariants({
  primary: [
    container__close,
    {
      ":hover": {
        backgroundColor: varsThemeBase.colors.primary.surfaceHighlight,
      },

      ":active": {
        backgroundColor: varsThemeBase.colors.primary.interactivePressed,
      },
    },
  ],
  success: [
    container__close,
    {
      ":hover": {
        backgroundColor: varsThemeBase.colors.success.surfaceHighlight,
      },

      ":active": {
        backgroundColor: varsThemeBase.colors.success.interactivePressed,
      },
    },
  ],
  warning: [
    container__close,
    {
      ":hover": {
        backgroundColor: varsThemeBase.colors.warning.surfaceHighlight,
      },

      ":active": {
        backgroundColor: varsThemeBase.colors.warning.interactivePressed,
      },
    },
  ],
  danger: [
    container__close,
    {
      ":hover": {
        backgroundColor: varsThemeBase.colors.danger.surfaceHighlight,
      },

      ":active": {
        backgroundColor: varsThemeBase.colors.danger.interactivePressed,
      },
    },
  ],
  neutral: [
    container__close,
    {
      ":hover": {
        backgroundColor: alertVars.close.neutral.hoverBackground,
      },

      ":active": {
        backgroundColor: varsThemeBase.colors.neutral.interactivePressed,
      },
    },
  ],
});

// Alert renders its title as an h6 Title directly in the body. This rule only
// matches under a Norte UI theme (see inNorteUi for nested themes), where its
// selector weight lets the theme set the size, line height and weight over
// the Title defaults. In base, dark, next and next-dark it declares nothing,
// so the title keeps the Title styles it had.
globalStyle(inNorteUi(`${container__body} > h6`), {
  fontSize: alertVars.title.fontSize,
  lineHeight: alertVars.title.lineHeight,
  fontWeight: alertVars.title.fontWeight,
  // A title without spaces (a URL, an id) wraps instead of overflowing.
  overflowWrap: "anywhere",
});

// In the Norte UI themes the icon sits in a row with the title, and the content
// starts below at the left edge of the Alert. The markup is the same in every
// theme: the container becomes a grid and the body gives its box up, so the
// title and the content are placed next to the icon. Without a title the icon
// stays in its own column beside the content.
globalStyle(inNorteUi(`${container}:has(> ${container__body} > h6)`), {
  display: "grid",
  gridTemplateColumns: "auto minmax(0, 1fr)",
  alignItems: "center",
  columnGap: alertVars.title.gap,
  rowGap: alertVars.body.gap,
});

globalStyle(inNorteUi(`${container__body}:has(> h6)`), {
  display: "contents",
});

globalStyle(inNorteUi(`${container__body} > h6 + ${container__content}`), {
  gridColumn: "1 / -1",
});
