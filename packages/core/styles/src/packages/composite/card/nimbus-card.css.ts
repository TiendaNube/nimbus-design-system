import { style } from "@vanilla-extract/css";
import { defineProperties, createSprinkles } from "@vanilla-extract/sprinkles";
import {
  backgroundColorProperties,
  paddingProperties,
} from "../../../properties";
import { varsThemeBase } from "../../../themes";
import { variables as nextNorteui } from "../../../themes/nimbus-theme-nextNorteui.css";
import { variables as nextNorteuiDark } from "../../../themes/nimbus-theme-nextNorteuiDark.css";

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

/* -------------------------------------------------------------------------------------------------
 * Norte UI (next-norteui / next-norteui-dark)
 *
 * Card.Header always renders these classes, so its DOM is the same in every
 * theme, but their rules only match under a Norte UI theme class. In base,
 * dark, next and next-dark they declare nothing, so a consumer's own header
 * layout (display, gap, flex) keeps working there.
 * -----------------------------------------------------------------------------------------------*/

/** Prefixes a selector with each Norte UI theme class. */
const inNorteUi = (selector: string) =>
  [nextNorteui, nextNorteuiDark]
    .map((themeClass) => `${themeClass} ${selector}`)
    .join(", ");

// Applied when Card.Header has both a title and children: title on the left,
// children on the right, 16px apart. flexWrap is the fallback for narrow
// cards: when the children do not fit next to the title's minimum width
// (see container__header__title) they move to the next line, stacked as in
// the other themes, instead of squeezing the title or the button text.
const container__header__withTitle = style({
  selectors: {
    [inNorteUi("&")]: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      columnGap: varsThemeBase.spacing[4],
      rowGap: varsThemeBase.spacing[2],
    },
  },
});

// The header title keeps its h4 tag and uses the h5 size. "div > &" (the
// Card.Header div) adds specificity so it wins over the Title's own h4
// appearance class. Inside the row the title takes the free space, wraps its
// text before giving up its 10rem minimum, and breaks long words so they
// never overlap the children.
const container__header__title = style({
  selectors: {
    [inNorteUi("div > &")]: {
      fontSize: varsThemeBase.fontSize.title.h5,
      lineHeight: varsThemeBase.lineWeight.title.h5,
      flex: "1 1 10rem",
      minWidth: 0,
      overflowWrap: "anywhere",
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
