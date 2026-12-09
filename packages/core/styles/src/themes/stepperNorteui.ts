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
    completed: { color: vars.colors.success.textLow },
    started: {
      focus: { background: vars.colors.neutral.surfaceHighlight },
    },
    // 2px ring in neutral.interactiveHover, one step darker than the Figma
    // neutral.interactive so it stays visible, as in the Input focus ring.
    focus: {
      boxShadow: `0 0 0 ${vars.shape.border.width[2]} ${vars.colors.neutral.interactiveHover}`,
    },
  },
  label: { pending: { color: vars.colors.neutral.textLow } },
};
