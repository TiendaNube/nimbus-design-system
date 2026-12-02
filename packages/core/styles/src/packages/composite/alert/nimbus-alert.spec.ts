import type {
  GlobalStyleRule,
  createTheme as CreateTheme,
  globalStyle as GlobalStyle,
} from "@vanilla-extract/css";
import { vars } from "../../../themes/contract.css";
import { globalTheme } from "../../../themes/globals.css";
import dark from "../../../themes/nimbus-theme-dark.css";
import next from "../../../themes/nimbus-theme-next.css";
import nextDark from "../../../themes/nimbus-theme-nextDark.css";
import nextNorteui from "../../../themes/nimbus-theme-nextNorteui.css";
import nextNorteuiDark from "../../../themes/nimbus-theme-nextNorteuiDark.css";
import * as styles from "./nimbus-alert.css";

type VanillaExtract = {
  createTheme: typeof CreateTheme;
  globalStyle: typeof GlobalStyle;
};

type Captured = {
  themeTokens: Record<string, unknown>;
  globalRules: Record<string, GlobalStyleRule>;
};

// jest.mock is hoisted above the imports, so the captured values live inside
// the mock factory and are read back with jest.requireMock.
jest.mock("@vanilla-extract/css", () => {
  const actual = jest.requireActual<VanillaExtract>("@vanilla-extract/css");
  const captured: Captured = { themeTokens: {}, globalRules: {} };
  return {
    ...actual,
    captured,
    createTheme: (...args: Parameters<typeof actual.createTheme>) => {
      const className = actual.createTheme(...args);
      const [, tokens] = args;
      captured.themeTokens[className] = tokens;
      return className;
    },
    globalStyle: (selector: string, rule: GlobalStyleRule) => {
      captured.globalRules[selector] = rule;
      return actual.globalStyle(selector, rule);
    },
  };
});

const { captured } = jest.requireMock<{ captured: Captured }>(
  "@vanilla-extract/css"
);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const alertOf = (themeClassName: string): unknown => {
  const tokens = captured.themeTokens[themeClassName];
  const components = isRecord(tokens) ? tokens.components : undefined;
  return isRecord(components) ? components.alert : undefined;
};

const tones = ["neutral", "primary", "success", "warning", "danger"] as const;

const alertVars = vars.components.alert;

describe("GIVEN the Alert theme values", () => {
  describe("WHEN the theme is base, dark, next or next-dark", () => {
    it("THEN base keeps the Alert shape, spacing and title it had", () => {
      expect(globalTheme.components.alert).toEqual({
        padding: vars.spacing[4],
        gap: vars.spacing[4],
        borderRadius: vars.shape.border.radius[2],
        icon: { padding: "0", borderRadius: "0" },
        title: {
          fontSize: vars.fontSize.title.h6,
          lineHeight: vars.spacing[4],
          fontWeight: vars.fontWeight.title,
        },
        body: { gap: vars.spacing[2] },
        content: { gap: vars.spacing[4] },
        close: { padding: vars.spacing[4] },
        skeleton: { height: "4.875rem", borderRadius: "0.5rem" },
        neutral: {
          borderColor: vars.colors.neutral.surfaceHighlight,
          icon: { background: "transparent" },
        },
        primary: { icon: { background: "transparent" } },
        success: { icon: { background: "transparent" } },
        warning: { icon: { background: "transparent" } },
        danger: { icon: { background: "transparent" } },
      });
    });

    it.each([
      ["dark", dark],
      ["next", next],
      ["next-dark", nextDark],
    ])("THEN %s uses the same values as base", (_name, themeClassName) => {
      expect(alertOf(themeClassName)).toEqual(globalTheme.components.alert);
    });
  });

  describe("WHEN the theme is next-norteui or next-norteui-dark", () => {
    it.each([
      ["next-norteui", nextNorteui],
      ["next-norteui-dark", nextNorteuiDark],
    ])("THEN %s uses the Norte UI Alert values", (_name, themeClassName) => {
      expect(alertOf(themeClassName)).toEqual({
        padding: vars.spacing[3],
        gap: vars.spacing[3],
        borderRadius: vars.shape.border.radius[3],
        icon: {
          padding: vars.spacing[1],
          borderRadius: vars.shape.border.radius[2],
        },
        title: {
          fontSize: vars.fontSize.body.base,
          lineHeight: vars.lineWeight.body.base,
          fontWeight: vars.fontWeight.bold,
        },
        body: { gap: "0" },
        content: { gap: vars.spacing[2] },
        close: {
          padding: `calc(${vars.spacing[3]} - ${vars.shape.border.width[1]})`,
        },
        skeleton: {
          height: "6.125rem",
          borderRadius: vars.shape.border.radius[1],
        },
        neutral: {
          borderColor: vars.colors.neutral.interactive,
          icon: { background: vars.colors.neutral.surfaceHighlight },
        },
        primary: { icon: { background: vars.colors.primary.surfaceHighlight } },
        success: { icon: { background: vars.colors.success.surfaceHighlight } },
        warning: { icon: { background: vars.colors.warning.surfaceHighlight } },
        danger: { icon: { background: vars.colors.danger.surfaceHighlight } },
      });
    });
  });
});

describe("GIVEN the Alert styles", () => {
  describe("WHEN styling the icon of each appearance", () => {
    it.each(tones)(
      "THEN the %s icon box reads its padding, radius and background from the theme",
      (tone) => {
        const selector = `${styles.appearance[tone]} > ${styles.container} > :first-child`;
        expect(captured.globalRules[selector]).toEqual({
          padding: alertVars.icon.padding,
          borderRadius: alertVars.icon.borderRadius,
          backgroundColor: alertVars[tone].icon.background,
        });
      }
    );
  });

  describe("WHEN styling the title", () => {
    it("THEN the h6 title reads its size, line height and weight from the theme", () => {
      expect(captured.globalRules[`${styles.container__body} > h6`]).toEqual({
        fontSize: alertVars.title.fontSize,
        lineHeight: alertVars.title.lineHeight,
        fontWeight: alertVars.title.fontWeight,
      });
    });
  });
});
