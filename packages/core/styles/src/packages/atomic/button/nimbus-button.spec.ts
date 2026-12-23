import type {
  ComplexStyleRule,
  StyleRule,
  createTheme as CreateTheme,
  styleVariants as StyleVariants,
} from "@vanilla-extract/css";
import tokens from "@nimbus-ds/tokens/dist/js/tokens";

import { vars } from "../../../themes/contract.css";
import { globalTheme } from "../../../themes/globals.css";
import dark from "../../../themes/nimbus-theme-dark.css";
import next from "../../../themes/nimbus-theme-next.css";
import nextDark from "../../../themes/nimbus-theme-nextDark.css";
import nextNorteui from "../../../themes/nimbus-theme-nextNorteui.css";
import nextNorteuiDark from "../../../themes/nimbus-theme-nextNorteuiDark.css";
import "./nimbus-button.css";
import type { appearance } from "./nimbus-button.css";

type VanillaExtract = {
  createTheme: typeof CreateTheme;
  styleVariants: typeof StyleVariants;
};

type Captured = {
  themeTokens: Record<string, unknown>;
  variants: Record<string, ComplexStyleRule>;
};

// jest.mock is hoisted above the imports, so the captured values live inside
// the mock factory and are read back with jest.requireMock.
jest.mock("@vanilla-extract/css", () => {
  const actual = jest.requireActual<VanillaExtract>("@vanilla-extract/css");
  const captured: Captured = { themeTokens: {}, variants: {} };
  return {
    ...actual,
    captured,
    createTheme: (...args: Parameters<typeof actual.createTheme>) => {
      const className = actual.createTheme(...args);
      const [, tokens] = args;
      captured.themeTokens[className] = tokens;
      return className;
    },
    styleVariants: (
      styleMap: Record<string, ComplexStyleRule>,
      debugId?: string
    ) => {
      Object.assign(captured.variants, styleMap);
      return actual.styleVariants(styleMap, debugId);
    },
  };
});

const { captured } = jest.requireMock<{ captured: Captured }>(
  "@vanilla-extract/css"
);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const valueAt = (source: unknown, path: string[]): unknown =>
  path.reduce<unknown>(
    (node, key) => (isRecord(node) ? node[key] : undefined),
    source
  );

type DisabledText = {
  filled: unknown;
  transparent: unknown;
  aiSecondary: unknown;
};

const disabledTextOf = (button: unknown): DisabledText => ({
  filled: valueAt(button, ["disabledText"]),
  transparent: valueAt(button, ["transparent", "disabledText"]),
  aiSecondary: valueAt(button, ["aiSecondary", "disabledText"]),
});

const themeButton = (themeClassName: string) =>
  valueAt(captured.themeTokens[themeClassName], ["components", "button"]);

// Each Button appearance is declared as [base, rule]: return the rule object.
const ruleOf = (name: keyof typeof appearance): StyleRule | undefined => {
  const variant = captured.variants[name];
  const rule = Array.isArray(variant) ? variant[1] : variant;
  return typeof rule === "object" && !Array.isArray(rule) ? rule : undefined;
};

const { textDisabled } = vars.colors.neutral;
const palette = tokens.color.light;

describe("GIVEN the disabled Button label color", () => {
  const legacy: DisabledText = {
    filled: textDisabled,
    transparent: textDisabled,
    aiSecondary: textDisabled,
  };

  describe("WHEN the theme is not Norte UI", () => {
    it("THEN base keeps neutral.textDisabled", () => {
      expect(disabledTextOf(globalTheme.components.button)).toEqual(legacy);
    });

    it.each([
      ["dark", dark],
      ["next", next],
      ["next-dark", nextDark],
    ])("THEN %s keeps neutral.textDisabled", (_theme, themeClassName) => {
      expect(disabledTextOf(themeButton(themeClassName))).toEqual(legacy);
    });
  });

  describe("WHEN the theme is Norte UI", () => {
    it("THEN next-norteui uses the neutral 30 step on every Button", () => {
      const neutral30 = palette["norteui-neutral"]["30"].value;
      expect(disabledTextOf(themeButton(nextNorteui))).toEqual({
        filled: neutral30,
        transparent: neutral30,
        aiSecondary: neutral30,
      });
    });

    it("THEN next-norteui-dark only lightens the label on the dark fills", () => {
      expect(disabledTextOf(themeButton(nextNorteuiDark))).toEqual({
        filled: palette.neutral["80"].value,
        transparent: textDisabled,
        aiSecondary: textDisabled,
      });
    });
  });

  describe("WHEN an appearance sets its own disabled color", () => {
    const { button } = vars.components;

    it.each<[keyof typeof appearance, string]>([
      ["transparent", button.transparent.disabledText],
      ["ai-primary", button.disabledText],
      ["ai-secondary", button.aiSecondary.disabledText],
    ])("THEN %s reads it from the theme", (name, expected) => {
      expect(ruleOf(name)?.[":disabled"]?.color).toBe(expected);
    });
  });
});
