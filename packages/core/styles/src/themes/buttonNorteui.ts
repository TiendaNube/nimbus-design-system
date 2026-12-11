import { vars } from "./contract.css";

/** Same shape as `vars.components.button`, with plain string values. */
type StringLeaves<T> = {
  [K in keyof T]: T[K] extends string ? string : StringLeaves<T[K]>;
};

export type ButtonThemeValues = StringLeaves<typeof vars.components.button>;

export type ButtonTone = "danger" | "success" | "warning";

/**
 * Filled tone Button (danger, success, warning), as in the Norte UI Figma.
 * `text` is the tone color used for the label in every state.
 */
const buttonToneNorteui = (
  tone: ButtonTone,
  text: "textHigh" | "surface" = "textHigh"
): ButtonThemeValues["danger"] => ({
  background: vars.colors[tone].interactive,
  border: vars.colors[tone].interactive,
  text: vars.colors[tone][text],
  hoverBackground: vars.colors[tone].interactiveHover,
  pressedBackground: vars.colors[tone].interactivePressed,
  pressedText: vars.colors[tone][text],
  disabledBackground: vars.colors[tone].surfaceDisabled,
  disabledBorder: vars.colors[tone].surfaceDisabled,
});

/**
 * Button values for next-norteui and next-norteui-dark, taken from the
 * Norte UI Button in Figma. They reference theme colors, so the dark theme
 * resolves its own palette automatically.
 *
 * `aiSecondaryHoverGlow` is passed by each theme because the AI
 * `interactive` color is only in the token palette, not in `vars`.
 *
 * `toneText` is the label color of success and warning, and the pressed
 * label of danger. The dark palette has light fills and a white
 * `textHigh`, so next-norteui-dark passes `surface` (a dark tone, at least
 * 5.8:1 in every state, 7.0:1 on the pressed danger fill).
 */
export const buttonNorteui = (
  aiSecondaryHoverGlow: string,
  toneText: "textHigh" | "surface" = "textHigh"
): ButtonThemeValues => ({
  small: {
    height: "1.5rem",
    padding: `${vars.spacing[1]} ${vars.spacing[2]}`,
    radius: vars.shape.border.radius.base,
  },
  medium: {
    height: "1.75rem",
    padding: `${vars.spacing[1]} ${vars.spacing[3]}`,
    radius: vars.shape.border.radius.base,
  },
  large: {
    height: "2rem",
    padding: `${vars.spacing[1]} ${vars.spacing[3]}`,
    radius: vars.shape.border.radius.base,
    gap: vars.spacing[1],
  },
  // Figma `focus/focus-state` and `focus/focus-ai`: a 2px ring outside the
  // Button, with no change to its border.
  focus: `0 0 0 ${vars.shape.border.width[2]} ${vars.colors.neutral.interactive}`,
  aiFocus: `0 0 0 ${vars.shape.border.width[2]} ${vars.colors.aiGenerative.surfaceHighlight}`,
  primary: {
    disabledBackground: vars.colors.primary.surfaceDisabled,
    disabledBorder: vars.colors.primary.surfaceDisabled,
    focusBorder: vars.colors.primary.interactive,
  },
  neutral: {
    disabledBackground: vars.colors.neutral.surfaceHighlight,
    disabledBorder: vars.colors.neutral.interactive,
    focusBorder: vars.colors.neutral.interactive,
  },
  transparent: {
    hoverBorder: "transparent",
    pressedBorder: "transparent",
    // One step darker than base, as in the Norte UI Figma.
    hoverBackground: vars.colors.neutral.surfaceHighlight,
    pressedBackground: vars.colors.neutral.interactive,
    // Figma draws the transparent focus as a 2px border inside the Button
    // instead of the outer ring: the 1px border plus a 1px inset shadow.
    focusBorder: vars.colors.neutral.interactive,
    focus: `inset 0 0 0 ${vars.shape.border.width[1]} ${vars.colors.neutral.interactive}`,
    // A pressed transparent Button shows no focus: the pressed background is
    // the only state drawn, and `pressedBorder` already clears the border.
    pressedFocus: "none",
  },
  // danger keeps the white label at rest and hover. When pressed it uses
  // `toneText`, because the dark pressed fill is too light for white.
  danger: {
    ...buttonToneNorteui("danger"),
    pressedText: vars.colors.danger[toneText],
  },
  success: buttonToneNorteui("success", toneText),
  warning: buttonToneNorteui("warning", toneText),
  aiSecondary: {
    text: vars.colors.aiGenerative.textLow,
    background: vars.colors.aiGenerative.surface,
    // Figma uses the AI surface-disabled tone as the hover fill: it is the
    // next step after `surface`, not a disabled state.
    hoverBackground: vars.colors.aiGenerative.surfaceDisabled,
    hoverGlow: aiSecondaryHoverGlow,
    disabledBackground: vars.colors.aiGenerative.surface,
  },
});
