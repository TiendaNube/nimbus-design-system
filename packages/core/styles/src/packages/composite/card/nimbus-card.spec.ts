import type {
  GlobalStyleRule,
  StyleRule,
  globalStyle as GlobalStyle,
  style as Style,
} from "@vanilla-extract/css";
import dark from "../../../themes/nimbus-theme-dark.css";
import next from "../../../themes/nimbus-theme-next.css";
import nextDark from "../../../themes/nimbus-theme-nextDark.css";
import nextNorteui from "../../../themes/nimbus-theme-nextNorteui.css";
import nextNorteuiDark from "../../../themes/nimbus-theme-nextNorteuiDark.css";
import { styles } from "./nimbus-card.css";

type Captured = {
  styles: Record<string, StyleRule>;
  globals: Record<string, GlobalStyleRule>;
};

// jest.mock is hoisted above the imports, so the captured rules live inside
// the mock factory and are read back with jest.requireMock.
jest.mock("@vanilla-extract/css", () => {
  const actual = jest.requireActual<{
    style: typeof Style;
    globalStyle: typeof GlobalStyle;
  }>("@vanilla-extract/css");
  const captured: Captured = { styles: {}, globals: {} };
  return {
    ...actual,
    captured,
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

// The selector list each Norte UI rule must use: the target class last, under
// a chain of nested themes that ends in Norte UI, and not past a dark, next or
// next-dark theme after that chain.
// vanilla-extract adds the "." to known class names when it writes the CSS,
// so the rules hold bare names; `dot` builds the CSS form for matches().
const buildInNorteUi = (dot: string) => {
  const norteUiTheme = `:is(${dot}${nextNorteui}, ${dot}${nextNorteuiDark})`;
  const otherTheme = `:is(${dot}${dark}, ${dot}${next}, ${dot}${nextDark})`;
  return (target: string, combinator = " ") =>
    [0, 1, 2]
      .map((nested) => {
        const chain = [
          norteUiTheme,
          ...Array<string>(nested).fill(`${otherTheme} ${norteUiTheme}`),
        ].join(" ");
        return `${chain}${combinator}:not(${chain} ${otherTheme} *)${target}`;
      })
      .join(", ");
};
const inNorteUi = buildInNorteUi("");
const cssInNorteUi = buildInNorteUi(".");

// Builds nested theme wrappers (outermost first) around a Card.Header with a
// title row, and returns the header and title elements.
const renderInThemes = (themes: string[]) => {
  document.body.innerHTML = "";
  const parent = themes.reduce<HTMLElement>((outer, themeClass) => {
    const wrapper = document.createElement("div");
    wrapper.className = themeClass;
    outer.appendChild(wrapper);
    return wrapper;
  }, document.body);
  const header = document.createElement("div");
  header.className = styles.container__header__withTitle;
  const title = document.createElement("h4");
  title.className = styles.container__header__title;
  header.appendChild(title);
  parent.appendChild(header);
  return { header, title };
};

describe("GIVEN the Card styles", () => {
  describe("WHEN reading the title row rule", () => {
    const rule = captured.styles[styles.container__header__withTitle];

    it("THEN declares the row only under Norte UI", () => {
      expect(Object.keys(rule)).toEqual(["selectors"]);
      expect(Object.keys(rule.selectors ?? {})).toEqual([inNorteUi("&")]);
    });
  });

  describe("WHEN reading the title rule", () => {
    const rule = captured.styles[styles.container__header__title];

    it("THEN declares the title size only under Norte UI", () => {
      expect(Object.keys(rule)).toEqual(["selectors"]);
      expect(Object.keys(rule.selectors ?? {})).toEqual([
        inNorteUi("&", " div > "),
      ]);
    });

    it("THEN does not set flex, which only applies inside the title row", () => {
      const declarations = Object.values(rule.selectors ?? {})[0];
      expect(declarations).not.toHaveProperty("flex");
      expect(declarations).not.toHaveProperty("minWidth");
    });
  });

  describe("WHEN reading the flex of a title inside the title row", () => {
    const selector = inNorteUi(
      styles.container__header__title,
      ` ${styles.container__header__withTitle} > `
    );

    it("THEN only matches a title that is a child of the title row", () => {
      expect(captured.globals[selector]).toEqual({
        flex: "1 1 10rem",
        minWidth: 0,
      });
    });
  });

  describe("WHEN themes are nested", () => {
    const rowSelector = (header: HTMLElement) =>
      header.matches(cssInNorteUi(`.${styles.container__header__withTitle}`));
    const titleRow = (title: HTMLElement) =>
      title.matches(
        cssInNorteUi(
          `.${styles.container__header__title}`,
          ` .${styles.container__header__withTitle} > `
        )
      );

    // The rule under test is the one Card generates: the expected list must
    // equal it (see above), so matching against its CSS form is enough.
    const cases: [string, string[], boolean][] = [
      ["Norte UI", [nextNorteui], true],
      ["Norte UI dark", [nextNorteuiDark], true],
      ["next", [next], false],
      ["Norte UI > next", [nextNorteui, next], false],
      ["Norte UI > dark", [nextNorteui, dark], false],
      ["next > Norte UI", [next, nextNorteui], true],
      ["Norte UI > next > Norte UI", [nextNorteui, next, nextNorteui], true],
      [
        "Norte UI > next-dark > Norte UI dark",
        [nextNorteui, nextDark, nextNorteuiDark],
        true,
      ],
      [
        "Norte UI > next > Norte UI > next",
        [nextNorteui, next, nextNorteui, next],
        false,
      ],
      [
        "Norte UI > next > Norte UI > next > Norte UI",
        [nextNorteui, next, nextNorteui, next, nextNorteui],
        true,
      ],
    ];

    it.each(cases.map(([name, themes, expected]) => [name, expected, themes]))(
      "THEN %s gets the Norte UI header: %s",
      (_name, expected, themes) => {
        const { header, title } = renderInThemes(themes as string[]);
        expect(rowSelector(header)).toBe(expected);
        expect(titleRow(title)).toBe(expected);
      }
    );
  });

  describe("WHEN writing a selector for the hash-free styles.css", () => {
    it("THEN every selector in the list ends in the target class", () => {
      const selectors = [
        cssInNorteUi(`.${styles.container__header__withTitle}`),
        cssInNorteUi(
          `.${styles.container__header__title}`,
          ` .${styles.container__header__withTitle} > `
        ),
      ].flatMap((list) => list.split(/, (?=:is\()/));
      selectors.forEach((selector) => {
        expect(selector).toMatch(/\.nimbus-card_[\w-]+$/);
      });
    });
  });
});
