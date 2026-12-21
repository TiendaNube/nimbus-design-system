import { globalStyle, style, styleVariants } from "@vanilla-extract/css";

import { varsThemeBase } from "../../../themes";

const { avatar: tokens } = varsThemeBase.components;

export const base = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,

  boxSizing: "border-box",
  borderRadius: varsThemeBase.shape.border.radius.full,
  overflow: "hidden",

  fontFamily: varsThemeBase.fontFamily.sans,
  fontWeight: varsThemeBase.fontWeight.bold,
  lineHeight: 1,
  textTransform: "uppercase",
  userSelect: "none"
});

const sizeNames = ["small", "medium", "large"] as const;

const sizes = {
  small: tokens.small,
  medium: tokens.medium,
  large: tokens.large
};

export const size = styleVariants(sizes, ({ size: diameter, fontSize }) => ({
  width: diameter,
  height: diameter,
  fontSize
}));

/* Icons inside the avatar follow its size, whatever the SVG declares. */
sizeNames.forEach((name) => {
  globalStyle(`${size[name]} svg`, {
    width: sizes[name].iconSize,
    height: sizes[name].iconSize
  });
});

export const appearance = styleVariants({
  neutral: {
    background: tokens.neutral.background,
    color: tokens.neutral.color
  },
  ai: { background: tokens.ai.background, color: tokens.ai.color },
  primary: {
    background: tokens.primary.background,
    color: tokens.primary.color
  }
});

/*
 * A 1px ring in the page background inside the circle, to set it apart from a
 * surface of the same color, such as a selected list row. Inside, so the avatar
 * keeps its size.
 */
export const outlined = style({
  boxShadow: `inset 0 0 0 ${varsThemeBase.shape.border.width[1]} ${tokens.badge.ring}`
});

/*
 * With a badge the circle stops clipping, so the badge can overflow it. The
 * doubled selector outranks `base` whatever order the rules are emitted in.
 */
export const withBadge = style({
  position: "relative",
  selectors: {
    [`${base}&`]: { overflow: "visible" }
  }
});

/*
 * Corner badge: its center sits on the circle's edge, low on the right side,
 * with a 1px ring in the page background that cuts into the circle. Its
 * content, such as a channel logo, fills it and is clipped to a circle.
 */
export const badge = style({
  position: "absolute",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxSizing: "border-box",
  borderRadius: varsThemeBase.shape.border.radius.full,
  lineHeight: 0,
  overflow: "hidden",
  background: tokens.badge.ring,
  boxShadow: `0 0 0 ${varsThemeBase.shape.border.width[1]} ${tokens.badge.ring}`
});

const badgeSizes = {
  medium: tokens.badge.medium,
  large: tokens.badge.large
};

/*
 * 5px past the right edge on both sizes; 1px below the bottom edge on medium
 * and 1px above it on large. That puts the 16px logo's center on the circle's
 * edge, about 35deg below the horizontal, so it overlaps the avatar less.
 */
const onePx = varsThemeBase.shape.border.width[1];
const logoOffsets = {
  medium: { bottom: `calc(${onePx} * -1)` },
  large: { bottom: onePx }
};

export const badgeSize = styleVariants(
  { medium: "medium", large: "large" } as const,
  (name) => ({
    width: badgeSizes[name].size,
    height: badgeSizes[name].size,
    right: `calc((${varsThemeBase.spacing[1]} + ${onePx}) * -1)`,
    bottom: logoOffsets[name].bottom
  })
);

/*
 * A dot without a glyph is smaller than a logo badge: 8px on medium and 10px
 * on large, from the badge's iconSize, with the same ring. Its center sits on
 * the avatar's edge at 45deg: (1 - 1/sqrt(2)) / 2 = 0.1464 of the diameter
 * from the corner, minus half the dot.
 */
export const badgeDot = styleVariants(
  { medium: "medium", large: "large" } as const,
  (name) => {
    const { iconSize } = badgeSizes[name];
    const inset = `calc(${sizes[name].size} * 0.1464 - ${iconSize} / 2)`;
    return { width: iconSize, height: iconSize, right: inset, bottom: inset };
  }
);

/*
 * The badge content fills the badge, over the avatar's own icon size: a logo
 * or an image directly, or an svg inside one wrapper such as Icon. Deeper
 * content keeps its own size.
 */
globalStyle(`${base} ${badge} > *, ${base} ${badge} > * > svg`, {
  width: "100%",
  height: "100%"
});

/* A logo or an image straight in the badge sits flush, with no inline gap. */
globalStyle(`${base} ${badge} > svg, ${base} ${badge} > img`, {
  display: "block"
});

/* Deeper svgs, such as a glyph inside a logo, keep their own size. */
globalStyle(`${base} ${badge} > * * svg`, {
  width: "auto",
  height: "auto"
});

/* Keeps the skeleton circle at the avatar size inside a narrow flex row. */
export const skeleton = style({ flexShrink: 0 });
