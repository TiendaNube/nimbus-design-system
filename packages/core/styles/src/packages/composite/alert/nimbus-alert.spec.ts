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

const alertVars = vars.components.alert;

describe("GIVEN the Alert theme values", () => {
  describe("WHEN the theme is base, dark, next or next-dark", () => {
    it("THEN base keeps the Alert shape, spacing and title it had", () => {
      expect(globalTheme.components.alert).toEqual({
        padding: vars.spacing[4],
        gap: vars.spacing[4],
        borderRadius: vars.shape.border.radius[2],
        borderWidth: vars.shape.border.width[1],
        title: {
          fontSize: vars.fontSize.title.h6,
          lineHeight: vars.spacing[4],
          fontWeight: vars.fontWeight.title,
        },
        body: { gap: vars.spacing[2] },
        content: {
          gap: vars.spacing[4],
          fontSize: vars.fontSize.body.base,
          lineHeight: vars.lineWeight.body.base,
        },
        close: {
          padding: vars.spacing[4],
          neutral: { hoverBackground: vars.colors.neutral.surfaceHighlight },
        },
        skeleton: { height: "4.875rem", borderRadius: "0.5rem" },
        neutral: { background: vars.colors.neutral.surface },
        primary: { background: vars.colors.primary.surface },
        success: { background: vars.colors.success.surface },
        warning: { background: vars.colors.warning.surface },
        danger: { background: vars.colors.danger.surface },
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
    const closePadding = `calc(${vars.spacing[3]} - ${vars.shape.border.width[1]})`;
    const norteShape = {
      padding: vars.spacing[3],
      gap: vars.spacing[3],
      borderRadius: vars.shape.border.radius[3],
      borderWidth: "0",
      title: {
        fontSize: vars.fontSize.body.base,
        lineHeight: vars.lineWeight.body.base,
        fontWeight: vars.fontWeight.medium,
      },
      body: { gap: vars.spacing[1] },
      content: {
        gap: vars.spacing[2],
        fontSize: vars.fontSize.body.caption,
        lineHeight: vars.lineWeight.body.caption,
      },
      skeleton: {
        height: "6rem",
        borderRadius: vars.shape.border.radius[3],
      },
    };

    it("THEN next-norteui uses the Norte UI Alert values and backgrounds", () => {
      expect(alertOf(nextNorteui)).toEqual({
        ...norteShape,
        close: {
          padding: closePadding,
          neutral: { hoverBackground: vars.colors.neutral.interactive },
        },
        neutral: { background: vars.colors.neutral.surfaceHighlight },
        primary: { background: vars.colors.primary.surfaceDisabled },
        success: { background: vars.colors.success.surfaceDisabled },
        warning: { background: vars.colors.warning.surfaceDisabled },
        danger: { background: vars.colors.danger.surfaceDisabled },
      });
    });

    it("THEN next-norteui-dark uses the Norte UI Alert values with the default backgrounds", () => {
      expect(alertOf(nextNorteuiDark)).toEqual({
        ...norteShape,
        close: {
          padding: closePadding,
          neutral: { hoverBackground: vars.colors.neutral.surfaceHighlight },
        },
        neutral: { background: vars.colors.neutral.surface },
        primary: { background: vars.colors.primary.surface },
        success: { background: vars.colors.success.surface },
        warning: { background: vars.colors.warning.surface },
        danger: { background: vars.colors.danger.surface },
      });
    });
  });
});

describe("GIVEN the Alert styles", () => {
  describe("WHEN styling the title", () => {
    it("THEN the h6 title reads its size, line height and weight from the theme, in the body or in the title row", () => {
      expect(
        captured.globalRules[
          `${styles.container__body} > h6, ${styles.container__title} > h6`
        ]
      ).toEqual({
        fontSize: alertVars.title.fontSize,
        lineHeight: alertVars.title.lineHeight,
        fontWeight: alertVars.title.fontWeight,
      });
    });
  });
});
