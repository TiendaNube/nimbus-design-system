import { vars } from "./contract.css";
import { buttonNorteui } from "./buttonNorteui";

describe("GIVEN the Norte UI Button theme values", () => {
  const button = buttonNorteui("glow", {
    filled: "filled",
    transparent: "transparent",
    aiSecondary: "ai-secondary",
  });
  const ringWidth = vars.shape.border.width[2];
  const ring = `0 0 0 ${ringWidth} ${vars.colors.neutral.interactive}`;
  const aiRing = `0 0 0 ${ringWidth} ${vars.colors.aiGenerative.surfaceHighlight}`;

  describe("WHEN a Button is disabled", () => {
    it("THEN the Buttons with a fill use the filled label color", () => {
      expect(button.disabledText).toBe("filled");
    });

    it("THEN transparent uses its own label color", () => {
      expect(button.transparent.disabledText).toBe("transparent");
    });

    it("THEN ai-secondary uses its own label color", () => {
      expect(button.aiSecondary.disabledText).toBe("ai-secondary");
    });
  });

  describe("WHEN a Button is focused", () => {
    it("THEN the ring is 2px neutral.interactive, as focus/focus-state in Figma", () => {
      expect(button.focus).toBe(ring);
    });

    it("THEN the AI ring is 2px aiGenerative.surfaceHighlight, as focus/focus-ai in Figma", () => {
      expect(button.aiFocus).toBe(aiRing);
    });

    it.each([
      [
        "primary",
        button.primary.focusBorder,
        vars.colors.primary.interactivePressed,
      ],
      [
        "neutral",
        button.neutral.focusBorder,
        vars.colors.neutral.interactivePressed,
      ],
      [
        "transparent",
        button.transparent.focusBorder,
        vars.colors.neutral.interactivePressed,
      ],
      [
        "danger",
        button.danger.focusBorder,
        vars.colors.danger.interactivePressed,
      ],
      [
        "success",
        button.success.focusBorder,
        vars.colors.success.interactivePressed,
      ],
      [
        "warning",
        button.warning.focusBorder,
        vars.colors.warning.interactivePressed,
      ],
      [
        "ai-secondary",
        button.aiSecondary.focusBorder,
        vars.colors.aiGenerative.textLow,
      ],
    ])(
      "THEN the %s border takes its darker Figma focus color",
      (_, actual, expected) => {
        expect(actual).toBe(expected);
      }
    );

    it("THEN transparent uses the same outer ring as the other Buttons", () => {
      expect(button.transparent.focus).toBe(ring);
    });

    it("THEN ai-primary draws its 1px focus border as an inset shadow under the AI ring", () => {
      expect(button.aiPrimary.focus).toBe(
        `inset 0 0 0 ${vars.shape.border.width[1]} ${vars.colors.aiGenerative.interactivePressed}, ${aiRing}`
      );
    });
  });
});
