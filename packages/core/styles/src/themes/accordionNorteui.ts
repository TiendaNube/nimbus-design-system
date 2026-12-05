import { vars } from "./contract.css";

/**
 * Accordion in `next-norteui` and `next-norteui-dark`, as in the Norte UI Figma.
 * The header is denser (8px vertical, 12px horizontal) and keeps the
 * neutral.background fill when open, like the body. Dividers use
 * neutral.interactive and only sit between items, so the first header has no
 * top line. The icon is 8px from the title and 2px lower, to line up with the
 * first line of text.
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
    active: { background: vars.colors.neutral.background },
  },
  body: { background: vars.colors.neutral.background },
  dividerColor: vars.colors.neutral.interactive,
};
