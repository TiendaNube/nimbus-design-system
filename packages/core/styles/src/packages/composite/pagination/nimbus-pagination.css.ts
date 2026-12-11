import { style as vanillaStyle, createVar } from "@vanilla-extract/css";
import { mediaQueries, varsThemeBase } from "../../../themes";
import { inNorteUi } from "../../../themes/inNorteUi";

export const container = vanillaStyle({
  display: "flex",
  listStyleType: "none",
  margin: 0,
  padding: 0,
  gap: varsThemeBase.spacing[1],
});

/* -------------------------------------------------------------------------------------------------
 * Norte UI (next-norteui / next-norteui-dark)
 *
 * Pagination always renders these classes, so its DOM is the same in every theme, but their rules
 * only match under a Norte UI theme (see inNorteUi for nested themes). In base, dark, next and
 * next-dark they declare nothing, so those themes look exactly as before.
 *
 * Every button (arrows, pages, dots) is sized as in the Norte UI Figma: the Figma item has no
 * border, so the 1px transparent border of Button is taken out of the horizontal padding, and
 * each item is at least `spacing-8` wide.
 * -----------------------------------------------------------------------------------------------*/

const buttonPadding = (spacing: string) =>
  `calc(${spacing} - ${varsThemeBase.shape.border.width[1]})`;

/** Every Button Pagination renders by default: arrows, page numbers and dots. */
export const button = vanillaStyle({
  selectors: {
    [inNorteUi("&")]: {
      minWidth: varsThemeBase.spacing[8],
      paddingInline: buttonPadding(varsThemeBase.spacing[3]),
    },
  },
});

/** The current page (the Figma active item): narrower padding. */
export const button__current = vanillaStyle({
  selectors: {
    [inNorteUi("&")]: {
      paddingInline: buttonPadding(varsThemeBase.spacing[2]),
    },
    // The current page keeps its fill on hover: the Button primary hover
    // would darken it, but it is already the selected page.
    [inNorteUi("&:hover")]: {
      background: varsThemeBase.colors.primary.interactive,
      borderColor: varsThemeBase.colors.primary.interactive,
    },
    // Goes after :hover (same specificity), so pressing it still shows the
    // Button primary pressed fill.
    [inNorteUi("&:active")]: {
      background: varsThemeBase.colors.primary.interactivePressed,
      borderColor: varsThemeBase.colors.primary.interactivePressed,
    },
  },
});

/** The dots: same narrower padding as the current page. */
export const button__dots = vanillaStyle({
  selectors: {
    [inNorteUi("&")]: {
      paddingInline: buttonPadding(varsThemeBase.spacing[2]),
    },
  },
});

/**
 * A page that is not the current one: hover fills it as in Figma. It is never
 * disabled, and the selector ends in a single `:hover` so the hash-removal step
 * of the build (cssHashRemoverPlugin) can find this class and strip its hash.
 */
export const button__page = vanillaStyle({
  selectors: {
    [inNorteUi("&:hover")]: {
      background: varsThemeBase.colors.primary.interactivePressed,
      borderColor: varsThemeBase.colors.primary.interactivePressed,
      color: varsThemeBase.colors.neutral.background,
    },
    // After :hover (same specificity): while the mouse is held down the page is
    // still hovered, so without this the Button transparent pressed state is hidden.
    [inNorteUi("&:active")]: {
      background: varsThemeBase.components.button.transparent.pressedBackground,
      borderColor: varsThemeBase.components.button.transparent.pressedBorder,
      color: varsThemeBase.colors.neutral.textHigh,
    },
  },
});

/** Only the previous and next arrows (no numbers, no go-to-page): no gap between them. */
export const container__arrowsOnly = vanillaStyle({
  selectors: {
    [inNorteUi("&")]: {
      gap: 0,
    },
  },
});

/* -------------------------------------------------------------------------------------------------
 * Responsive layouts
 *
 * Below the `md` breakpoint (mobile, `xs` tier) `Pagination` switches to a compact
 * first / previous / go-to-page / next / last row when there are enough pages. From `md` up
 * the regular layout (numbers, optional go-to-page input) applies.
 * -----------------------------------------------------------------------------------------------*/

/** Rendered only in the compact layout: hidden from `md` up. */
export const compactOnly = vanillaStyle({
  "@media": {
    [mediaQueries.md()]: {
      display: "none",
    },
  },
});

/** Replaced by the compact layout: hidden below `md`, regular item from `md` up. */
export const compactHidden = vanillaStyle({
  display: "none",
  "@media": {
    [mediaQueries.md()]: {
      display: "list-item",
    },
  },
});

/** The optional go-to-page input (`showInput`): hidden below `md`. */
export const goToPage__desktop = vanillaStyle({
  display: "none",
  alignItems: "center",
  gap: varsThemeBase.spacing[2],
  marginLeft: varsThemeBase.spacing[3],
  "@media": {
    [mediaQueries.md()]: {
      display: "flex",
    },
  },
  selectors: {
    // Figma: 8px between the arrows and the text, 12px between the text and the input.
    [inNorteUi("&")]: {
      marginLeft: varsThemeBase.spacing[1],
      gap: varsThemeBase.spacing[3],
    },
  },
});

export const goToPage__compact = vanillaStyle({
  display: "flex",
  alignItems: "center",
  gap: varsThemeBase.spacing[2],
});

/** Number of characters the go-to-page input currently displays. */
export const goToPageCharsVar = createVar();

/**
 * The input hugs its content: one `ch` per displayed character plus the horizontal
 * padding and border of the input, never narrower than `spacing-8`.
 */
export const goToPage__input = vanillaStyle({
  flexShrink: 0,
  boxSizing: "border-box",
  width: `max(${varsThemeBase.spacing[8]}, calc(${goToPageCharsVar} * 1ch + ${varsThemeBase.spacing[2]} * 2 + ${varsThemeBase.shape.border.width[1]} * 2))`,
});
