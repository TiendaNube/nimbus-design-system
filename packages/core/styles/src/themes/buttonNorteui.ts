import { vars } from "./contract.css";

/** Same shape as a group of `vars`, with plain string values. */
export type StringLeaves<T> = {
  [K in keyof T]: T[K] extends string ? string : StringLeaves<T[K]>;
};

export type ButtonThemeValues = StringLeaves<typeof vars.components.button>;

export type ButtonTone = "danger" | "success" | "warning";

/** Label color of the disabled Button, per kind of fill. */
export interface ButtonDisabledText {
  /** primary, neutral, danger, success, warning and ai-primary. */
  filled: string;
  transparent: string;
  aiSecondary: string;
}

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
  focusBorder: vars.colors[tone].interactivePressed,
});

// Figma `focus/focus-state` and `focus/focus-ai`: a 2px ring outside the
// Button. Each appearance also darkens its 1px border while focused.
const focusRing = `0 0 0 ${vars.shape.border.width[2]} ${vars.colors.neutral.interactive}`;
const aiFocusRing = `0 0 0 ${vars.shape.border.width[2]} ${vars.colors.aiGenerative.surfaceHighlight}`;

/**
 * Button values for next-norteui and next-norteui-dark, taken from the
 * Norte UI Button in Figma. They reference theme colors, so the dark theme
 * resolves its own palette automatically.
 *
 * `aiSecondaryHoverGlow` is passed by each theme because the AI
 * `interactive` color is only in the token palette, not in `vars`.
 *
 * `disabledText` is passed by each theme because it uses palette steps that
 * have no semantic color in `vars`. `neutral.textDisabled` stays as it is: other
 * components use it.
 *
 * `toneText` is the label color of success and warning, and the pressed
 * label of danger. The dark palette has light fills and a white
 * `textHigh`, so next-norteui-dark passes `surface` (a dark tone, at least
 * 5.8:1 in every state, 7.0:1 on the pressed danger fill).
 */
export const buttonNorteui = (
  aiSecondaryHoverGlow: string,
  disabledText: ButtonDisabledText,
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
  focus: focusRing,
  aiFocus: aiFocusRing,
  disabledText: disabledText.filled,
  primary: {
    disabledBackground: vars.colors.primary.surfaceDisabled,
    disabledBorder: vars.colors.primary.surfaceDisabled,
    focusBorder: vars.colors.primary.interactivePressed,
  },
  neutral: {
    disabledBackground: vars.colors.neutral.surfaceHighlight,
    disabledBorder: vars.colors.neutral.interactive,
    focusBorder: vars.colors.neutral.interactivePressed,
  },
  transparent: {
    hoverBorder: "transparent",
    pressedBorder: "transparent",
    // One step darker than base, as in the Norte UI Figma.
    hoverBackground: vars.colors.neutral.surfaceHighlight,
    pressedBackground: vars.colors.neutral.interactive,
    disabledText: disabledText.transparent,
    // Focused, it looks like the neutral Button: the border and the ring.
    focusBorder: vars.colors.neutral.interactivePressed,
    focus: focusRing,
  },
  // danger keeps the white label at rest and hover. When pressed it uses
  // `toneText`, because the dark pressed fill is too light for white.
  danger: {
    ...buttonToneNorteui("danger"),
    pressedText: vars.colors.danger[toneText],
  },
  success: buttonToneNorteui("success", toneText),
  warning: buttonToneNorteui("warning", toneText),
  // ai-primary has no border, so its 1px focus border is an inset shadow.
  aiPrimary: {
    focus: `inset 0 0 0 ${vars.shape.border.width[1]} ${vars.colors.aiGenerative.interactivePressed}, ${aiFocusRing}`,
  },
  aiSecondary: {
    text: vars.colors.aiGenerative.textLow,
    background: vars.colors.aiGenerative.surface,
    // Figma uses the AI surface-disabled tone as the hover fill: it is the
    // next step after `surface`, not a disabled state.
    hoverBackground: vars.colors.aiGenerative.surfaceDisabled,
    hoverGlow: aiSecondaryHoverGlow,
    disabledBackground: vars.colors.aiGenerative.surface,
    disabledText: disabledText.aiSecondary,
    // A solid border replaces the gradient one while focused.
    focusBorder: vars.colors.aiGenerative.textLow,
  },
});
