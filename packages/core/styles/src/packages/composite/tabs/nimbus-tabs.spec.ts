import type {
  ComplexStyleRule,
  StyleRule,
  createTheme as CreateTheme,
  style as Style,
  styleVariants as StyleVariants,
} from "@vanilla-extract/css";
import { vars } from "../../../themes/contract.css";
import { globalTheme } from "../../../themes/globals.css";
import { inNorteUi } from "../../../themes/inNorteUi";
import { tabsNorteui } from "../../../themes/tabsNorteui";
import dark from "../../../themes/nimbus-theme-dark.css";
import next from "../../../themes/nimbus-theme-next.css";
import nextDark from "../../../themes/nimbus-theme-nextDark.css";
import nextNorteui from "../../../themes/nimbus-theme-nextNorteui.css";
import nextNorteuiDark from "../../../themes/nimbus-theme-nextNorteuiDark.css";
import * as styles from "./nimbus-tabs.css";

type Captured = {
  themeTokens: Record<string, unknown>;
  styles: Record<string, StyleRule>;
  variants: Record<string, ComplexStyleRule>;
};

// jest.mock is hoisted above the imports, so the captured values live inside
// the mock factory and are read back with jest.requireMock.
jest.mock("@vanilla-extract/css", () => {
  const actual = jest.requireActual<{
    createTheme: typeof CreateTheme;
    style: typeof Style;
    styleVariants: typeof StyleVariants;
  }>("@vanilla-extract/css");
  const captured: Captured = { themeTokens: {}, styles: {}, variants: {} };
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
    styleVariants: (variants: Record<string, ComplexStyleRule>) => {
      const classNames = actual.styleVariants(variants);
      Object.keys(variants).forEach((name) => {
        captured.variants[classNames[name]] = variants[name];
      });
      return classNames;
    },
  };
});

const { captured } = jest.requireMock<{ captured: Captured }>(
  "@vanilla-extract/css"
);

const tabsVars = vars.components.tabs;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

// The tabs values a theme hands to createTheme.
const tabsOf = (themeClassName: string): unknown => {
  const tokens = captured.themeTokens[themeClassName];
  if (!isRecord(tokens) || !isRecord(tokens.components)) return undefined;
  return tokens.components.tabs;
};

// The active variant is the shared button class plus its own rule.
const activeParts = [captured.variants[styles.container__button.active]].flat();
const buttonClass = activeParts.find(
  (part): part is string => typeof part === "string"
);
const buttonRule: StyleRule = captured.styles[buttonClass ?? ""] ?? {};
const activeRule: StyleRule =
  activeParts.find((part): part is StyleRule => isRecord(part)) ?? {};
const activeIndicator: unknown = isRecord(activeRule)
  ? activeRule[":before"]
  : undefined;

describe("GIVEN the Tabs styles", () => {
  describe("WHEN reading the tab list rule", () => {
    it("THEN takes the divider width and color from the theme", () => {
      expect(captured.styles[styles.container]).toMatchObject({
        borderWidth: tabsVars.borderWidth,
        borderColor: tabsVars.borderColor,
      });
    });
  });

  describe("WHEN reading the tab button rule", () => {
    it("THEN takes its size, colors and states from the theme", () => {
      expect(buttonRule).toMatchObject({
        maxHeight: tabsVars.button.maxHeight,
        paddingTop: tabsVars.button.paddingTop,
        paddingBottom: tabsVars.button.paddingBottom,
        paddingLeft: tabsVars.button.paddingX,
        paddingRight: tabsVars.button.paddingX,
        borderRadius: tabsVars.button.borderRadius,
        color: tabsVars.button.color,
        ":hover": { backgroundColor: tabsVars.button.hover.background },
        ":active": { backgroundColor: tabsVars.button.pressed.background },
        ":focus": { boxShadow: tabsVars.button.focus.boxShadow },
      });
    });

    it("THEN declares the line height, label colors and keyboard focus only under Norte UI", () => {
      expect(buttonRule).not.toHaveProperty("lineHeight");
      expect(buttonRule).not.toHaveProperty(":focus-visible");
      expect(Object.keys(buttonRule.selectors ?? {})).toEqual([
        inNorteUi("&"),
        inNorteUi("&:hover"),
        inNorteUi("&:active"),
        inNorteUi("&:focus-visible"),
      ]);
    });

    it("THEN keeps the hover label color while the tab is pressed under Norte UI", () => {
      const selectors = buttonRule.selectors ?? {};
      expect(selectors[inNorteUi("&:hover")]).toEqual({
        color: vars.colors.neutral.textHigh,
      });
      expect(selectors[inNorteUi("&:active")]).toEqual({
        color: vars.colors.neutral.textHigh,
      });
    });

    it("THEN draws the Norte UI focus border inside the tab instead of the browser outline", () => {
      expect(buttonRule.selectors?.[inNorteUi("&:focus-visible")]).toEqual({
        outline: "none",
        color: vars.colors.neutral.textHigh,
        borderRadius: vars.shape.border.radius[1],
        boxShadow: `inset 0 0 0 ${vars.shape.border.width[2]} ${vars.colors.neutral.textLow}, 0 0 0 ${vars.shape.border.width[2]} ${vars.colors.neutral.interactiveHover}`,
      });
    });

    it("THEN gives the focused Norte UI tab an outline back in forced-colors mode", () => {
      expect(buttonRule["@media"]).toEqual({
        "(forced-colors: active)": {
          selectors: {
            [inNorteUi("&:focus-visible")]: { outline: "2px solid Highlight" },
          },
        },
      });
    });
  });

  describe("WHEN reading the active tab rule", () => {
    it("THEN keeps the indicator under the whole tab outside Norte UI", () => {
      expect(activeIndicator).toMatchObject({
        bottom: -2,
        left: 0,
        width: "100%",
        height: 2,
        backgroundColor: vars.colors.primary.interactive,
      });
      expect(activeIndicator).not.toHaveProperty("borderRadius");
    });

    it("THEN insets and rounds the indicator only under Norte UI", () => {
      expect(Object.keys(activeRule.selectors ?? {})).toEqual([
        inNorteUi("&:hover"),
        inNorteUi("&:active"),
        inNorteUi("&:focus-visible"),
        inNorteUi("&::before"),
        inNorteUi("&:hover::before"),
        inNorteUi("&:active::before"),
        inNorteUi("&:focus-visible::before"),
      ]);
      expect(activeRule.selectors?.[inNorteUi("&::before")]).toEqual({
        bottom: 0,
        left: tabsVars.button.paddingX,
        width: `calc(100% - 2 * ${tabsVars.button.paddingX})`,
        borderRadius: `${vars.shape.border.radius["0-5"]} ${vars.shape.border.radius["0-5"]} 0 0`,
      });
    });

    it.each(["&:hover", "&:active", "&:focus-visible"])(
      "THEN takes the label and indicator color of %s from the theme under Norte UI",
      (state) => {
        const hoverColor = tabsVars.button.active.hover.color;
        const selectors = activeRule.selectors ?? {};
        expect(selectors[inNorteUi(state)]).toEqual({ color: hoverColor });
        expect(selectors[inNorteUi(`${state}::before`)]).toEqual({
          backgroundColor: hoverColor,
        });
      }
    );
  });

  describe("WHEN reading the theme values", () => {
    it("THEN the default theme keeps the previous Tabs values", () => {
      expect(globalTheme.components.tabs).toEqual({
        borderWidth: vars.shape.border.width[2],
        borderColor: vars.colors.neutral.surfaceHighlight,
        button: {
          maxHeight: "32px",
          paddingTop: vars.spacing[2],
          paddingBottom: vars.spacing[2],
          paddingX: vars.spacing[6],
          borderRadius: vars.shape.border.radius[1],
          color: vars.colors.neutral.textHigh,
          hover: { background: vars.colors.primary.surface },
          pressed: { background: vars.colors.primary.surfaceHighlight },
          focus: { boxShadow: vars.utils.focus },
          active: { hover: { color: vars.colors.primary.interactive } },
        },
      });
    });

    it.each([
      ["dark", dark],
      ["next", next],
      ["next-dark", nextDark],
    ])("THEN %s passes the default Tabs values on", (_name, themeClass) => {
      expect(tabsOf(themeClass)).toBe(globalTheme.components.tabs);
    });

    it("THEN Norte UI uses a 36px tab with rounded top corners, a 1px neutral divider, neutral states and no focus ring on click", () => {
      expect(tabsNorteui).toEqual({
        borderWidth: vars.shape.border.width[1],
        borderColor: vars.colors.neutral.interactive,
        button: {
          maxHeight: vars.spacing[9],
          paddingTop: vars.spacing[2],
          paddingBottom: vars.spacing[2],
          paddingX: vars.spacing[4],
          borderRadius: `${vars.shape.border.radius[1]} ${vars.shape.border.radius[1]} 0 0`,
          color: vars.colors.neutral.textLow,
          hover: { background: vars.colors.neutral.surfaceDisabled },
          pressed: { background: vars.colors.neutral.surfaceHighlight },
          focus: { boxShadow: "none" },
          active: { hover: { color: vars.colors.primary.interactiveHover } },
        },
      });
    });

    it("THEN next-norteui passes the Norte UI Tabs on as is", () => {
      expect(tabsOf(nextNorteui)).toBe(tabsNorteui);
    });

    it("THEN next-norteui-dark only changes the hover color of the active tab", () => {
      expect(tabsOf(nextNorteuiDark)).toEqual({
        ...tabsNorteui,
        button: {
          ...tabsNorteui.button,
          active: { hover: { color: vars.colors.primary.interactivePressed } },
        },
      });
    });
  });
});
