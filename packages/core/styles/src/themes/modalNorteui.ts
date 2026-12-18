import { vars } from "./contract.css";

/**
 * Modal values shared by `next-norteui` and `next-norteui-dark`, as in the
 * Norte UI Figma. Each theme adds its own `boxShadow` and `overlay`, because
 * there is no Norte UI dark design for them yet.
 */
export const modalNorteui = {
  borderRadius: vars.shape.border.radius[4],
  // The Modal.Header title keeps its h4 tag and uses the h5 size.
  title: {
    fontSize: vars.fontSize.title.h5,
    lineHeight: vars.lineWeight.title.h5,
  },
  // 28px IconButton (16px icon, 6px padding including the 1px border),
  // centered on the 24px title line that starts 16px from the top.
  close: {
    top: vars.spacing["3-5"],
    right: vars.spacing[4],
    padding: `calc(${vars.spacing["1-5"]} - ${vars.shape.border.width[1]})`,
    borderRadius: vars.shape.border.radius.base,
  },
  // Full-width divider above Modal.Footer, with 16px under it.
  footer: {
    paddingTop: `calc(${vars.spacing[4]} + ${vars.shape.border.width[1]})`,
    dividerWidth: vars.shape.border.width[1],
    dividerColor: vars.colors.neutral.interactive,
  },
};
