import { style, styleVariants } from "@vanilla-extract/css";
import { varsThemeBase } from "../../../themes";

// Same radius as the medium Button in every theme: 8px, and 6px in Norte UI.
const { radius } = varsThemeBase.components.button.medium;

const baseButton = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  height: varsThemeBase.components.splitButton.height,
  textDecoration: "none",
  cursor: "pointer",
  boxSizing: "border-box",
  padding: varsThemeBase.components.splitButton.primary.padding,
  gap: varsThemeBase.spacing[1],
  fontWeight: varsThemeBase.fontWeight.medium,
  lineHeight: varsThemeBase.lineWeight.body.base,
  fontSize: varsThemeBase.fontSize.body.base,
  fontFamily: varsThemeBase.fontFamily.sans,
  borderWidth: varsThemeBase.shape.border.width[1],
  borderStyle: "solid",
  transition: `background-color ${varsThemeBase.motion.speed.fast} ease`,
  ":disabled": {
    color: varsThemeBase.components.splitButton.disabled.color,
    cursor: "default",
  },
  ":focus-visible": {
    boxShadow: varsThemeBase.components.splitButton.focus.boxShadow,
    outline: "none",
    // Keeps an outer focus ring above the other button of the pair.
    position: "relative",
    zIndex: 1,
  },
});

const basePrimary = style([
  baseButton,
  {
    width: "fit-content",
    borderTopLeftRadius: radius,
    borderBottomLeftRadius: radius,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
  },
]);

const baseSecondary = style([
  baseButton,
  {
    width: "2rem",
    minWidth: "2rem",
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    borderTopRightRadius: radius,
    borderBottomRightRadius: radius,
    padding: varsThemeBase.components.splitButton.secondary.padding,
  },
]);

const createAppearanceStyles = () => ({
  background: varsThemeBase.colors.primary.interactive,
  borderColor: varsThemeBase.colors.primary.interactive,
  color: varsThemeBase.colors.neutral.background,
  ":hover": {
    background: varsThemeBase.colors.primary.interactiveHover,
    borderColor: varsThemeBase.colors.primary.interactiveHover,
  },
  ":active": {
    background: varsThemeBase.colors.primary.interactivePressed,
    borderColor: varsThemeBase.colors.primary.interactivePressed,
  },
  ":disabled": {
    background: varsThemeBase.components.splitButton.disabled.background,
    borderColor: varsThemeBase.components.splitButton.disabled.borderColor,
  },
  ":focus-visible": {
    borderColor: varsThemeBase.components.splitButton.focus.borderColor,
  },
});

export const primaryAppearance = styleVariants({
  primary: [
    basePrimary,
    {
      ...createAppearanceStyles(),
      borderRightColor: varsThemeBase.colors.primary.interactiveHover,
      borderRightWidth: varsThemeBase.shape.border.width[1],
    },
  ],
});

export const secondaryAppearance = styleVariants({
  primary: [baseSecondary, createAppearanceStyles()],
});
