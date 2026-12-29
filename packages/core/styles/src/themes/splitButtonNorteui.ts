import { vars } from "./contract.css";

/**
 * SplitButton in `next-norteui` and `next-norteui-dark`, as in the Norte UI
 * Figma. Both buttons share the height of the medium Button, so a SplitButton
 * next to a Button lines up, and the focus of the primary Button. The primary
 * button has less padding next to the separator (8px) than on its outer side
 * (12px).
 * Disabled uses the fill and label color of the disabled primary Button, with a border of the
 * same color, so the pair reads as one flat shape with no separator.
 */
export const splitButtonNorteui = {
  height: vars.components.button.medium.height,
  primary: {
    padding: `${vars.spacing[1]} ${vars.spacing[2]} ${vars.spacing[1]} ${vars.spacing[3]}`,
  },
  secondary: { padding: `${vars.spacing[1]} ${vars.spacing[2]}` },
  focus: {
    boxShadow: vars.components.button.focus,
    borderColor: vars.components.button.primary.focusBorder,
  },
  disabled: {
    background: vars.components.button.primary.disabledBackground,
    borderColor: vars.components.button.primary.disabledBorder,
    color: vars.components.button.disabledText,
  },
};
