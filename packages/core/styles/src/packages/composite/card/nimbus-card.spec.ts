import type { StyleRule, style as Style } from "@vanilla-extract/css";
import nextNorteui from "../../../themes/nimbus-theme-nextNorteui.css";
import nextNorteuiDark from "../../../themes/nimbus-theme-nextNorteuiDark.css";
import { styles } from "./nimbus-card.css";

type Captured = Record<string, StyleRule>;

// jest.mock is hoisted above the imports, so the captured rules live inside
// the mock factory and are read back with jest.requireMock.
jest.mock("@vanilla-extract/css", () => {
  const actual = jest.requireActual<{ style: typeof Style }>(
    "@vanilla-extract/css"
  );
  const captured: Captured = {};
  return {
    ...actual,
    captured,
    style: (rule: StyleRule, debugId?: string) => {
      const className = actual.style(rule, debugId);
      captured[className] = rule;
      return className;
    },
  };
});

const { captured } = jest.requireMock<{ captured: Captured }>(
  "@vanilla-extract/css"
);

const NORTE_UI_ONLY = [
  "container__header__withTitle",
  "container__header__title",
] as const;

describe("GIVEN the Card styles", () => {
  describe.each(NORTE_UI_ONLY)("WHEN reading the %s rule", (name) => {
    const rule = captured[styles[name]];

    it("THEN declares nothing outside its selectors", () => {
      expect(Object.keys(rule)).toEqual(["selectors"]);
    });

    it("THEN every selector is scoped to both Norte UI theme classes", () => {
      const selectors = Object.keys(rule.selectors ?? {});
      expect(selectors.length).toBeGreaterThan(0);
      selectors.forEach((selector) => {
        const parts = selector.split(", ");
        expect(parts).toHaveLength(2);
        expect(parts[0].startsWith(`${nextNorteui} `)).toBe(true);
        expect(parts[1].startsWith(`${nextNorteuiDark} `)).toBe(true);
      });
    });
  });
});
