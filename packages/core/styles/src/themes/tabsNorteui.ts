import { vars } from "./contract.css";

/**
 * Tabs values shared by `next-norteui` and `next-norteui-dark`, as in the
 * Norte UI Figma: a 37px row (36px tab over a 1px divider) with the label on
 * a 20px line and 8px above and below it.
 */
export const tabsNorteui = {
  borderWidth: vars.shape.border.width[1],
  borderColor: vars.colors.neutral.interactive,
  button: {
    maxHeight: vars.spacing[9],
    paddingTop: vars.spacing[2],
    paddingBottom: vars.spacing[2],
    paddingX: vars.spacing[4],
    // Rounded top corners for the hover and pressed backgrounds; the focus
    // border rounds the four corners (see nimbus-tabs).
    borderRadius: `${vars.shape.border.radius[1]} ${vars.shape.border.radius[1]} 0 0`,
    color: vars.colors.neutral.textLow,
    hover: { background: vars.colors.neutral.surfaceDisabled },
    // Not in Figma: one step darker than the hover background.
    pressed: { background: vars.colors.neutral.surfaceHighlight },
    // The Norte UI focus is drawn on keyboard focus only (see nimbus-tabs).
    focus: { boxShadow: "none" },
    // Label and indicator of the active tab on hover, pressed and keyboard
    // focus.
    active: { hover: { color: vars.colors.primary.interactiveHover } },
  },
};
