import { style } from "@vanilla-extract/css";
import { defineProperties, createSprinkles } from "@vanilla-extract/sprinkles";
import {
  backgroundColorProperties,
  paddingProperties,
} from "../../../properties";
import { varsThemeBase } from "../../../themes";

/* -------------------------------------------------------------------------------------------------
 * Style
 * -----------------------------------------------------------------------------------------------*/

const container = style({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  minHeight: "1.5rem",
  justifyContent: "center",
  gap: varsThemeBase.spacing[4],
  borderRadius: varsThemeBase.components.card.borderRadius,
  boxShadow: varsThemeBase.components.card.boxShadow,
  boxSizing: "border-box",
});

const container__footer = style({
  display: "flex",
  gap: varsThemeBase.spacing[2],
});

export const styles = {
  container,
  container__footer,
};

/* -------------------------------------------------------------------------------------------------
 * Sprinkle
 * -----------------------------------------------------------------------------------------------*/

const cardBackgroundColorProperties = {
  "primary-surface": backgroundColorProperties["primary-surface"],
  "primary-surfaceHighlight":
    backgroundColorProperties["primary-surfaceHighlight"],
  "success-surface": backgroundColorProperties["success-surface"],
  "success-surfaceHighlight":
    backgroundColorProperties["success-surfaceHighlight"],
  "danger-surface": backgroundColorProperties["danger-surface"],
  "danger-surfaceHighlight":
    backgroundColorProperties["danger-surfaceHighlight"],
  "warning-surface": backgroundColorProperties["warning-surface"],
  "warning-surfaceHighlight":
    backgroundColorProperties["warning-surfaceHighlight"],
  "neutral-background": backgroundColorProperties["neutral-background"],
  "neutral-surface": backgroundColorProperties["neutral-surface"],
  "neutral-surfaceHighlight":
    backgroundColorProperties["neutral-surfaceHighlight"],
};

// "base" reads the theme so Norte UI can use a 12px padding; "small" and
// "none" keep the shared scale.
const cardPaddingBase = varsThemeBase.components.card.padding.base;

const cardPaddingProperties = {
  ...paddingProperties,
  base: cardPaddingBase,
};

const cardProperties = {
  backgroundColor: cardBackgroundColorProperties,
  padding: cardPaddingProperties,
};

export const cardSprinkle = {
  sprinkle: createSprinkles(
    defineProperties({
      properties: cardProperties,
    })
  ),
  properties: cardProperties,
};

const cardHeaderProperties = {
  padding: {
    base: `${cardPaddingBase} ${cardPaddingBase} 0 ${cardPaddingBase}`,
    small: `${varsThemeBase.spacing[2]} ${varsThemeBase.spacing[2]} 0 ${varsThemeBase.spacing[2]}`,
    none: "0",
  },
};

export const cardHeaderSprinkle = {
  sprinkle: createSprinkles(
    defineProperties({
      properties: cardHeaderProperties,
    })
  ),
  properties: cardHeaderProperties,
};

const cardBodyProperties = {
  padding: {
    base: `0 ${cardPaddingBase}`,
    small: `0 ${varsThemeBase.spacing[2]}`,
    none: "0",
  },
};

export const cardBodySprinkle = {
  sprinkle: createSprinkles(
    defineProperties({
      properties: cardBodyProperties,
    })
  ),
  properties: cardBodyProperties,
};

const cardFooterProperties = {
  padding: {
    base: `0 ${cardPaddingBase} ${cardPaddingBase} ${cardPaddingBase}`,
    small: `0 ${varsThemeBase.spacing[2]} ${varsThemeBase.spacing[2]} ${varsThemeBase.spacing[2]}`,
    none: "0",
  },
};

export const cardFooterSprinkle = {
  sprinkle: createSprinkles(
    defineProperties({
      properties: cardFooterProperties,
    })
  ),
  properties: cardFooterProperties,
};
