import type {
  ComplexStyleRule,
  StyleRule,
  style as Style,
  styleVariants as StyleVariants,
} from "@vanilla-extract/css";
import { vars } from "../../../themes/contract.css";
import { globalTheme } from "../../../themes/globals.css";
import { inNorteUi } from "../../../themes/inNorteUi";
import { tabsNorteui } from "../../../themes/tabsNorteui";
import * as styles from "./nimbus-tabs.css";

type Captured = {
  styles: Record<string, StyleRule>;
  variants: Record<string, ComplexStyleRule>;
};

// jest.mock is hoisted above the imports, so the captured rules live inside
// the mock factory and are read back with jest.requireMock.
jest.mock("@vanilla-extract/css", () => {
  const actual = jest.requireActual<{
    style: typeof Style;
    styleVariants: typeof StyleVariants;
  }>("@vanilla-extract/css");
  const captured: Captured = { styles: {}, variants: {} };
  return {
    ...actual,
    captured,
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

// The active variant is the shared button class plus its own rule.
const activeParts = [captured.variants[styles.container__button.active]].flat();
const buttonClass = activeParts.find(
  (part): part is string => typeof part === "string"
);
const buttonRule = captured.styles[buttonClass ?? ""];
const activeRule = activeParts.find(
  (part): part is StyleRule => typeof part === "object"
) as StyleRule & { ":before": Record<string, unknown> };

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

    it("THEN declares the line height, hover color and keyboard focus only under Norte UI", () => {
      expect(buttonRule).not.toHaveProperty("lineHeight");
      expect(buttonRule).not.toHaveProperty(":focus-visible");
      expect(Object.keys(buttonRule.selectors ?? {})).toEqual([
        inNorteUi("&"),
        inNorteUi("&:hover"),
        inNorteUi("&:focus-visible"),
      ]);
    });

    it("THEN draws the Norte UI focus border inside the tab instead of the browser outline", () => {
      const focus = buttonRule.selectors?.[inNorteUi("&:focus-visible")] as {
        boxShadow: string;
        outline: string;
      };
      expect(focus.outline).toBe("none");
      expect(focus.boxShadow).toBe(
        `inset 0 0 0 ${vars.shape.border.width[2]} ${vars.colors.neutral.textLow}, 0 0 0 ${vars.shape.border.width[2]} ${vars.colors.neutral.interactiveHover}`
      );
    });
  });

  describe("WHEN reading the active tab rule", () => {
    it("THEN keeps the indicator under the whole tab outside Norte UI", () => {
      expect(activeRule[":before"]).toMatchObject({
        bottom: -2,
        left: 0,
        width: "100%",
        height: 2,
        backgroundColor: vars.colors.primary.interactive,
      });
      expect(activeRule[":before"]).not.toHaveProperty("borderRadius");
    });

    it("THEN insets and rounds the indicator only under Norte UI", () => {
      expect(Object.keys(activeRule.selectors ?? {})).toEqual([
        inNorteUi("&:hover"),
        inNorteUi("&:focus-visible"),
        inNorteUi("&::before"),
        inNorteUi("&:hover::before"),
        inNorteUi("&:focus-visible::before"),
      ]);
      expect(activeRule.selectors?.[inNorteUi("&::before")]).toEqual({
        bottom: 0,
        left: tabsVars.button.paddingX,
        width: `calc(100% - 2 * ${tabsVars.button.paddingX})`,
        borderRadius: `${vars.shape.border.radius["0-5"]} ${vars.shape.border.radius["0-5"]} 0 0`,
      });
    });

    it("THEN darkens the label and the indicator on hover and keyboard focus under Norte UI", () => {
      const hoverColor = vars.colors.primary.interactiveHover;
      const selectors = activeRule.selectors ?? {};
      expect(selectors[inNorteUi("&:hover")]).toEqual({ color: hoverColor });
      expect(selectors[inNorteUi("&:focus-visible")]).toEqual({
        color: hoverColor,
      });
      expect(selectors[inNorteUi("&:hover::before")]).toEqual({
        backgroundColor: hoverColor,
      });
      expect(selectors[inNorteUi("&:focus-visible::before")]).toEqual({
        backgroundColor: hoverColor,
      });
    });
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
        },
      });
    });

    it("THEN Norte UI uses a 36px tab with rounded top corners, a 1px neutral divider, neutral states and no focus ring on click", () => {
      expect(tabsNorteui).toMatchObject({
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
        },
      });
    });
  });
});
