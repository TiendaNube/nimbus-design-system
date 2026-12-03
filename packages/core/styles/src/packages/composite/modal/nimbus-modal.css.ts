import {
  globalStyle,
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

/* -------------------------------------------------------------------------------------------------
 * Style
 * -----------------------------------------------------------------------------------------------*/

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

const container__footer = style({
  display: "flex",
  gap: varsThemeBase.spacing[2],
  justifyContent: "flex-end",
  // Divider above the footer, edge to edge of the Modal whatever its padding:
  // it is positioned against the container and sits at the footer's top edge.
  "::before": {
    content: "",
    position: "absolute",
    left: 0,
    right: 0,
    height: footerVars.dividerWidth,
    marginTop: `calc(-1 * ${footerVars.paddingTop})`,
    backgroundColor: footerVars.dividerColor,
  },
  selectors: {
    // Wins over the footer padding prop, which only sets padding-top to 0.
    [`${container} &`]: {
      paddingTop: footerVars.paddingTop,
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

// Title size of the Modal.Header title, so Norte UI can use a smaller one
// while it still renders as an h4.
globalStyle(`${modalHeaderContent} > h4`, {
  fontSize: varsThemeBase.components.modal.title.fontSize,
  lineHeight: varsThemeBase.components.modal.title.lineHeight,
});

export const modalHeaderSprinkle = {
  sprinkle: createSprinkles(
    defineSprinkleProperties({
      properties: modalHeaderProperties,
    })
  ),
  properties: modalHeaderProperties,
  content: modalHeaderContent,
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
