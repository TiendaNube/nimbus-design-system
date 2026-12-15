import type { StringLeaves } from "./buttonNorteui";
import { vars } from "./contract.css";

export type AlertThemeValues = StringLeaves<typeof vars.components.alert>;

/**
 * Alert in `next-norteui`, for the Norte UI design: no border, 16px padding,
 * tighter gaps and a larger radius, a title that matches the body size in
 * medium weight, and a caption-size description 4px below it. The background is the
 * surfaceDisabled of the appearance, and surfaceHighlight for neutral. Every
 * value references `vars`, so the theme takes the colors from its own palette.
 */
export const alertNorteui: AlertThemeValues = {
  padding: vars.spacing[4],
  gap: vars.spacing[3],
  borderRadius: vars.shape.border.radius[3],
  borderWidth: "0",
  title: {
    fontSize: vars.fontSize.body.base,
    lineHeight: vars.lineWeight.body.base,
    fontWeight: vars.fontWeight.medium,
    gap: vars.spacing[2],
  },
  body: { gap: vars.spacing[1] },
  content: {
    gap: vars.spacing[2],
    fontSize: vars.fontSize.body.caption,
    lineHeight: vars.lineWeight.body.caption,
  },
  // The close button keeps its 1px transparent border, so the padding gives it
  // back to leave the icon exactly at the Alert padding from the edge.
  // The neutral background is surfaceHighlight, the default hover color of its
  // close button, so the hover moves one step up to stay visible.
  close: {
    padding: `calc(${vars.spacing[4]} - ${vars.shape.border.width[1]})`,
    neutral: { hoverBackground: vars.colors.neutral.interactive },
  },
  // 104px, the height of an Alert with title, description and a small button,
  // with the same radius as the Alert.
  skeleton: {
    height: "6.5rem",
    borderRadius: vars.shape.border.radius[3],
  },
  neutral: { background: vars.colors.neutral.surfaceHighlight },
  primary: { background: vars.colors.primary.surfaceDisabled },
  success: { background: vars.colors.success.surfaceDisabled },
  warning: { background: vars.colors.warning.surfaceDisabled },
  danger: { background: vars.colors.danger.surfaceDisabled },
};
