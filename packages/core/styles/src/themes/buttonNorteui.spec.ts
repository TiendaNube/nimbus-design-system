import { vars } from "./contract.css";
import { buttonNorteui } from "./buttonNorteui";

describe("GIVEN the Norte UI Button theme values", () => {
  const button = buttonNorteui("glow");
  const ringWidth = vars.shape.border.width[2];

  describe("WHEN a Button is focused", () => {
    it("THEN the ring is 2px neutral.interactive, as focus/focus-state in Figma", () => {
      expect(button.focus).toBe(
        `0 0 0 ${ringWidth} ${vars.colors.neutral.interactive}`
      );
    });

    it("THEN the AI ring is 2px aiGenerative.surfaceHighlight, as focus/focus-ai in Figma", () => {
      expect(button.aiFocus).toBe(
        `0 0 0 ${ringWidth} ${vars.colors.aiGenerative.surfaceHighlight}`
      );
    });

    it.each([
      ["primary", button.primary.focusBorder, vars.colors.primary.interactive],
      ["neutral", button.neutral.focusBorder, vars.colors.neutral.interactive],
      [
        "transparent",
        button.transparent.focusBorder,
        vars.colors.neutral.interactive,
      ],
    ])("THEN the %s border is its Figma focus color", (_, actual, expected) => {
      expect(actual).toBe(expected);
    });

    it("THEN transparent completes its 2px inner border with a 1px inset shadow instead of the outer ring", () => {
      expect(button.transparent.focus).toBe(
        `inset 0 0 0 ${vars.shape.border.width[1]} ${vars.colors.neutral.interactive}`
      );
    });
  });

  describe("WHEN a focused transparent Button is pressed", () => {
    it("THEN it shows no focus: no shadow and a transparent border", () => {
      expect(button.transparent.pressedFocus).toBe("none");
      expect(button.transparent.pressedBorder).toBe("transparent");
    });
  });
});
