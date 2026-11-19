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

// Applied only when Card.Header has both a title and children. The theme
// decides the layout: a plain block in base, dark, next and next-dark (as
// before) and one row in Norte UI. alignItems and gap do nothing on a block.
const container__header__withTitle = style({
  display: varsThemeBase.components.card.header.display,
  alignItems: varsThemeBase.components.card.header.alignItems,
  gap: varsThemeBase.components.card.header.gap,
});

// The header title keeps its h4 tag; the theme sets its size. "div > &"
// (the Card.Header div) adds specificity so it wins over the Title's own h4
// appearance class. flex and minWidth only apply inside the Norte UI row,
// where the title takes the free space and pushes the children right.
const container__header__title = style({
  selectors: {
    "div > &": {
      fontSize: varsThemeBase.components.card.header.title.fontSize,
      lineHeight: varsThemeBase.components.card.header.title.lineHeight,
      flex: "1 1 auto",
      minWidth: 0,
    },
  },
});

export const styles = {
  container,
  container__footer,
  container__header__withTitle,
  container__header__title,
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
