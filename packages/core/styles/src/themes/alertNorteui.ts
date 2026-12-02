import { vars } from "./contract.css";

/**
 * Alert in `next-norteui` and `next-norteui-dark`, as in the Norte UI Figma:
 * tighter padding and a larger radius, the icon inside a 24px box filled with
 * the surfaceHighlight of its appearance, and a title that matches the body
 * size in bold with no gap to the description. Only the neutral border changes
 * color, to neutral.interactive. Every value references `vars`, so each theme
 * takes the colors from its own palette.
 */
export const alertNorteui = {
  padding: vars.spacing[3],
  gap: vars.spacing[3],
  borderRadius: vars.shape.border.radius[3],
  // 16px icon + 4px padding on each side = 24px box.
  icon: {
    padding: vars.spacing[1],
    borderRadius: vars.shape.border.radius[2],
  },
  title: {
    fontSize: vars.fontSize.body.base,
    lineHeight: vars.lineWeight.body.base,
    fontWeight: vars.fontWeight.bold,
  },
  body: { gap: "0" },
  content: { gap: vars.spacing[2] },
  // The close button keeps its 1px transparent border, so the padding gives it
  // back to leave the icon exactly at the Alert padding from the edge.
  close: {
    padding: `calc(${vars.spacing[3]} - ${vars.shape.border.width[1]})`,
  },
  // 98px, the height of an Alert with title, description and a small button,
  // with the same radius as the Alert.
  skeleton: {
    height: "6.125rem",
    borderRadius: vars.shape.border.radius[3],
  },
  neutral: {
    borderColor: vars.colors.neutral.interactive,
    icon: { background: vars.colors.neutral.surfaceHighlight },
  },
  primary: { icon: { background: vars.colors.primary.surfaceHighlight } },
  success: { icon: { background: vars.colors.success.surfaceHighlight } },
  warning: { icon: { background: vars.colors.warning.surfaceHighlight } },
  danger: { icon: { background: vars.colors.danger.surfaceHighlight } },
};
