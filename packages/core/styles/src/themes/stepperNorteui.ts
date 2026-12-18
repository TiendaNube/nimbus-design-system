import { vars } from "./contract.css";

/**
 * Stepper in `next-norteui` and `next-norteui-dark`, as in the Norte UI Figma.
 * Steps are 8px rounded squares, pending steps sit on neutral.surfaceHighlight
 * and use neutral.textLow for the number and the label so they do not read as
 * disabled, and the completed
 * check uses success.textLow. A focused started step keeps its rest
 * background.
 */
export const stepperNorteui = {
  icon: {
    borderRadius: vars.shape.border.radius[2],
    pending: {
      background: vars.colors.neutral.surfaceHighlight,
      color: vars.colors.neutral.textLow,
    },
    completed: {
      color: vars.colors.success.textLow,
      hover: { color: vars.colors.success.textLow },
    },
    started: {
      focus: { background: vars.colors.neutral.surfaceHighlight },
    },
    // Same focus ring as the Input, so both stay in sync in each theme.
    focus: { boxShadow: vars.components.input.neutral.focus.boxShadow },
  },
  label: { pending: { color: vars.colors.neutral.textLow } },
};
