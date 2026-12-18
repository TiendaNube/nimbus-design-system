import {
  fallbackVar,
  style,
  styleVariants,
  keyframes,
} from "@vanilla-extract/css";
import {
  defineProperties as defineSprinkleProperties,
  createSprinkles,
} from "@vanilla-extract/sprinkles";
import {
  createRainbowSprinkles,
  defineProperties as defineRainbowProperties,
} from "rainbow-sprinkles";
import { paddingProperties } from "../../../properties";
import { mediaQueries, varsThemeBase } from "../../../themes";
import { inNorteUi } from "../../../themes/inNorteUi";

/* -------------------------------------------------------------------------------------------------
 * Style
 * -----------------------------------------------------------------------------------------------*/

// Defined before the styles: the footer divider reads its padding variable.
const defineProperties = defineRainbowProperties({
  conditions: {
    xs: {
      "@media": mediaQueries.xs(),
    },
    md: {
      "@media": mediaQueries.md(),
    },
    lg: {
      "@media": mediaQueries.lg(),
    },
    xl: {
      "@media": mediaQueries.xl(),
    },
  },
  defaultCondition: "xs",
  dynamicProperties: {
    maxWidth: true,
    padding: paddingProperties,
  },
});

export const container = style({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  width: "calc(100% - 2rem)",
  minHeight: "3rem",
  justifyContent: "center",
  flexWrap: "nowrap",
  height: "auto",

  gap: varsThemeBase.spacing[4],
  backgroundColor: varsThemeBase.colors.neutral.background,
  borderRadius: varsThemeBase.components.modal.borderRadius,
  boxShadow: varsThemeBase.components.modal.boxShadow,
  boxSizing: "border-box",
});

const containerZIndex = styleVariants({
  base: { zIndex: varsThemeBase.zIndex[700] },
  top: { zIndex: varsThemeBase.zIndex[1100] },
});

const container__close = style({
  appearance: "none",
  borderStyle: "solid",
  borderColor: "transparent",
  borderWidth: varsThemeBase.shape.border.width[1],
  background: "transparent",
  cursor: "pointer",
  margin: 0,
  position: "absolute",
  top: varsThemeBase.components.modal.close.top,
  right: varsThemeBase.components.modal.close.right,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: varsThemeBase.components.modal.close.padding,
  borderRadius: varsThemeBase.components.modal.close.borderRadius,
  ":focus-visible": {
    boxShadow: varsThemeBase.utils.focus,
  },
  ":hover": {
    backgroundColor: varsThemeBase.colors.neutral.surfaceHighlight,
  },
  ":active": {
    backgroundColor: varsThemeBase.colors.neutral.interactivePressed,
  },
});

const { footer: footerVars } = varsThemeBase.components.modal;

// The Modal padding prop is written inline on the container as this variable,
// so everything inside the Modal inherits it. It is 0 without a Modal around.
const containerPadding = fallbackVar(
  defineProperties.config.padding.vars.conditions.xs,
  "0px"
);

// The Norte UI rules only match under a Norte UI theme (see inNorteUi). In
// base, dark, next and next-dark the footer declares nothing else, so a
// consumer's own padding-top or ::before keeps working there.
const container__footer = style({
  display: "flex",
  gap: varsThemeBase.spacing[2],
  justifyContent: "flex-end",
  selectors: {
    // Wins over the footer padding prop, which only sets padding-top to 0.
    [inNorteUi("&")]: {
      position: "relative",
      paddingTop: footerVars.paddingTop,
    },
    // Divider at the footer's top edge, edge to edge of the Modal. It is
    // positioned against the footer, so a wrapper around the footer (a form,
    // positioned or not) does not change it: it is as wide as the footer plus
    // the Modal padding on each side, and centered on the footer.
    [inNorteUi("&::before")]: {
      content: "",
      position: "absolute",
      top: 0,
      left: "50%",
      width: "100%",
      height: footerVars.dividerWidth,
      padding: `0 ${containerPadding}`,
      boxSizing: "content-box",
      transform: "translateX(-50%)",
      backgroundColor: footerVars.dividerColor,
    },
  },
});

const overlayAnimation = keyframes({
  "0%": {
    opacity: 0,
  },
  "100%": {
    opacity: 1,
  },
});

const baseOverlay = style({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
  backgroundColor: varsThemeBase.components.modal.overlay.backgroundColor,
  animation: `${overlayAnimation} 0.5s ease`,
});

const overlay = style([
  baseOverlay,
  { position: "fixed", height: "100vh", width: "100vw" },
]);

const overlayZIndex = styleVariants({
  base: { zIndex: varsThemeBase.zIndex[600] },
  top: { zIndex: varsThemeBase.zIndex[1000] },
});

const overlayScoped = style([
  baseOverlay,
  {
    position: "absolute",
    height: "100%",
    width: "100%",
  },
]);

const overlayScopedZIndex = styleVariants({
  base: { zIndex: varsThemeBase.zIndex[600] },
  top: { zIndex: varsThemeBase.zIndex[1000] },
});

export const styles = {
  overlay,
  overlayZIndex,
  overlayScoped,
  overlayScopedZIndex,
  container,
  containerZIndex,
  container__close,
  container__footer,
};

/* -------------------------------------------------------------------------------------------------
 * Sprinkle
 * -----------------------------------------------------------------------------------------------*/

const modalProperties = {
  padding: paddingProperties,
};

export const modalSprinkle = {
  sprinkle: createRainbowSprinkles(defineProperties),
  properties: modalProperties,
};

const modalHeaderProperties = {
  padding: {
    base: `${varsThemeBase.spacing[4]} ${varsThemeBase.spacing[8]} 0 ${varsThemeBase.spacing[4]}`,
    small: `${varsThemeBase.spacing[2]} ${varsThemeBase.spacing[8]} 0 ${varsThemeBase.spacing[2]}`,
    none: `0 ${varsThemeBase.spacing[8]} 0 0`,
  },
};

const modalHeaderContent = style({
  display: "flex",
  alignItems: "center",
  gap: varsThemeBase.spacing[2],
});

// Size of the title Modal.Header renders, so Norte UI can use a smaller one
// while it still renders as an h4. It is a class on that title, so a heading
// passed in the `tag` slot keeps its own typography. "div > &" (the header
// content div) adds specificity so it wins over the Title's own h4 appearance
// class. It only matches under a Norte UI theme (see inNorteUi).
const modalHeaderTitle = style({
  selectors: {
    [inNorteUi("&", " div > ")]: {
      fontSize: varsThemeBase.components.modal.title.fontSize,
      lineHeight: varsThemeBase.components.modal.title.lineHeight,
    },
  },
});

export const modalHeaderSprinkle = {
  sprinkle: createSprinkles(
    defineSprinkleProperties({
      properties: modalHeaderProperties,
    })
  ),
  properties: modalHeaderProperties,
  content: modalHeaderContent,
  title: modalHeaderTitle,
};

const modalBodyProperties = {
  padding: {
    base: `0 ${varsThemeBase.spacing[4]}`,
    small: `0 ${varsThemeBase.spacing[2]}`,
    none: "0",
  },
};

export const modalBodySprinkle = {
  sprinkle: createSprinkles(
    defineSprinkleProperties({
      properties: modalBodyProperties,
    })
  ),
  properties: modalBodyProperties,
};

const modalFooterProperties = {
  padding: {
    base: `0 ${varsThemeBase.spacing[4]} ${varsThemeBase.spacing[4]} ${varsThemeBase.spacing[4]}`,
    small: `0 ${varsThemeBase.spacing[2]} ${varsThemeBase.spacing[2]} ${varsThemeBase.spacing[2]}`,
    none: "0",
  },
};

export const modalFooterSprinkle = {
  sprinkle: createSprinkles(
    defineSprinkleProperties({
      properties: modalFooterProperties,
    })
  ),
  properties: modalFooterProperties,
};
