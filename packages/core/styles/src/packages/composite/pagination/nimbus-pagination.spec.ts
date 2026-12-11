import type { StyleRule, style as Style } from "@vanilla-extract/css";
import { inNorteUi } from "../../../themes/inNorteUi";
import * as styles from "./nimbus-pagination.css";

// jest.mock is hoisted above the imports, so the captured rules live inside
// the mock factory and are read back with jest.requireMock.
jest.mock("@vanilla-extract/css", () => {
  const actual = jest.requireActual<{ style: typeof Style }>(
    "@vanilla-extract/css"
  );
  const captured: { styles: Record<string, StyleRule> } = { styles: {} };
  return {
    ...actual,
    captured,
    style: (rule: StyleRule, debugId?: string) => {
      const className = actual.style(rule, debugId);
      captured.styles[className] = rule;
      return className;
    },
  };
});

const { captured } = jest.requireMock<{
  captured: { styles: Record<string, StyleRule> };
}>("@vanilla-extract/css");

const selectorsOf = (className: string) =>
  Object.keys(captured.styles[className].selectors ?? {});
const declarationsOf = (className: string, selector: string) =>
  (captured.styles[className].selectors ?? {})[selector];

describe("GIVEN the Pagination Norte UI styles", () => {
  describe("WHEN reading the rules of the button classes", () => {
    it("THEN declares them only under Norte UI", () => {
      [
        styles.button,
        styles.button__current,
        styles.button__dots,
        styles.button__page,
        styles.container__arrowsOnly,
      ].forEach((className) => {
        const rule = captured.styles[className];
        expect(Object.keys(rule)).toEqual(["selectors"]);
      });
      expect(selectorsOf(styles.button)).toEqual([inNorteUi("&")]);
      expect(selectorsOf(styles.button__dots)).toEqual([inNorteUi("&")]);
      expect(selectorsOf(styles.container__arrowsOnly)).toEqual([
        inNorteUi("&"),
      ]);
    });

    it("THEN sizes every button to at least 32px and takes the border out of the padding", () => {
      const rule = declarationsOf(styles.button, inNorteUi("&")) as {
        minWidth: string;
        paddingInline: string;
      };
      expect(rule.minWidth).toMatch(/^var\(--nimbus-spacing-8\)$/);
      expect(rule.paddingInline).toMatch(
        /^calc\(var\(--nimbus-spacing-3\) - var\(--nimbus-shape-border-width-1\)\)$/
      );
    });

    it("THEN gives the current page and the dots the narrower padding", () => {
      [styles.button__current, styles.button__dots].forEach((className) => {
        const rule = declarationsOf(className, inNorteUi("&")) as {
          paddingInline: string;
        };
        expect(rule.paddingInline).toMatch(
          /^calc\(var\(--nimbus-spacing-2\) - var\(--nimbus-shape-border-width-1\)\)$/
        );
      });
    });
  });

  describe("WHEN reading the hover rules", () => {
    const hover = inNorteUi("&:hover");

    it("THEN fills a page that is not the current one with primary.interactivePressed", () => {
      expect(selectorsOf(styles.button__page)).toEqual([
        hover,
        inNorteUi("&:active"),
      ]);
      expect(declarationsOf(styles.button__page, hover)).toMatchObject({
        background: "var(--nimbus-colors-primary-interactivePressed)",
        color: "var(--nimbus-colors-neutral-background)",
      });
    });

    it("THEN keeps the Button transparent pressed state on a page, declared after the hover", () => {
      const active = inNorteUi("&:active");
      expect(declarationsOf(styles.button__page, active)).toMatchObject({
        background:
          "var(--nimbus-components-button-transparent-pressedBackground)",
        borderColor:
          "var(--nimbus-components-button-transparent-pressedBorder)",
        color: "var(--nimbus-colors-neutral-textHigh)",
      });
    });

    it("THEN ends each hover selector in a single :hover, which the hash-removal step can find", () => {
      [styles.button__page, styles.button__current].forEach((className) => {
        selectorsOf(className)
          .filter((selector) => selector.includes(":hover"))
          .forEach((selector) => {
            expect(selector).toMatch(/:hover(, |$)/);
            expect(selector).not.toContain(":hover:");
          });
      });
    });

    it("THEN keeps the current page on primary.interactive instead of darkening it", () => {
      const rule = declarationsOf(styles.button__current, hover) as {
        background: string;
        borderColor: string;
      };
      expect(rule.background).toBe("var(--nimbus-colors-primary-interactive)");
      expect(rule.borderColor).toBe(rule.background);
    });

    it("THEN still shows the pressed fill on the current page, declared after the hover", () => {
      const active = inNorteUi("&:active");
      const selectors = selectorsOf(styles.button__current);
      expect(selectors.indexOf(active)).toBeGreaterThan(
        selectors.indexOf(hover)
      );
      expect(declarationsOf(styles.button__current, active)).toMatchObject({
        background: "var(--nimbus-colors-primary-interactivePressed)",
      });
    });
  });

  describe("WHEN reading the go-to-page rule", () => {
    it("THEN adjusts the spacing only under Norte UI", () => {
      const selectors = selectorsOf(styles.goToPage__desktop);
      expect(selectors).toEqual([inNorteUi("&")]);
      expect(
        declarationsOf(styles.goToPage__desktop, selectors[0])
      ).toMatchObject({
        marginLeft: "var(--nimbus-spacing-1)",
        gap: "var(--nimbus-spacing-3)",
      });
    });
  });

  describe("WHEN reading the arrows-only rule", () => {
    it("THEN removes the gap only under Norte UI", () => {
      const selectors = selectorsOf(styles.container__arrowsOnly);
      expect(selectors).toEqual([inNorteUi("&")]);
      expect(
        declarationsOf(styles.container__arrowsOnly, selectors[0])
      ).toMatchObject({ gap: 0 });
    });
  });
});
