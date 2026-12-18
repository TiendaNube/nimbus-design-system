import type {
  GlobalStyleRule,
  StyleRule,
  globalStyle as GlobalStyle,
  style as Style,
} from "@vanilla-extract/css";
import { inNorteUi } from "../../../themes/inNorteUi";
import { styles, modalHeaderSprinkle } from "./nimbus-modal.css";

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

describe("GIVEN the Modal styles", () => {
  describe("WHEN reading the Modal.Footer rule", () => {
    const rule = captured.styles[styles.container__footer];
    const selectors = rule.selectors ?? {};

    it("THEN declares the padding and the divider only under Norte UI", () => {
      expect(Object.keys(rule).sort()).toEqual([
        "display",
        "gap",
        "justifyContent",
        "selectors",
      ]);
      expect(Object.keys(selectors)).toEqual([
        inNorteUi("&"),
        inNorteUi("&::before"),
      ]);
      expect(selectors[inNorteUi("&")]).toHaveProperty("paddingTop");
    });

    it("THEN positions the divider against the footer, not the Modal", () => {
      expect(selectors[inNorteUi("&")]).toHaveProperty("position", "relative");
      const divider = selectors[inNorteUi("&::before")];
      expect(divider).toMatchObject({
        position: "absolute",
        left: "50%",
        width: "100%",
        transform: "translateX(-50%)",
      });
      expect(divider).not.toHaveProperty("right");
    });

    it("THEN widens the divider by the Modal padding on each side", () => {
      const divider = selectors[inNorteUi("&::before")] as { padding: string };
      expect(divider.padding).toMatch(/^0 var\(--padding-xs__\w+, 0px\)$/);
    });
  });

  describe("WHEN reading the Modal.Header title rule", () => {
    const rule = captured.styles[modalHeaderSprinkle.title];

    it("THEN declares the title size only under Norte UI", () => {
      expect(Object.keys(rule)).toEqual(["selectors"]);
      expect(Object.keys(rule.selectors ?? {})).toEqual([
        inNorteUi("&", " div > "),
      ]);
    });

    it("THEN no rule targets every h4 of the header, so `tag` keeps its typography", () => {
      const headerRules = Object.keys(captured.globals).filter((selector) =>
        selector.includes(modalHeaderSprinkle.content)
      );
      expect(headerRules).toEqual([]);
    });
  });
});
