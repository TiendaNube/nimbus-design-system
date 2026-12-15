import type {
  ComplexStyleRule,
  GlobalStyleRule,
  StyleRule,
  createTheme as CreateTheme,
  globalStyle as GlobalStyle,
  style as Style,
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
  style: typeof Style;
};

type Captured = {
  themeTokens: Record<string, unknown>;
  globalRules: Record<string, GlobalStyleRule>;
  // Every rule passed to style() or composed in styleVariants(), merged by
  // the class name it produced.
  styleRules: Record<string, StyleRule>;
};

// jest.mock is hoisted above the imports, so the captured values live inside
// the mock factory and are read back with jest.requireMock.
jest.mock("@vanilla-extract/css", () => {
  const actual = jest.requireActual<VanillaExtract>("@vanilla-extract/css");
  const captured: Captured = {
    themeTokens: {},
    globalRules: {},
    styleRules: {},
  };
  // A composed class name stands for the rule it was created with, so the
  // merged rule keeps its declarations and a variant can be checked as the
  // Alert renders it.
  const ruleOfClassName = (className: string): StyleRule =>
    captured.styleRules[className] ?? {};
  // style() takes a rule or a list of rules and (nested) class names.
  const mergeRules = (input: ComplexStyleRule): StyleRule => {
    if (!Array.isArray(input)) return input;
    return input.reduce<StyleRule>((merged, part) => {
      const rule =
        typeof part === "string" ? ruleOfClassName(part) : mergeRules(part);
      return { ...merged, ...rule };
    }, {});
  };
  return {
    ...actual,
    captured,
    style: (...args: Parameters<typeof actual.style>) => {
      const className = actual.style(...args);
      captured.styleRules[className] = mergeRules(args[0]);
      return className;
    },
    // styleVariants keeps its own reference to style(), so the variants are
    // built here to capture each one.
    styleVariants: (variants: Record<string, ComplexStyleRule>) =>
      Object.fromEntries(
        Object.entries(variants).map(([name, rule]) => {
          const className = actual.style(rule);
          captured.styleRules[className] = mergeRules(rule);
          return [name, className];
        })
      ),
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
          gap: vars.spacing[2],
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
    const closePadding = `calc(${vars.spacing[4]} - ${vars.shape.border.width[1]})`;
    const norteShape = {
      padding: vars.spacing[4],
      gap: vars.spacing[3],
      borderRadius: vars.shape.border.radius[3],
      borderWidth: "0",
      title: {
        fontSize: vars.fontSize.body.base,
        lineHeight: vars.lineWeight.body.base,
        fontWeight: vars.fontWeight.medium,
        gap: vars.spacing[2],
      },
      body: { gap: vars.spacing[1] },
      content: {
        gap: vars.spacing[2],
        fontSize: vars.fontSize.body.caption,
        lineHeight: vars.lineWeight.body.caption,
      },
      skeleton: {
        height: "6.5rem",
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

// The selector list a Norte UI rule must use, as inNorteUi builds it.
// vanilla-extract adds the "." to known class names when it writes the CSS,
// so the rules hold bare names; `dot` builds the CSS form for matches().
const buildInNorteUi = (dot: string): ((target: string) => string) => {
  const norteUiTheme = `:is(${dot}${nextNorteui}, ${dot}${nextNorteuiDark})`;
  const otherTheme = `:is(${dot}${dark}, ${dot}${next}, ${dot}${nextDark})`;
  return (target: string) =>
    [0, 1, 2]
      .map((nested) => {
        const chain = [
          norteUiTheme,
          ...Array<string>(nested).fill(`${otherTheme} ${norteUiTheme}`),
        ].join(" ");
        return `${chain} :not(${chain} ${otherTheme} *)${target}`;
      })
      .join(", ");
};
const inNorteUi = buildInNorteUi("");
const cssInNorteUi = buildInNorteUi(".");

const tones = ["primary", "success", "warning", "danger", "neutral"] as const;

describe("GIVEN the Alert styles", () => {
  describe("WHEN reading the rules of each appearance", () => {
    it.each(tones)(
      "THEN %s reads the border width, radius and background from the theme",
      (tone) => {
        expect(captured.styleRules[styles.appearance[tone]]).toMatchObject({
          borderWidth: alertVars.borderWidth,
          borderRadius: alertVars.borderRadius,
          backgroundColor: alertVars[tone].background,
          borderColor: vars.colors[tone].surfaceHighlight,
          color: vars.colors[tone].textLow,
        });
      }
    );

    it.each(tones)(
      "THEN %s has an outline in forced-colors mode only under Norte UI, which has no border",
      (tone) => {
        expect(captured.styleRules[styles.appearance[tone]]["@media"]).toEqual({
          "(forced-colors: active)": {
            selectors: {
              [inNorteUi("&")]: { outline: "1px solid CanvasText" },
            },
          },
        });
      }
    );
  });

  describe("WHEN reading the container, body and content rules", () => {
    it("THEN the container reads its padding and gap from the theme", () => {
      expect(captured.styleRules[styles.container]).toMatchObject({
        paddingTop: alertVars.padding,
        paddingBottom: alertVars.padding,
        paddingLeft: alertVars.padding,
        paddingRight: alertVars.padding,
        gap: alertVars.gap,
      });
    });

    it("THEN the body reads its gap from the theme", () => {
      expect(captured.styleRules[styles.container__body]).toMatchObject({
        gap: alertVars.body.gap,
      });
    });

    it("THEN the content reads its gap, font size and line height from the theme", () => {
      expect(captured.styleRules[styles.container__content]).toMatchObject({
        gap: alertVars.content.gap,
        fontSize: alertVars.content.fontSize,
        lineHeight: alertVars.content.lineHeight,
      });
    });
  });

  describe("WHEN reading the dismiss button rules", () => {
    it.each(tones)(
      "THEN %s reads its padding and the radius of the Alert from the theme",
      (tone) => {
        expect(
          captured.styleRules[styles.container__close_appearance[tone]]
        ).toMatchObject({
          padding: alertVars.close.padding,
          borderRadius: alertVars.borderRadius,
        });
      }
    );

    it.each(["primary", "success", "warning", "danger"] as const)(
      "THEN %s uses its surfaceHighlight on hover",
      (tone) => {
        expect(
          captured.styleRules[styles.container__close_appearance[tone]]
        ).toMatchObject({
          ":hover": { backgroundColor: vars.colors[tone].surfaceHighlight },
        });
      }
    );

    it("THEN neutral reads its hover background from the theme", () => {
      expect(
        captured.styleRules[styles.container__close_appearance.neutral]
      ).toMatchObject({
        ":hover": {
          backgroundColor: alertVars.close.neutral.hoverBackground,
        },
      });
    });
  });

  describe("WHEN styling the title and its row", () => {
    const body = styles.container__body;
    const selectors = {
      title: `${body} > h6`,
      container: `${styles.container}:has(> ${body} > h6)`,
      body: `${body}:has(> h6)`,
      content: `${body} > h6 + ${styles.container__content}`,
    };
    const ruleOf = (target: string): GlobalStyleRule | undefined =>
      captured.globalRules[inNorteUi(target)];

    it("THEN the h6 title reads its size, line height and weight from the theme and wraps long words", () => {
      expect(ruleOf(selectors.title)).toEqual({
        fontSize: alertVars.title.fontSize,
        lineHeight: alertVars.title.lineHeight,
        fontWeight: alertVars.title.fontWeight,
        overflowWrap: "anywhere",
      });
    });

    it("THEN the icon and the title share a row, with the gaps of the theme", () => {
      expect(ruleOf(selectors.container)).toEqual({
        display: "grid",
        gridTemplateColumns: "auto minmax(0, 1fr)",
        alignItems: "center",
        columnGap: alertVars.title.gap,
        rowGap: alertVars.body.gap,
      });
      expect(ruleOf(selectors.body)).toEqual({ display: "contents" });
    });

    it("THEN the content takes the full width below the title", () => {
      expect(ruleOf(selectors.content)).toEqual({ gridColumn: "1 / -1" });
    });

    it("THEN every global rule is scoped to Norte UI, so the other themes keep the Alert they had", () => {
      expect(
        Object.keys(captured.globalRules).filter((selector) =>
          selector.includes(body)
        )
      ).toEqual(Object.values(selectors).map(inNorteUi));
    });

    // Builds nested theme wrappers (outermost first) around an Alert body
    // and says whether the title rule matches its title.
    const titleMatchesIn = (themes: string[]): boolean => {
      document.body.innerHTML = "";
      const parent = themes.reduce<HTMLElement>((outer, themeClass) => {
        const wrapper = document.createElement("div");
        wrapper.className = themeClass;
        outer.appendChild(wrapper);
        return wrapper;
      }, document.body);
      const bodyElement = document.createElement("div");
      bodyElement.className = body;
      const title = document.createElement("h6");
      bodyElement.appendChild(title);
      parent.appendChild(bodyElement);
      return title.matches(cssInNorteUi(`.${body} > h6`));
    };

    it.each([
      ["next-norteui", [nextNorteui]],
      ["next-norteui-dark", [nextNorteuiDark]],
      ["next-norteui inside next", [next, nextNorteui]],
    ])("THEN the rule matches under %s", (_name, themes) => {
      expect(titleMatchesIn(themes)).toBe(true);
    });

    it.each([
      ["base", []],
      ["dark", [dark]],
      ["next", [next]],
      ["next-dark", [nextDark]],
      ["next inside next-norteui", [nextNorteui, next]],
    ])("THEN the rule does not match under %s", (_name, themes) => {
      expect(titleMatchesIn(themes)).toBe(false);
    });
  });
});
