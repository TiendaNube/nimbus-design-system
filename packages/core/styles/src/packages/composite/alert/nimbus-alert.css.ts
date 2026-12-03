import {
  globalStyle,
  style as vanillaStyle,
  styleVariants,
} from "@vanilla-extract/css";

import { varsThemeBase } from "../../../themes";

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

// Row with the icon next to the title. Alert only renders it in the Norte UI
// themes, where the content sits below at the full width.
export const container__title = vanillaStyle({
  display: "flex",
  alignItems: "center",
  gap: varsThemeBase.spacing[2],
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
  borderRadius: varsThemeBase.shape.border.radius[2],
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
        backgroundColor: varsThemeBase.colors.neutral.surfaceHighlight,
      },

      ":active": {
        backgroundColor: varsThemeBase.colors.neutral.interactivePressed,
      },
    },
  ],
});

// Alert renders its title as an h6 Title, directly in the body or inside the
// title row. The extra selector weight lets the theme set its size, line
// height and weight over the Title defaults.
globalStyle(`${container__body} > h6, ${container__title} > h6`, {
  fontSize: alertVars.title.fontSize,
  lineHeight: alertVars.title.lineHeight,
  fontWeight: alertVars.title.fontWeight,
});
