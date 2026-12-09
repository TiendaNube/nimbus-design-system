import { globalStyle, style } from "@vanilla-extract/css";
import { defineProperties, createSprinkles } from "@vanilla-extract/sprinkles";
import { varsThemeBase } from "../../../themes";

const accordionVars = varsThemeBase.components.accordion;

/* -------------------------------------------------------------------------------------------------
 * Style
 * -----------------------------------------------------------------------------------------------*/

/**
 * Inherits the parent's radius (e.g. a Card) so the first and last child, which paint their own
 * background, can follow the rounded corners instead of covering them. Without a rounded parent
 * the inherited radius is 0, so a standalone Accordion is unchanged.
 */
const container = style({
  borderRadius: "inherit",
});

const roundedEdges = {
  "&:first-child": {
    borderTopLeftRadius: "inherit",
    borderTopRightRadius: "inherit",
  },
  "&:last-child": {
    borderBottomLeftRadius: "inherit",
    borderBottomRightRadius: "inherit",
  },
};

/**
 * The first header drops its top divider where the theme asks for it (Norte UI), so dividers
 * only sit between items. In other themes the width stays 1px, the same as the `base` border.
 * `:first-child` is more specific than the `borderTop` sprinkle, so in Norte UI it also wins over
 * an explicit `borderTop="base"` on the first header. It relies on each `Accordion.Item` being a
 * direct child of the Accordion, which holds because Item renders no element of its own.
 */
const headerEdges = {
  ...roundedEdges,
  "&:first-child": {
    ...roundedEdges["&:first-child"],
    borderTopWidth: accordionVars.header.firstBorderTopWidth,
  },
};

const header = style({
  width: "100%",
  cursor: "pointer",
  backgroundColor: varsThemeBase.colors.neutral.background,
  padding: `${accordionVars.header.paddingY} ${accordionVars.header.paddingX}`,
  border: "none",
  selectors: headerEdges,
});

const header_static = style({
  width: "100%",
  cursor: "default",
  backgroundColor: varsThemeBase.colors.neutral.background,
  padding: `${accordionVars.header.paddingY} ${accordionVars.header.paddingX}`,
  border: "none",
  boxSizing: "border-box",
  selectors: headerEdges,
});

const header_active = style({
  backgroundColor: accordionVars.header.active.background,
});

const header__content = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
});

const header__description = style({
  width: "100%",
  display: "flex",
  alignItems: "flex-start",
  gap: accordionVars.header.gap,
  minWidth: accordionVars.header.textMinWidth,
});

const header__title = style({
  display: "flex",
  flexDirection: "column",
  gap: accordionVars.header.titleGap,
  alignSelf: accordionVars.header.titleAlignSelf,
  justifyContent: accordionVars.header.titleJustifyContent,
  minWidth: accordionVars.header.textMinWidth,
  overflowWrap: accordionVars.header.titleOverflowWrap,
});

const body = style({
  width: "100%",
  cursor: "pointer",
  display: "flex",
  backgroundColor: accordionVars.body.background,
  boxSizing: "border-box",
  fontFamily: varsThemeBase.fontFamily.sans,
  selectors: roundedEdges,
});

/**
 * The leading icon. Norte UI puts it in a fixed 32px box, whatever the icon size, and moves it down
 * so it lines up with the first line of the title; in the other themes the size is `auto` with no
 * padding, so the icon keeps its own size and color with no box or offset.
 */
globalStyle(`${header__description} > :not(${header__title})`, {
  marginTop: accordionVars.header.iconOffset,
  color: accordionVars.header.icon.color,
  backgroundColor: accordionVars.header.icon.background,
  boxSizing: "border-box",
  width: accordionVars.header.icon.size,
  height: accordionVars.header.icon.size,
  justifyContent: "center",
  padding: accordionVars.header.icon.padding,
  borderRadius: accordionVars.header.icon.borderRadius,
});

/** Title size: h5 by default, h6 in Norte UI. The title keeps its `h5` tag in every theme. */
globalStyle(`${header__title} > h5`, {
  fontSize: accordionVars.header.titleFontSize,
  lineHeight: accordionVars.header.titleLineHeight,
});

/** Description line height: the `Text` default, or the caption line height in Norte UI. */
globalStyle(`${header__title} > :not(h5)`, {
  lineHeight: accordionVars.header.descriptionLineHeight,
});

/** The open/close chevron, the last child of the header row. */
globalStyle(`${header__content} > :last-child:not(${header__description})`, {
  color: accordionVars.header.toggleColor,
});

export const styles = {
  container,
  header,
  header_static,
  header__content,
  header__description,
  header__title,
  header_active,
  body,
};

/* -------------------------------------------------------------------------------------------------
 * Sprinkle
 * -----------------------------------------------------------------------------------------------*/

const border = {
  none: "none",
  base: `1px solid ${accordionVars.dividerColor}`,
};

const padding = {
  none: "none",
  base: `0px ${varsThemeBase.spacing[4]} ${varsThemeBase.spacing[4]} ${varsThemeBase.spacing[4]}`,
};

const properties = {
  borderTop: border,
  borderBottom: border,
  padding,
};

const sprinkle = createSprinkles(
  defineProperties({
    properties,
  })
);

export const accordionSprinkle = {
  sprinkle,
  properties,
};
