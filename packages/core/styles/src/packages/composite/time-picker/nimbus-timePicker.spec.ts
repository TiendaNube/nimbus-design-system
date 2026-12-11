import { vars } from "../../../themes/contract.css";
import { globalTheme } from "../../../themes/globals.css";
import { timePickerNorteui } from "../../../themes/timePickerNorteui";
import dark from "../../../themes/nimbus-theme-dark.css";
import next from "../../../themes/nimbus-theme-next.css";
import nextDark from "../../../themes/nimbus-theme-nextDark.css";
import nextNorteui from "../../../themes/nimbus-theme-nextNorteui.css";
import nextNorteuiDark from "../../../themes/nimbus-theme-nextNorteuiDark.css";
import { timePickerStyles } from "./nimbus-timePicker.css";

type Captured = { themeTokens: Record<string, unknown> };

// jest.mock is hoisted above the imports, so the captured values live inside
// the mock factory and are read back with jest.requireMock.
jest.mock("@vanilla-extract/css", () => {
  const actual = jest.requireActual("@vanilla-extract/css");
  const captured: Captured = { themeTokens: {} };
  return {
    ...actual,
    captured,
    createTheme: (...args: unknown[]) => {
      const className = actual.createTheme(...args);
      const [, tokens] = args;
      captured.themeTokens[className] = tokens;
      return className;
    },
  };
});

const { captured } = jest.requireMock<{ captured: Captured }>(
  "@vanilla-extract/css"
);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const timePickerOf = (themeClassName: string): unknown => {
  const tokens = captured.themeTokens[themeClassName];
  if (!isRecord(tokens) || !isRecord(tokens.components)) return undefined;
  return tokens.components.timePicker;
};

describe("GIVEN the TimePicker theme values", () => {
  describe("WHEN reading the values for base, dark, next and next-dark", () => {
    it("THEN base keeps the values the TimePicker had before", () => {
      expect(globalTheme.components.timePicker).toEqual({
        panel: {
          padding: `${vars.spacing[1]} ${vars.spacing[2]}`,
          boxShadow: vars.shadow.level[3],
        },
        column: { height: "160px", gap: "0" },
        divider: { display: "block" },
        option: {
          minWidth: "auto",
          padding: `${vars.spacing[2]} ${vars.spacing[3]}`,
          fontSize: vars.fontSize.body.base,
          color: vars.colors.neutral.textLow,
          hover: {
            backgroundColor: vars.colors.neutral.surface,
            color: vars.colors.neutral.textHigh,
          },
          current: {
            backgroundColor: vars.colors.primary.surface,
            borderColor: vars.colors.primary.surfaceHighlight,
            hoverBackgroundColor: vars.colors.primary.surfaceHighlight,
          },
          selected: {
            fontWeight: vars.fontWeight.medium,
            cursor: "pointer",
            hoverBackgroundColor: vars.colors.primary.interactiveHover,
            pressedBackgroundColor: vars.colors.primary.interactivePressed,
          },
        },
      });
    });

    it.each([
      ["dark", dark],
      ["next", next],
      ["next-dark", nextDark],
    ])("THEN %s keeps the base TimePicker values", (_theme, themeClassName) => {
      expect(timePickerOf(themeClassName)).toEqual(
        globalTheme.components.timePicker
      );
    });
  });

  describe("WHEN reading the values for Norte UI", () => {
    it("THEN the panel, column and option values follow the Norte UI design", () => {
      expect(timePickerNorteui).toEqual({
        panel: {
          padding: vars.spacing[3],
          boxShadow: `0px 0px 2px 0px ${vars.colors.neutral.interactiveHover}`,
        },
        column: { height: "236px", gap: vars.spacing["0-5"] },
        divider: { display: "none" },
        option: {
          minWidth: vars.spacing[8],
          padding: vars.spacing[2],
          fontSize: vars.fontSize.body.caption,
          color: vars.colors.neutral.textHigh,
          hover: {
            backgroundColor: vars.colors.neutral.surfaceHighlight,
            color: vars.colors.neutral.textHigh,
          },
          current: {
            backgroundColor: vars.colors.neutral.surfaceDisabled,
            borderColor: "transparent",
            hoverBackgroundColor: vars.colors.neutral.surfaceHighlight,
          },
          selected: {
            fontWeight: vars.fontWeight.regular,
            cursor: "default",
            hoverBackgroundColor: vars.colors.primary.interactive,
            pressedBackgroundColor: vars.colors.primary.interactive,
          },
        },
      });
    });

    it.each([
      ["next-norteui", nextNorteui],
      ["next-norteui-dark", nextNorteuiDark],
    ])(
      "THEN %s uses the Norte UI TimePicker as is",
      (_theme, themeClassName) => {
        expect(timePickerOf(themeClassName)).toBe(timePickerNorteui);
      }
    );
  });

  describe("WHEN reading the class names", () => {
    it("THEN the dropdown column wrapper is a different class from the scroll one", () => {
      const { classnames } = timePickerStyles;
      expect(classnames.dropdownColumnWrapper).toBeTruthy();
      expect(classnames.dropdownColumnWrapper).not.toBe(
        classnames.columnWrapper
      );
    });
  });
});
