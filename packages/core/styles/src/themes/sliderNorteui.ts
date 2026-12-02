import { vars } from "./contract.css";

type SliderTone = "primary" | "success" | "warning" | "danger";

const ring = (color: string) => `0 0 0 ${vars.shape.border.width[2]} ${color}`;

const toneValues = <T>(value: (tone: SliderTone) => T) => ({
  primary: value("primary"),
  success: value("success"),
  warning: value("warning"),
  danger: value("danger"),
});

/**
 * Slider in `next-norteui` and `next-norteui-dark`, as in the Norte UI Figma.
 * The track always stays neutral.interactive; disabled goes one step darker
 * (interactiveHover) and the neutral appearance two (interactivePressed), so
 * none of them matches the track or each other. The thumb border and pressed
 * ring follow the appearance of the fill, and hover reuses the 2px
 * neutral.interactive focus ring.
 */
export const sliderNorteui = {
  track: { background: vars.colors.neutral.interactive },
  fill: {
    neutral: vars.colors.neutral.interactivePressed,
    disabledBackground: vars.colors.neutral.interactiveHover,
  },
  thumb: {
    borderColor: {
      ...toneValues((tone) => vars.colors[tone].interactive),
      neutral: vars.colors.neutral.interactivePressed,
    },
    hover: { boxShadow: ring(vars.colors.neutral.interactive) },
    pressed: {
      boxShadow: {
        ...toneValues((tone) => ring(vars.colors[tone].surfaceDisabled)),
        neutral: ring(vars.colors.neutral.surfaceHighlight),
      },
    },
    focus: { boxShadow: ring(vars.colors.neutral.interactive) },
    disabled: { borderColor: vars.colors.neutral.interactiveHover },
  },
};
