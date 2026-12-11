import { vars } from "./contract.css";

interface TableNorteui {
  head: { background: string };
  row: { borderColor: string };
  cell: { verticalAlign: "middle" };
  link: { color: string; hoverTextDecoration: "underline" };
}

/**
 * Table in `next-norteui` and `next-norteui-dark`, as in the Norte UI Figma.
 * Row dividers use neutral.surfaceHighlight, lighter than Figma's
 * neutral.interactive so they sit level with the Card outline, as in the
 * Accordion. Cell content is centered vertically. The head row is always
 * neutral.surface, lighter than Figma's neutral.surfaceDisabled, with no hover
 * or pressed color. Links in the body are neutral.textHigh instead of the
 * appearance each one asks for, a Text inside them follows that color, and they
 * are underlined on hover and when pressed.
 */
export const tableNorteui: TableNorteui = {
  head: { background: vars.colors.neutral.surface },
  row: { borderColor: vars.colors.neutral.surfaceHighlight },
  cell: { verticalAlign: "middle" },
  link: {
    color: vars.colors.neutral.textHigh,
    hoverTextDecoration: "underline",
  },
};
