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
    color: tokens.primary.color,
    boxShadow: `inset 0 0 0 ${varsThemeBase.shape.border.width[1]} ${tokens.primary.borderColor}`
  }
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

/* Corner badge: overflows the circle by 1px, with a ring in the page background. */
export const badge = style({
  position: "absolute",
  right: `calc(${varsThemeBase.shape.border.width[1]} * -1)`,
  bottom: `calc(${varsThemeBase.shape.border.width[1]} * -1)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxSizing: "border-box",
  borderRadius: varsThemeBase.shape.border.radius.full,
  lineHeight: 0,
  background: tokens.badge.ring,
  boxShadow: `0 0 0 ${varsThemeBase.shape.border.width[2]} ${tokens.badge.ring}`
});

const badgeSizes = {
  medium: tokens.badge.medium,
  large: tokens.badge.large
};

export const badgeSize = styleVariants(badgeSizes, ({ size: diameter }) => ({
  width: diameter,
  height: diameter
}));

/* Icons in the badge sit inside its circle, over the avatar's own icon size. */
(["medium", "large"] as const).forEach((name) => {
  globalStyle(`${base} ${badgeSize[name]} svg`, {
    width: badgeSizes[name].iconSize,
    height: badgeSizes[name].iconSize
  });
});

/* Keeps the skeleton circle at the avatar size inside a narrow flex row. */
export const skeleton = style({ flexShrink: 0 });
