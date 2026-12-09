import { vars } from "./contract.css";

/**
 * Accordion in `next-norteui` and `next-norteui-dark`, as in the Norte UI Figma.
 * The header is denser (8px vertical, 12px horizontal) and keeps the
 * neutral.background fill when open, like the body. Dividers use
 * neutral.surfaceHighlight, lighter than Figma's neutral.interactive so they sit
 * level with the Card outline, and only sit between items, so the first header has no
 * top line. The title is h6 with 2px to its caption-height description. The
 * icon sits in a 32px neutral.surfaceHighlight box (8px padding, 8px radius),
 * 8px from the title and 2px lower; a title without description is centered on
 * that box. The chevron uses neutral.textDisabled.
 */
export const accordionNorteui = {
  header: {
    paddingY: vars.spacing[2],
    paddingX: vars.spacing[3],
    gap: vars.spacing[2],
    iconOffset: vars.spacing["0-5"],
    firstBorderTopWidth: "0",
    /** Lets the icon and title row shrink below its longest word in a narrow container. */
    textMinWidth: "0",
    /** Breaks a long word in the title so the chevron stays inside the header. */
    titleOverflowWrap: "anywhere",
    titleGap: vars.spacing["0-5"],
    titleFontSize: vars.fontSize.title.h6,
    titleLineHeight: vars.lineWeight.title.h6,
    descriptionLineHeight: vars.lineWeight.body.caption,
    /** Stretches the title column to the icon box so a lone title is centered on it. */
    titleAlignSelf: "stretch",
    titleJustifyContent: "center",
    icon: {
      color: vars.colors.neutral.textHigh,
      background: vars.colors.neutral.surfaceHighlight,
      padding: vars.spacing[2],
      borderRadius: vars.shape.border.radius[2],
    },
    toggleColor: vars.colors.neutral.textDisabled,
    active: { background: vars.colors.neutral.background },
  },
  body: { background: vars.colors.neutral.background },
  dividerColor: vars.colors.neutral.surfaceHighlight,
};
