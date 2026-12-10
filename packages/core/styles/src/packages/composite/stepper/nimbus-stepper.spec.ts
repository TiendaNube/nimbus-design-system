import type {
  GlobalStyleRule,
  StyleRule,
  createTheme as CreateTheme,
  globalStyle as GlobalStyle,
  style as Style,
} from "@vanilla-extract/css";
import { vars } from "../../../themes/contract.css";
import { globalTheme } from "../../../themes/globals.css";
import { stepperNorteui } from "../../../themes/stepperNorteui";
import dark from "../../../themes/nimbus-theme-dark.css";
import next from "../../../themes/nimbus-theme-next.css";
import nextDark from "../../../themes/nimbus-theme-nextDark.css";
import nextNorteui from "../../../themes/nimbus-theme-nextNorteui.css";
import nextNorteuiDark from "../../../themes/nimbus-theme-nextNorteuiDark.css";
import { varsThemeBase } from "../../../themes";
import { inNorteUi } from "../../../themes/inNorteUi";
import { styles } from "./nimbus-stepper.css";

type Captured = {
  themeTokens: Record<string, unknown>;
  styles: Record<string, StyleRule>;
  globals: Record<string, GlobalStyleRule>;
};

// jest.mock is hoisted above the imports, so the captured values live inside
// the mock factory and are read back with jest.requireMock.
jest.mock("@vanilla-extract/css", () => {
  const actual = jest.requireActual<{
    createTheme: typeof CreateTheme;
    style: typeof Style;
    globalStyle: typeof GlobalStyle;
  }>("@vanilla-extract/css");
  const captured: Captured = { themeTokens: {}, styles: {}, globals: {} };
  return {
    ...actual,
    captured,
    createTheme: (...args: Parameters<typeof actual.createTheme>) => {
      const className = actual.createTheme(...args);
      const [, tokens] = args;
      captured.themeTokens[className] = tokens;
      return className;
    },
    style: (rule: StyleRule, debugId?: string) => {
      const className = actual.style(rule, debugId);
      captured.styles[className] = rule;
      return className;
    },
    globalStyle: (selector: string, rule: GlobalStyleRule) => {
      captured.globals[selector] = rule;
      return actual.globalStyle(selector, rule);
    },
  };
});

const { captured } = jest.requireMock<{ captured: Captured }>(
  "@vanilla-extract/css"
);

const stepperVars = varsThemeBase.components.stepper;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const stepperOf = (themeClassName: string): unknown => {
  const tokens = captured.themeTokens[themeClassName];
  if (!isRecord(tokens) || !isRecord(tokens.components)) return undefined;
  return tokens.components.stepper;
};

// vanilla-extract adds the "." to known class names when it writes the CSS,
// so the rules hold bare names. This builds the CSS form for matches().
const themeClasses = [dark, next, nextDark, nextNorteui, nextNorteuiDark];
const toCss = (selector: string) =>
  [...themeClasses, ...Object.values(styles)]
    .sort((a, b) => b.length - a.length)
    .reduce(
      (css, className) => css.split(className).join(`.${className}`),
      selector
    );

// Builds nested theme wrappers (outermost first) around a step item.
const renderInThemes = (themes: string[]) => {
  document.body.innerHTML = "";
  const parent = themes.reduce<HTMLElement>((outer, themeClass) => {
    const wrapper = document.createElement("div");
    wrapper.className = themeClass;
    outer.appendChild(wrapper);
    return wrapper;
  }, document.body);
  const item = document.createElement("div");
  item.className = styles.item;
  parent.appendChild(item);
  return item;
};

describe("GIVEN the Stepper theme values", () => {
  describe("WHEN reading the values for base, dark, next and next-dark", () => {
    it("THEN base keeps the values the Stepper had before", () => {
      expect(globalTheme.components.stepper).toEqual({
        icon: {
          borderRadius: vars.shape.border.radius.full,
          pending: {
            background: vars.colors.neutral.surfaceDisabled,
            color: vars.colors.neutral.textDisabled,
          },
          completed: {
            color: vars.colors.success.textHigh,
            hover: { color: vars.colors.success.textHigh },
          },
          started: {
            focus: { background: vars.colors.neutral.surfaceDisabled },
          },
          focus: { boxShadow: vars.utils.focus },
        },
        label: { pending: { color: vars.colors.neutral.interactiveHover } },
      });
    });

    it.each([
      ["dark", dark],
      ["next", next],
      ["next-dark", nextDark],
    ])("THEN %s keeps the base Stepper values", (_theme, themeClassName) => {
      expect(stepperOf(themeClassName)).toEqual(globalTheme.components.stepper);
    });
  });

  describe("WHEN reading the values for Norte UI", () => {
    it("THEN the Norte UI Stepper has square steps, readable pending steps and the Input focus ring", () => {
      expect(stepperNorteui).toEqual({
        icon: {
          borderRadius: vars.shape.border.radius[2],
          pending: {
            background: vars.colors.neutral.surfaceHighlight,
            color: vars.colors.neutral.textLow,
          },
          completed: {
            color: vars.colors.success.textLow,
            hover: { color: vars.colors.success.textLow },
          },
          started: {
            focus: { background: vars.colors.neutral.surfaceHighlight },
          },
          focus: { boxShadow: vars.components.input.neutral.focus.boxShadow },
        },
        label: { pending: { color: vars.colors.neutral.textLow } },
      });
    });

    it("THEN next-norteui uses the Norte UI Stepper as is", () => {
      expect(stepperOf(nextNorteui)).toBe(stepperNorteui);
    });

    it("THEN next-norteui-dark only changes the pending background and the hover check color", () => {
      expect(stepperOf(nextNorteuiDark)).toEqual({
        ...stepperNorteui,
        icon: {
          ...stepperNorteui.icon,
          pending: {
            ...stepperNorteui.icon.pending,
            background: vars.colors.neutral.surface,
          },
          completed: {
            ...stepperNorteui.icon.completed,
            hover: { color: vars.colors.success.surface },
          },
        },
      });
    });
  });
});

describe("GIVEN the Stepper styles", () => {
  describe("WHEN reading the rules that take the theme values", () => {
    it("THEN the step icon takes the theme radius", () => {
      expect(captured.styles[styles.item__icon]).toMatchObject({
        borderRadius: stepperVars.icon.borderRadius,
      });
    });

    it("THEN a pending step takes the theme background and color", () => {
      expect(captured.styles[styles.item__icon_pending]).toEqual({
        backgroundColor: stepperVars.icon.pending.background,
        color: stepperVars.icon.pending.color,
      });
    });

    it("THEN a completed step takes the theme check color", () => {
      expect(captured.styles[styles.item__icon_completed]).toMatchObject({
        backgroundColor: varsThemeBase.colors.success.surfaceHighlight,
        color: stepperVars.icon.completed.color,
      });
    });

    it("THEN a pending label takes the theme color", () => {
      expect(captured.styles[styles.item__label_pending]).toEqual({
        color: stepperVars.label.pending.color,
      });
    });

    it("THEN a focused completed step keeps its fill and draws the theme ring", () => {
      expect(
        captured.globals[
          `${styles.item}:focus-visible ${styles.item__icon_completed}`
        ]
      ).toEqual({
        backgroundColor: varsThemeBase.colors.success.surfaceHighlight,
        boxShadow: stepperVars.icon.focus.boxShadow,
      });
    });

    it("THEN a focused started step takes the theme fill and ring", () => {
      expect(
        captured.globals[
          `${styles.item}:focus-visible ${styles.item__icon_started}`
        ]
      ).toEqual({
        backgroundColor: stepperVars.icon.started.focus.background,
        boxShadow: stepperVars.icon.focus.boxShadow,
      });
    });
  });

  describe("WHEN reading the Norte UI rules", () => {
    it("THEN the item drops the browser outline only under Norte UI", () => {
      expect(captured.globals[inNorteUi(styles.item)]).toEqual({
        outline: "none",
      });
    });

    it("THEN every focused step draws the theme focus ring on its icon", () => {
      const selector = inNorteUi(
        styles.item__icon,
        ` ${styles.item}:focus-visible `
      );
      expect(captured.globals[selector]).toEqual({
        boxShadow: stepperVars.icon.focus.boxShadow,
        "@media": {
          "(forced-colors: active)": { outline: "2px solid Highlight" },
        },
      });
    });

    it("THEN a hovered or pressed completed step takes the hover check color", () => {
      const selector = inNorteUi(
        styles.item__icon_completed,
        ` ${styles.item}:is(:hover, :active):not(:focus-visible) `
      );
      expect(captured.globals[selector]).toEqual({
        color: stepperVars.icon.completed.hover.color,
      });
    });

    it("THEN the label of the current step is medium weight", () => {
      expect(captured.globals[inNorteUi(styles.item__label_selected)]).toEqual({
        fontWeight: varsThemeBase.fontWeight.medium,
      });
    });
  });

  describe("WHEN reading the rules shared by every theme", () => {
    it("THEN no rule outside Norte UI removes the outline", () => {
      const outlineSelectors = Object.entries(captured.globals)
        .filter(([, rule]) => "outline" in rule)
        .map(([selector]) => selector);
      expect(outlineSelectors).toEqual([inNorteUi(styles.item)]);
    });
  });

  describe("WHEN themes are nested", () => {
    const cases: { name: string; themes: string[]; expected: boolean }[] = [
      { name: "no theme", themes: [], expected: false },
      { name: "Norte UI", themes: [nextNorteui], expected: true },
      { name: "Norte UI dark", themes: [nextNorteuiDark], expected: true },
      { name: "next", themes: [next], expected: false },
      { name: "Norte UI > next", themes: [nextNorteui, next], expected: false },
      { name: "Norte UI > dark", themes: [nextNorteui, dark], expected: false },
      {
        name: "next-dark > Norte UI",
        themes: [nextDark, nextNorteui],
        expected: true,
      },
    ];

    it.each(cases)(
      "THEN an item in $name drops the outline: $expected",
      ({ themes, expected }) => {
        const item = renderInThemes(themes);
        expect(item.matches(toCss(inNorteUi(styles.item)))).toBe(expected);
      }
    );
  });
});
