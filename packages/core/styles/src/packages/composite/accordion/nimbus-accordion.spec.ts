import type {
  GlobalStyleRule,
  StyleRule,
  createTheme as CreateTheme,
  globalStyle as GlobalStyle,
  style as Style,
} from "@vanilla-extract/css";
import { vars } from "../../../themes/contract.css";
import { globalTheme } from "../../../themes/globals.css";
import { accordionNorteui } from "../../../themes/accordionNorteui";
import dark from "../../../themes/nimbus-theme-dark.css";
import next from "../../../themes/nimbus-theme-next.css";
import nextDark from "../../../themes/nimbus-theme-nextDark.css";
import nextNorteui from "../../../themes/nimbus-theme-nextNorteui.css";
import nextNorteuiDark from "../../../themes/nimbus-theme-nextNorteuiDark.css";
import { styles, accordionSprinkle } from "./nimbus-accordion.css";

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

const accordionOf = (themeClassName: string): unknown =>
  (
    captured.themeTokens[themeClassName] as
      | { components?: { accordion?: unknown } }
      | undefined
  )?.components?.accordion;

const accordionVars = vars.components.accordion;

describe("GIVEN the Accordion theme values", () => {
  describe("WHEN reading the values for base, dark, next and next-dark", () => {
    it("THEN base keeps the values the Accordion had before", () => {
      expect(globalTheme.components.accordion).toEqual({
        header: {
          paddingY: vars.spacing[4],
          paddingX: vars.spacing[4],
          gap: vars.spacing["2-5"],
          iconOffset: "0",
          firstBorderTopWidth: "1px",
          textMinWidth: "auto",
          titleOverflowWrap: "normal",
          titleGap: vars.spacing[1],
          titleFontSize: vars.fontSize.title.h5,
          titleLineHeight: vars.lineWeight.title.h5,
          descriptionLineHeight: vars.lineWeight.body.base,
          titleAlignSelf: "auto",
          titleJustifyContent: "normal",
          icon: {
            color: vars.colors.primary.textHigh,
            background: "transparent",
            size: "auto",
            padding: "0",
            borderRadius: "0",
          },
          toggleColor: vars.colors.primary.textHigh,
          active: { background: vars.colors.neutral.surface },
        },
        body: { background: vars.colors.neutral.surface },
        dividerColor: vars.colors.neutral.surfaceHighlight,
      });
    });

    it.each([
      ["dark", dark],
      ["next", next],
      ["next-dark", nextDark],
    ])("THEN %s keeps the base Accordion values", (_theme, themeClassName) => {
      expect(accordionOf(themeClassName)).toEqual(
        globalTheme.components.accordion
      );
    });
  });

  describe("WHEN reading the values for Norte UI", () => {
    it.each([
      ["next-norteui", nextNorteui],
      ["next-norteui-dark", nextNorteuiDark],
    ])("THEN %s uses the Norte UI Accordion", (_theme, themeClassName) => {
      expect(accordionOf(themeClassName)).toBe(accordionNorteui);
    });

    it("THEN the first header has no top border", () => {
      expect(accordionNorteui.header.firstBorderTopWidth).toBe("0");
    });

    it("THEN the icon box is a fixed 32px with 8px padding", () => {
      expect(accordionNorteui.header.icon).toMatchObject({
        background: vars.colors.neutral.surfaceHighlight,
        size: vars.spacing[8],
        padding: vars.spacing[2],
        borderRadius: vars.shape.border.radius[2],
      });
    });
  });
});

describe("GIVEN the Accordion styles", () => {
  describe.each([
    ["interactive", styles.header],
    ["static", styles.header_static],
  ])("WHEN reading the %s header rule", (_variant, className) => {
    const rule = captured.styles[className];

    it("THEN reads the padding from the theme", () => {
      expect(rule.padding).toBe(
        `${accordionVars.header.paddingY} ${accordionVars.header.paddingX}`
      );
    });

    it("THEN takes the first-child top border width from the theme", () => {
      expect(rule.selectors?.["&:first-child"]).toEqual({
        borderTopLeftRadius: "inherit",
        borderTopRightRadius: "inherit",
        borderTopWidth: accordionVars.header.firstBorderTopWidth,
      });
    });

    it("THEN inherits the bottom radius on the last child", () => {
      expect(rule.selectors?.["&:last-child"]).toEqual({
        borderBottomLeftRadius: "inherit",
        borderBottomRightRadius: "inherit",
      });
    });
  });

  describe("WHEN reading the open header and body rules", () => {
    it("THEN the open header reads its background from the theme", () => {
      expect(captured.styles[styles.header_active].backgroundColor).toBe(
        accordionVars.header.active.background
      );
    });

    it("THEN the body reads its background from the theme", () => {
      expect(captured.styles[styles.body].backgroundColor).toBe(
        accordionVars.body.background
      );
    });
  });

  describe("WHEN reading the divider", () => {
    it("THEN the base border uses the theme divider color", () => {
      expect(accordionSprinkle.properties.borderTop.base).toBe(
        `1px solid ${accordionVars.dividerColor}`
      );
      expect(accordionSprinkle.properties.borderBottom.base).toBe(
        `1px solid ${accordionVars.dividerColor}`
      );
    });

    it("THEN the body keeps 16px side and bottom padding", () => {
      expect(accordionSprinkle.properties.padding.base).toBe(
        `0px ${vars.spacing[4]} ${vars.spacing[4]} ${vars.spacing[4]}`
      );
    });
  });

  describe("WHEN reading the global rules", () => {
    const icon = `${styles.header__description} > :not(${styles.header__title})`;
    const title = `${styles.header__title} > h5`;
    const description = `${styles.header__title} > :not(h5)`;
    const toggle = `${styles.header__content} > :last-child:not(${styles.header__description})`;

    it("THEN declares only the four Accordion global rules", () => {
      const accordionSelectors = Object.keys(captured.globals).filter(
        (selector) => selector.includes("accordion")
      );
      expect(accordionSelectors.sort()).toEqual(
        [icon, title, description, toggle].sort()
      );
    });

    it("THEN sizes and colors the icon box from the theme", () => {
      expect(captured.globals[icon]).toEqual({
        marginTop: accordionVars.header.iconOffset,
        color: accordionVars.header.icon.color,
        backgroundColor: accordionVars.header.icon.background,
        boxSizing: "border-box",
        width: accordionVars.header.icon.size,
        height: accordionVars.header.icon.size,
        justifyContent: "center",
        padding: accordionVars.header.icon.padding,
        borderRadius: accordionVars.header.icon.borderRadius,
      });
    });

    it("THEN reads the title size from the theme", () => {
      expect(captured.globals[title]).toEqual({
        fontSize: accordionVars.header.titleFontSize,
        lineHeight: accordionVars.header.titleLineHeight,
      });
    });

    it("THEN reads the description line height from the theme", () => {
      expect(captured.globals[description]).toEqual({
        lineHeight: accordionVars.header.descriptionLineHeight,
      });
    });

    it("THEN reads the chevron color from the theme", () => {
      expect(captured.globals[toggle]).toEqual({
        color: accordionVars.header.toggleColor,
      });
    });

    // The styles.css build only strips the hash of a class that ends a selector
    // somewhere. Each class used inside these :not() also has its own rule.
    it("THEN every class used in a global rule has its own style rule", () => {
      [
        styles.header__description,
        styles.header__title,
        styles.header__content,
      ].forEach((className) => {
        expect(captured.styles[className]).toBeDefined();
      });
    });
  });
});
