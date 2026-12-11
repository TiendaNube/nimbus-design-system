import { vars } from "./contract.css";

/**
 * TimePicker values shared by `next-norteui` and `next-norteui-dark`, as in
 * the Norte UI Figma: a 12px padded panel with a thin outline, seven 32px
 * options per column and no colon between the columns. The dropdown mode
 * has no Norte UI design yet: it keeps its own height and padding, but it
 * shares the panel shadow, the option look and the AM/PM gap set here.
 */
export const timePickerNorteui = {
  panel: {
    padding: vars.spacing[3],
    // Figma shadow-light/level-2: a 2px outline in neutral.interactiveHover.
    boxShadow: `0px 0px 2px 0px ${vars.colors.neutral.interactiveHover}`
  },
  // The Figma column height: 7 x 32px options. With the 2px gaps the seventh
  // option is cut off, which shows that the list scrolls.
  column: { height: "224px", gap: vars.spacing["0-5"] },
  divider: { display: "none" },
  option: {
    minWidth: vars.spacing[8],
    padding: vars.spacing[2],
    fontSize: vars.fontSize.body.caption,
    color: vars.colors.neutral.textHigh,
    hover: {
      backgroundColor: vars.colors.neutral.surfaceHighlight,
      color: vars.colors.neutral.textHigh
    },
    // The current time is a neutral.surfaceDisabled chip without a border.
    current: {
      backgroundColor: vars.colors.neutral.surfaceDisabled,
      borderColor: "transparent",
      hoverBackgroundColor: vars.colors.neutral.surfaceHighlight
    },
    // Picking the selected time again changes nothing, so it has no hover.
    selected: {
      fontWeight: vars.fontWeight.regular,
      cursor: "default",
      hoverBackgroundColor: vars.colors.primary.interactive,
      pressedBackgroundColor: vars.colors.primary.interactive
    }
  }
};
