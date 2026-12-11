import { style, styleVariants } from "@vanilla-extract/css";
import { varsThemeBase } from "../../../themes";
import { inNorteUi } from "../../../themes/inNorteUi";

const { button: buttonVars } = varsThemeBase.components.segmentedControl;

// Forced-colors mode drops box shadows and flattens backgrounds, so the focus
// ring and the selected segment are drawn with outlines there: focus on the
// outer edge of the segment, selected on the inner edge, so a focused selected
// segment shows both.
const FORCED_COLORS = "(forced-colors: active)";
const FORCED_COLORS_FOCUS = { outline: "2px solid Highlight" };
const FORCED_COLORS_SELECTED = {
  outline: "2px solid Highlight",
  outlineOffset: "-2px"
};
const FORCED_COLORS_SELECTED_FOCUS = {
  outline: "4px solid Highlight",
  outlineOffset: "-2px"
};

/* -------------------------------------------------------------------------------------------------
 * Style
 * -----------------------------------------------------------------------------------------------*/

// The container keeps its Box props (background, radius and gap) in every
// theme. This rule only matches under a Norte UI theme (see inNorteUi), where
// it wins over the Box background and adds the border and the padding around
// the segments. In base, dark, next and next-dark it declares nothing.
const container = style({
  selectors: {
    [inNorteUi("&")]: {
      backgroundColor: varsThemeBase.colors.neutral.surfaceDisabled,
      borderStyle: "solid",
      borderWidth: varsThemeBase.shape.border.width[1],
      borderColor: varsThemeBase.colors.neutral.surfaceHighlight,
      // 4px from the outer edge to the segments, with the border inside it.
      padding: `calc(${varsThemeBase.spacing[1]} - ${varsThemeBase.shape.border.width[1]})`
    }
  }
});

const buttonBase = style({
  whiteSpace: "nowrap",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  height: buttonVars.height,
  width: "fit-content",
  textDecoration: "none",
  cursor: "pointer",
  boxSizing: "border-box",
  padding: buttonVars.padding,
  gap: varsThemeBase.spacing[1],
  fontWeight: buttonVars.fontWeight,
  lineHeight: buttonVars.lineHeight,
  fontSize: buttonVars.fontSize,
  fontFamily: varsThemeBase.fontFamily.sans,
  color: varsThemeBase.colors.neutral.textHigh,
  borderRadius: buttonVars.borderRadius,
  borderStyle: "solid",
  borderWidth: buttonVars.borderWidth,
  borderColor: "transparent",
  transition: `background-color ${varsThemeBase.motion.speed.slow} ease, border-color ${varsThemeBase.motion.speed.slow} ease, box-shadow ${varsThemeBase.motion.speed.slow} ease`,
  ":focus-visible": {
    boxShadow: buttonVars.focus.boxShadow,
    outline: "none"
  },
  "@media": {
    [FORCED_COLORS]: {
      selectors: { "&:focus-visible": FORCED_COLORS_FOCUS }
    }
  }
});

/* -------------------------------------------------------------------------------------------------
 * Variants
 * -----------------------------------------------------------------------------------------------*/

const buttonAppearance = styleVariants({
  default: [
    buttonBase,
    {
      background: buttonVars.default.background,
      color: varsThemeBase.colors.neutral.textHigh,
      outline: "none",
      ":hover": {
        background: buttonVars.default.hover.background,
        borderColor: varsThemeBase.colors.neutral.interactiveHover
      },
      ":active": {
        borderColor: varsThemeBase.colors.neutral.interactivePressed,
        background: buttonVars.default.pressed.background
      },
      ":disabled": {
        background: buttonVars.default.disabled.background,
        color: varsThemeBase.colors.neutral.textDisabled,
        border: "none",
        cursor: "default"
      }
    }
  ],
  selected: [
    buttonBase,
    {
      background: buttonVars.selected.background,
      borderColor: varsThemeBase.colors.primary.interactive,
      color: varsThemeBase.colors.primary.interactive,
      // The focus ring replaces it: :focus-visible is more specific.
      boxShadow: buttonVars.selected.boxShadow,
      // This is to ensure the selected button is on top of the other buttons
      zIndex: 1,
      ":hover": {
        background: buttonVars.selected.hover.background,
        borderColor: varsThemeBase.colors.primary.interactiveHover,
        color: buttonVars.selected.hover.color
      },
      ":active": {
        background: buttonVars.selected.pressed.background,
        borderColor: varsThemeBase.colors.primary.interactivePressed,
        color: buttonVars.selected.pressed.color
      },
      ":disabled": {
        background: buttonVars.selected.disabled.background,
        color: varsThemeBase.colors.neutral.textDisabled,
        border: "none",
        boxShadow: "none",
        cursor: "default"
      },
      "@media": {
        [FORCED_COLORS]: {
          ...FORCED_COLORS_SELECTED,
          selectors: { "&:focus-visible": FORCED_COLORS_SELECTED_FOCUS }
        }
      }
    }
  ]
});

const fullWidthButton = style({
  flex: "1 1 auto",
  justifyContent: "center",
  width: "100%",
  height: buttonVars.fullWidth.height,
  padding: buttonVars.fullWidth.padding
});

export const containerStyles = { container };

export const buttonStyles = {
  appearance: buttonAppearance,
  fullWidth: fullWidthButton
};
