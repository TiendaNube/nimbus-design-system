import type { StyleRule, style as Style } from "@vanilla-extract/css";
import { inNorteUi } from "../../../themes/inNorteUi";
import { segmentedControl } from ".";

type Captured = Record<string, StyleRule>;

// jest.mock is hoisted above the imports, so the captured rules live inside
// the mock factory and are read back with jest.requireMock.
jest.mock("@vanilla-extract/css", () => {
  const actual = jest.requireActual<{ style: typeof Style }>(
    "@vanilla-extract/css"
  );
  const captured: Captured = {};
  return {
    ...actual,
    captured,
    style: (rule: StyleRule, debugId?: string) => {
      const className = actual.style(rule, debugId);
      captured[className] = rule;
      return className;
    },
  };
});

const { captured } = jest.requireMock<{ captured: Captured }>(
  "@vanilla-extract/css"
);

describe("GIVEN the SegmentedControl styles", () => {
  describe("WHEN reading the container rule", () => {
    const rule = captured[segmentedControl.classnames.container];

    it("THEN declares nothing outside Norte UI, so the Box props keep the look", () => {
      expect(Object.keys(rule)).toEqual(["selectors"]);
      expect(Object.keys(rule.selectors ?? {})).toEqual([inNorteUi("&")]);
    });

    it("THEN adds the background, the border and the padding under Norte UI", () => {
      expect(Object.keys(rule.selectors?.[inNorteUi("&")] ?? {}).sort()).toEqual(
        [
          "backgroundColor",
          "borderColor",
          "borderStyle",
          "borderWidth",
          "padding",
        ]
      );
    });
  });

  describe("WHEN reading the full-width segment rule", () => {
    const rule = captured[
      segmentedControl.subcomponents.button.classnames.fullWidth
    ] as Record<string, string>;

    it("THEN reads its height and padding from the theme", () => {
      expect(rule.height).toMatch(
        /^var\(--nimbus-components-segmentedControl-button-fullWidth-height\)$/
      );
      expect(rule.padding).toMatch(
        /^var\(--nimbus-components-segmentedControl-button-fullWidth-padding\)$/
      );
    });
  });
});
