import { vars } from "./contract.css";

/**
 * Accordion in `next-norteui` and `next-norteui-dark`, as in the Norte UI Figma.
 * The header is denser (8px vertical, 12px horizontal) and keeps the
 * neutral.background fill when open, like the body. The body keeps its 16px
 * side and bottom padding, as in Figma, so its content starts 4px further in
 * than the header icon. Dividers use
 * neutral.surfaceHighlight, lighter than Figma's neutral.interactive so they sit
 * level with the Card outline, and only sit between items, so the first header has no
 * top line. That rule targets the first child of the Accordion, so it wins over the
 * header's default borderTop="base" (an explicit one too) and needs each
 * Accordion.Item to be a direct child, as it is by default (Item adds no element). The title is h6 with 2px to its caption-height description. The
 * icon sits in a fixed 32px neutral.surfaceHighlight box (8px padding, 8px radius),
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
      /** Fixed 32px box, whatever the icon size; the icon is centered in it. */
      size: vars.spacing[8],
      padding: vars.spacing[2],
      borderRadius: vars.shape.border.radius[2],
    },
    toggleColor: vars.colors.neutral.textDisabled,
    active: { background: vars.colors.neutral.background },
  },
  body: { background: vars.colors.neutral.background },
  dividerColor: vars.colors.neutral.surfaceHighlight,
};
