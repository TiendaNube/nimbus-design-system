import type {
  GlobalStyleRule,
  StyleRule,
  globalStyle as GlobalStyle,
  style as Style,
} from "@vanilla-extract/css";
import dark from "../../../themes/nimbus-theme-dark.css";
import next from "../../../themes/nimbus-theme-next.css";
import nextDark from "../../../themes/nimbus-theme-nextDark.css";
import nextNorteui from "../../../themes/nimbus-theme-nextNorteui.css";
import nextNorteuiDark from "../../../themes/nimbus-theme-nextNorteuiDark.css";
import { styles } from "./nimbus-card.css";

type Captured = {
  styles: Record<string, StyleRule>;
  globals: Record<string, GlobalStyleRule>;
};

// jest.mock is hoisted above the imports, so the captured rules live inside
// the mock factory and are read back with jest.requireMock.
jest.mock("@vanilla-extract/css", () => {
  const actual = jest.requireActual<{
    style: typeof Style;
    globalStyle: typeof GlobalStyle;
  }>("@vanilla-extract/css");
  const captured: Captured = { styles: {}, globals: {} };
  return {
    ...actual,
    captured,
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

// The selector each Norte UI rule must use: under a Norte UI theme class, and
// not past a nested dark, next or next-dark theme class.
const inNorteUi = (selector: string) =>
  [nextNorteui, nextNorteuiDark]
    .map(
      (themeClass) =>
        `${themeClass} ${selector}:not(${themeClass} :is(${dark}, ${next}, ${nextDark}) *)`
    )
    .join(", ");

describe("GIVEN the Card styles", () => {
  describe("WHEN reading the title row rule", () => {
    const rule = captured.styles[styles.container__header__withTitle];

    it("THEN declares the row only under Norte UI", () => {
      expect(Object.keys(rule)).toEqual(["selectors"]);
      expect(Object.keys(rule.selectors ?? {})).toEqual([inNorteUi("&")]);
    });
  });

  describe("WHEN reading the title rule", () => {
    const rule = captured.styles[styles.container__header__title];

    it("THEN declares the title size only under Norte UI", () => {
      expect(Object.keys(rule)).toEqual(["selectors"]);
      expect(Object.keys(rule.selectors ?? {})).toEqual([inNorteUi("div > &")]);
    });

    it("THEN does not set flex, which only applies inside the title row", () => {
      const declarations = Object.values(rule.selectors ?? {})[0];
      expect(declarations).not.toHaveProperty("flex");
      expect(declarations).not.toHaveProperty("minWidth");
    });
  });

  describe("WHEN reading the flex of a title inside the title row", () => {
    const selector = inNorteUi(
      `${styles.container__header__withTitle} > ${styles.container__header__title}`
    );

    it("THEN only matches a title that is a child of the title row", () => {
      expect(captured.globals[selector]).toEqual({
        flex: "1 1 10rem",
        minWidth: 0,
      });
    });
  });
});
