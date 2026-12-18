import { style as vanillaStyle, styleVariants } from "@vanilla-extract/css";

import { varsThemeBase } from "../../../themes";
import { inNorteUi } from "../../../themes/inNorteUi";

const tabsVars = varsThemeBase.components.tabs;

/** Focus indicator that forced-colors mode keeps (it drops box shadows). */
const FORCED_COLORS_OUTLINE = "2px solid Highlight";

export const container = vanillaStyle({
  borderColor: tabsVars.borderColor,
  borderStyle: "none none solid",
  borderWidth: tabsVars.borderWidth,
  margin: 0,
  padding: 0,
  listStyle: "none",
  display: "flex",
  transition: varsThemeBase.motion.speed.base,
});

export const container__item = styleVariants({
  default: {},
  fullWidth: {
    flex: "1 1 auto",
  },
});

// The Norte UI rules only match under a Norte UI theme (see inNorteUi). In
// base, dark, next and next-dark they declare nothing, so those themes keep
// the exact previous Tabs.
const button = vanillaStyle({
  alignItems: "center",
  appearance: "none",
  background: "transparent",
  cursor: "pointer",
  position: "relative",
  border: 0,
  display: "flex",
  gap: varsThemeBase.spacing[1],
  margin: "0 auto",
  maxHeight: tabsVars.button.maxHeight,
  borderRadius: tabsVars.button.borderRadius,
  paddingBottom: tabsVars.button.paddingBottom,
  paddingLeft: tabsVars.button.paddingX,
  paddingRight: tabsVars.button.paddingX,
  paddingTop: tabsVars.button.paddingTop,
  width: "100%",
  fontFamily: varsThemeBase.fontFamily.sans,
  fontSize: varsThemeBase.fontSize.body.base,
  fontWeight: varsThemeBase.fontWeight.regular,
  textAlign: "center",
  color: tabsVars.button.color,
  transition: varsThemeBase.motion.speed.base,
  ":hover": {
    backgroundColor: tabsVars.button.hover.background,
  },
  ":active": {
    backgroundColor: tabsVars.button.pressed.background,
  },
  ":focus": {
    boxShadow: tabsVars.button.focus.boxShadow,
    zIndex: 1,
  },
  selectors: {
    [inNorteUi("&")]: {
      lineHeight: varsThemeBase.lineWeight.body.base,
    },
    // :active keeps the hover color when a tab is pressed without a pointer
    // over it (touch), so the label stays readable on the pressed background.
    [inNorteUi("&:hover")]: {
      color: varsThemeBase.colors.neutral.textHigh,
    },
    [inNorteUi("&:active")]: {
      color: varsThemeBase.colors.neutral.textHigh,
    },
    // Keyboard focus: a 2px neutral.textLow border drawn inside the tab, so it
    // does not move the label, and a 2px ring in neutral.interactiveHover, one
    // step darker than the Figma neutral/interactive as in the Input. They
    // replace the browser outline, except in forced-colors mode (see below).
    [inNorteUi("&:focus-visible")]: {
      outline: "none",
      color: varsThemeBase.colors.neutral.textHigh,
      borderRadius: varsThemeBase.shape.border.radius[1],
      boxShadow: `inset 0 0 0 ${varsThemeBase.shape.border.width[2]} ${varsThemeBase.colors.neutral.textLow}, 0 0 0 ${varsThemeBase.shape.border.width[2]} ${varsThemeBase.colors.neutral.interactiveHover}`,
    },
  },
  // Forced-colors mode drops box shadows, so the focused tab gets an outline
  // back there.
  "@media": {
    "(forced-colors: active)": {
      selectors: {
        [inNorteUi("&:focus-visible")]: { outline: FORCED_COLORS_OUTLINE },
      },
    },
  },
});

export const container__button = styleVariants({
  default: [button],
  active: [
    button,
    {
      color: varsThemeBase.colors.primary.interactive,
      ":before": {
        content: "",
        display: "block",
        position: "absolute",
        bottom: -2,
        left: 0,
        width: "100%",
        height: 2,
        backgroundColor: varsThemeBase.colors.primary.interactive,
      },
      selectors: {
        [inNorteUi("&:hover")]: {
          color: tabsVars.button.active.hover.color,
        },
        [inNorteUi("&:active")]: {
          color: tabsVars.button.active.hover.color,
        },
        [inNorteUi("&:focus-visible")]: {
          color: tabsVars.button.active.hover.color,
        },
        // The indicator sits on the divider, as wide as the tab content, with
        // rounded top corners.
        [inNorteUi("&::before")]: {
          bottom: 0,
          left: tabsVars.button.paddingX,
          width: `calc(100% - 2 * ${tabsVars.button.paddingX})`,
          borderRadius: `${varsThemeBase.shape.border.radius["0-5"]} ${varsThemeBase.shape.border.radius["0-5"]} 0 0`,
        },
        [inNorteUi("&:hover::before")]: {
          backgroundColor: tabsVars.button.active.hover.color,
        },
        [inNorteUi("&:active::before")]: {
          backgroundColor: tabsVars.button.active.hover.color,
        },
        [inNorteUi("&:focus-visible::before")]: {
          backgroundColor: tabsVars.button.active.hover.color,
        },
      },
    },
  ],
  fullWidth: {
    justifyContent: "center",
  },
});

export const container__panel = vanillaStyle({
  paddingTop: varsThemeBase.spacing[4],
});
