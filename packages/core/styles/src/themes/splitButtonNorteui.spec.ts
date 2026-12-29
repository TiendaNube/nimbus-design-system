import { vars } from "./contract.css";
import { globalTheme } from "./globals.css";
import { splitButtonNorteui } from "./splitButtonNorteui";

describe("GIVEN the disabled SplitButton label color", () => {
  it("THEN Norte UI matches the disabled primary Button", () => {
    expect(splitButtonNorteui.disabled.color).toBe(
      vars.components.button.disabledText
    );
  });

  it("THEN base keeps neutral.textDisabled", () => {
    expect(globalTheme.components.splitButton.disabled.color).toBe(
      vars.colors.neutral.textDisabled
    );
  });
});
