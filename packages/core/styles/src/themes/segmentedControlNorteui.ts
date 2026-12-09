import { vars } from "./contract.css";

const { neutral, primary } = vars.colors;

// 20px segment (24px when full width) with a 4px radius, as in Figma.
const height = "1.25rem";
const borderRadius = vars.shape.border.radius[1];

/**
 * SegmentedControl values shared by `next-norteui` and `next-norteui-dark`, as
 * in the Norte UI Figma. Segments have no border: the state shows in the
 * background, and the selected segment is a neutral.background pill.
 * `next-norteui` adds the selected shadow, because there is no Norte UI dark
 * design for it yet.
 */
export const segmentedControlNorteui = {
  button: {
    height,
    padding: `${vars.spacing["0-5"]} ${vars.spacing["1-5"]}`,
    borderRadius,
    borderWidth: "0",
    fontSize: vars.fontSize.body.caption,
    lineHeight: vars.lineWeight.body.caption,
    fontWeight: vars.fontWeight.regular,
    // Same focus ring as the Input, so both stay in sync in each theme.
    focus: { boxShadow: vars.components.input.neutral.focus.boxShadow },
    fullWidth: {
      height: "1.5rem",
      padding: `${vars.spacing[1]} ${vars.spacing[4]}`,
    },
    // Same background as the container, so only the selected segment and the
    // hovered or pressed one stand out.
    default: {
      background: neutral.surfaceDisabled,
      hover: { background: neutral.surfaceHighlight },
      pressed: { background: neutral.interactive },
      disabled: { background: neutral.surfaceDisabled },
    },
    selected: {
      background: neutral.background,
      boxShadow: "none",
      // The text stays primary.interactive on hover.
      hover: { background: primary.surface, color: primary.interactive },
      pressed: {
        background: primary.surfaceDisabled,
        color: primary.interactivePressed,
      },
      // Not in Figma: it looks like a disabled segment that is not selected.
      disabled: { background: neutral.surfaceDisabled },
    },
  },
  // Not in Figma: the skeleton follows the segment height and radius.
  skeleton: { height, borderRadius },
};
