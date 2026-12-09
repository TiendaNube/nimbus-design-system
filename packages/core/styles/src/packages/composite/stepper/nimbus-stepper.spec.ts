import type {
  GlobalStyleRule,
  globalStyle as GlobalStyle,
} from "@vanilla-extract/css";
import dark from "../../../themes/nimbus-theme-dark.css";
import next from "../../../themes/nimbus-theme-next.css";
import nextDark from "../../../themes/nimbus-theme-nextDark.css";
import nextNorteui from "../../../themes/nimbus-theme-nextNorteui.css";
import nextNorteuiDark from "../../../themes/nimbus-theme-nextNorteuiDark.css";
import { varsThemeBase } from "../../../themes";
import { inNorteUi } from "../../../themes/inNorteUi";
import { styles } from "./nimbus-stepper.css";

type Captured = { globals: Record<string, GlobalStyleRule> };

// jest.mock is hoisted above the imports, so the captured rules live inside
// the mock factory and are read back with jest.requireMock.
jest.mock("@vanilla-extract/css", () => {
  const actual = jest.requireActual<{ globalStyle: typeof GlobalStyle }>(
    "@vanilla-extract/css"
  );
  const captured: Captured = { globals: {} };
  return {
    ...actual,
    captured,
    globalStyle: (selector: string, rule: GlobalStyleRule) => {
      captured.globals[selector] = rule;
      return actual.globalStyle(selector, rule);
    },
  };
});

const { captured } = jest.requireMock<{ captured: Captured }>(
  "@vanilla-extract/css"
);

const stepperVars = varsThemeBase.components.stepper;

// vanilla-extract adds the "." to known class names when it writes the CSS,
// so the rules hold bare names. This builds the CSS form for matches().
const themeClasses = [dark, next, nextDark, nextNorteui, nextNorteuiDark];
const toCss = (selector: string) =>
  [...themeClasses, ...Object.values(styles)]
    .sort((a, b) => b.length - a.length)
    .reduce(
      (css, className) => css.split(className).join(`.${className}`),
      selector
    );

// Builds nested theme wrappers (outermost first) around a step item.
const renderInThemes = (themes: string[]) => {
  document.body.innerHTML = "";
  const parent = themes.reduce<HTMLElement>((outer, themeClass) => {
    const wrapper = document.createElement("div");
    wrapper.className = themeClass;
    outer.appendChild(wrapper);
    return wrapper;
  }, document.body);
  const item = document.createElement("div");
  item.className = styles.item;
  parent.appendChild(item);
  return item;
};

describe("GIVEN the Stepper styles", () => {
  describe("WHEN reading the Norte UI rules", () => {
    it("THEN the item drops the browser outline only under Norte UI", () => {
      expect(captured.globals[inNorteUi(styles.item)]).toEqual({
        outline: "none",
      });
    });

    it("THEN every focused step draws the theme focus ring on its icon", () => {
      const selector = inNorteUi(
        styles.item__icon,
        ` ${styles.item}:focus-visible `
      );
      expect(captured.globals[selector]).toEqual({
        boxShadow: stepperVars.icon.focus.boxShadow,
        "@media": {
          "(forced-colors: active)": { outline: "2px solid Highlight" },
        },
      });
    });

    it("THEN a hovered or pressed completed step takes the hover check color", () => {
      const selector = inNorteUi(
        styles.item__icon_completed,
        ` ${styles.item}:is(:hover, :active):not(:focus-visible) `
      );
      expect(captured.globals[selector]).toEqual({
        color: stepperVars.icon.completed.hover.color,
      });
    });

    it("THEN the label of the current step is medium weight", () => {
      expect(captured.globals[inNorteUi(styles.item__label_selected)]).toEqual({
        fontWeight: varsThemeBase.fontWeight.medium,
      });
    });
  });

  describe("WHEN reading the rules shared by every theme", () => {
    it("THEN no rule outside Norte UI removes the outline", () => {
      const outlineSelectors = Object.entries(captured.globals)
        .filter(([, rule]) => "outline" in rule)
        .map(([selector]) => selector);
      expect(outlineSelectors).toEqual([inNorteUi(styles.item)]);
    });
  });

  describe("WHEN themes are nested", () => {
    const cases: [string, string[], boolean][] = [
      ["no theme", [], false],
      ["Norte UI", [nextNorteui], true],
      ["Norte UI dark", [nextNorteuiDark], true],
      ["next", [next], false],
      ["Norte UI > next", [nextNorteui, next], false],
      ["Norte UI > dark", [nextNorteui, dark], false],
      ["next-dark > Norte UI", [nextDark, nextNorteui], true],
    ];

    it.each(cases)(
      "THEN an item in %s drops the outline: %s",
      (_name, themes, expected) => {
        const item = renderInThemes(themes);
        expect(item.matches(toCss(inNorteUi(styles.item)))).toBe(expected);
      }
    );
  });
});
