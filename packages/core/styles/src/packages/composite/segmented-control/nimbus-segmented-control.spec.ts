import type {
  StyleRule,
  createTheme as CreateTheme,
  style as Style,
  styleVariants as StyleVariants
} from "@vanilla-extract/css";
import { globalTheme, varsThemeBase } from "../../../themes";
import { inNorteUi } from "../../../themes/inNorteUi";
import { segmentedControlNorteui } from "../../../themes/segmentedControlNorteui";
import nextNorteuiDark from "../../../themes/nimbus-theme-nextNorteuiDark.css";
import { segmentedControl } from ".";

type Captured = Record<string, StyleRule>;
type Variants = Record<string, (string | StyleRule)[]>;
type ThemeTokens = { components: typeof globalTheme.components };
type Mocked = { captured: Captured; themes: Record<string, ThemeTokens> };
type Rule = Record<string, Record<string, unknown>> & Record<string, unknown>;

// jest.mock is hoisted above the imports, so the captured rules and theme
// values live inside the mock factory and are read back with jest.requireMock.
jest.mock("@vanilla-extract/css", () => {
  const actual = jest.requireActual<{
    createTheme: typeof CreateTheme;
    style: typeof Style;
    styleVariants: typeof StyleVariants;
  }>("@vanilla-extract/css");
  const captured: Captured = {};
  const themes: Record<string, unknown> = {};
  return {
    ...actual,
    captured,
    themes,
    style: (rule: StyleRule, debugId?: string) => {
      const className = actual.style(rule, debugId);
      captured[className] = rule;
      return className;
    },
    // Each variant is [base class, own rule]: keeps the own rule under the
    // class list of the variant.
    styleVariants: (variants: Variants, debugId?: string) => {
      const classNames = actual.styleVariants(variants, debugId);
      Object.keys(variants).forEach((name) => {
        const own = variants[name].find((part) => typeof part !== "string");
        if (own) captured[classNames[name]] = own as StyleRule;
      });
      return classNames;
    },
    createTheme: (...args: unknown[]) => {
      const className = (actual.createTheme as (...a: unknown[]) => string)(
        ...args
      );
      // (contract, values, debugId): the build adds the debug id.
      [, themes[className]] = args;
      return className;
    }
  };
});

const { captured, themes } = jest.requireMock<Mocked>("@vanilla-extract/css");

const buttonVars = varsThemeBase.components.segmentedControl.button;
const { colors } = varsThemeBase;
const { appearance, fullWidth } =
  segmentedControl.subcomponents.button.classnames;
const FORCED_COLORS = "(forced-colors: active)";

describe("GIVEN the SegmentedControl styles", () => {
  describe("WHEN reading the container rule", () => {
    const rule = captured[segmentedControl.classnames.container];

    it("THEN declares nothing outside Norte UI, so the Box props keep the look", () => {
      expect(Object.keys(rule)).toEqual(["selectors"]);
      expect(Object.keys(rule.selectors ?? {})).toEqual([inNorteUi("&")]);
    });

    it("THEN adds the background, the border and the padding under Norte UI", () => {
      expect(
        Object.keys(rule.selectors?.[inNorteUi("&")] ?? {}).sort()
      ).toEqual([
        "backgroundColor",
        "borderColor",
        "borderStyle",
        "borderWidth",
        "padding"
      ]);
    });
  });

  describe("WHEN reading the segment base rule", () => {
    // The class list of a variant includes the base class.
    const baseClass = appearance.default
      .split(" ")
      .find((className) => captured[className]);
    const rule = captured[baseClass ?? ""] as Rule;

    it.each([
      ["height", buttonVars.height],
      ["padding", buttonVars.padding],
      ["borderRadius", buttonVars.borderRadius],
      ["borderWidth", buttonVars.borderWidth],
      ["fontSize", buttonVars.fontSize],
      ["lineHeight", buttonVars.lineHeight],
      ["fontWeight", buttonVars.fontWeight]
    ])("THEN reads %s from the theme", (property, value) => {
      expect(rule[property]).toBe(value);
    });

    it("THEN draws the focus ring from the theme, and as an outline in forced colors", () => {
      expect(rule[":focus-visible"]).toEqual({
        boxShadow: buttonVars.focus.boxShadow,
        outline: "none"
      });
      expect(rule["@media"][FORCED_COLORS]).toEqual({
        selectors: { "&:focus-visible": { outline: "2px solid Highlight" } }
      });
    });
  });

  describe("WHEN reading the default segment rule", () => {
    const rule = captured[appearance.default] as Rule;

    it("THEN reads the background of each state from the theme", () => {
      expect(rule.background).toBe(buttonVars.default.background);
      expect(rule[":hover"].background).toBe(
        buttonVars.default.hover.background
      );
      expect(rule[":active"].background).toBe(
        buttonVars.default.pressed.background
      );
      expect(rule[":disabled"].background).toBe(
        buttonVars.default.disabled.background
      );
    });
  });

  describe("WHEN reading the selected segment rule", () => {
    const rule = captured[appearance.selected] as Rule;

    it("THEN reads the background, shadow and text of each state from the theme", () => {
      expect(rule.background).toBe(buttonVars.selected.background);
      expect(rule.boxShadow).toBe(buttonVars.selected.boxShadow);
      expect(rule[":hover"]).toMatchObject({
        background: buttonVars.selected.hover.background,
        color: buttonVars.selected.hover.color
      });
      expect(rule[":active"]).toMatchObject({
        background: buttonVars.selected.pressed.background,
        color: buttonVars.selected.pressed.color
      });
      expect(rule[":disabled"].background).toBe(
        buttonVars.selected.disabled.background
      );
    });

    it("THEN outlines it in forced colors, with a wider outline when focused", () => {
      expect(rule["@media"][FORCED_COLORS]).toEqual({
        outline: "2px solid Highlight",
        outlineOffset: "-2px",
        selectors: {
          "&:focus-visible": {
            outline: "4px solid Highlight",
            outlineOffset: "-2px"
          }
        }
      });
    });
  });

  describe("WHEN reading the full-width segment rule", () => {
    const rule = captured[fullWidth] as Record<string, string>;

    it("THEN reads its height and padding from the theme", () => {
      expect(rule.height).toMatch(
        /^var\(--nimbus-components-segmentedControl-button-fullWidth-height\)$/
      );
      expect(rule.padding).toMatch(
        /^var\(--nimbus-components-segmentedControl-button-fullWidth-padding\)$/
      );
    });
  });
});

describe("GIVEN the SegmentedControl theme values", () => {
  describe("WHEN reading the values every theme starts from", () => {
    const { button, skeleton } = globalTheme.components.segmentedControl;

    it("THEN keeps the 32px segment with the base text and a 1px border", () => {
      expect(button).toMatchObject({
        height: "2rem",
        padding: `${varsThemeBase.spacing[2]} ${varsThemeBase.spacing[2]}`,
        borderRadius: varsThemeBase.shape.border.radius[2],
        borderWidth: varsThemeBase.shape.border.width[1],
        fontSize: varsThemeBase.fontSize.body.base,
        lineHeight: varsThemeBase.lineWeight.body.base,
        fontWeight: varsThemeBase.fontWeight.medium,
        focus: { boxShadow: varsThemeBase.utils.focus },
        fullWidth: {
          height: "2rem",
          padding: `${varsThemeBase.spacing[2]} ${varsThemeBase.spacing[2]}`
        }
      });
      expect(button.default.background).toBe(colors.neutral.surface);
      expect(button.selected.background).toBe(colors.primary.surface);
      expect(button.selected.boxShadow).toBe("none");
    });

    it("THEN keeps the previous skeleton size", () => {
      expect(skeleton).toEqual({
        height: "2rem",
        borderRadius: "0.5rem"
      });
    });
  });

  describe("WHEN reading the Norte UI values", () => {
    const { button, skeleton } = segmentedControlNorteui;

    it("THEN has a 20px borderless segment (24px when full width) with caption text", () => {
      expect(button).toMatchObject({
        height: "1.25rem",
        padding: `${varsThemeBase.spacing["0-5"]} ${varsThemeBase.spacing["1-5"]}`,
        borderRadius: varsThemeBase.shape.border.radius[1],
        borderWidth: "0",
        fontSize: varsThemeBase.fontSize.body.caption,
        lineHeight: varsThemeBase.lineWeight.body.caption,
        fontWeight: varsThemeBase.fontWeight.regular,
        focus: {
          boxShadow: varsThemeBase.components.input.neutral.focus.boxShadow
        },
        fullWidth: {
          height: "1.5rem",
          padding: `${varsThemeBase.spacing[1]} ${varsThemeBase.spacing[4]}`
        }
      });
    });

    it("THEN shows each state in the background", () => {
      expect(button.default).toEqual({
        background: colors.neutral.surfaceDisabled,
        hover: { background: colors.neutral.surfaceHighlight },
        pressed: { background: colors.neutral.interactive },
        disabled: { background: colors.neutral.surfaceDisabled }
      });
      expect(button.selected).toEqual({
        background: colors.neutral.background,
        boxShadow: "none",
        hover: {
          background: colors.primary.surface,
          color: colors.primary.interactive
        },
        pressed: {
          background: colors.primary.surfaceDisabled,
          color: colors.primary.interactivePressed
        },
        disabled: { background: colors.neutral.surfaceDisabled }
      });
    });

    it("THEN sizes the skeleton as the segment", () => {
      expect(skeleton).toEqual({
        height: button.height,
        borderRadius: button.borderRadius
      });
    });
  });

  describe("WHEN reading the next-norteui-dark values", () => {
    const { button } = themes[nextNorteuiDark].components.segmentedControl;

    it("THEN keeps the hovered selected text readable on the dark surface", () => {
      expect(button.selected.hover).toEqual({
        background: colors.primary.surface,
        color: colors.primary.interactiveHover
      });
    });

    it("THEN reuses the other Norte UI values", () => {
      expect(button.default).toEqual(segmentedControlNorteui.button.default);
      expect(button.selected.pressed).toEqual(
        segmentedControlNorteui.button.selected.pressed
      );
      expect(button.height).toBe(segmentedControlNorteui.button.height);
    });
  });
});
