import type {
  GlobalStyleRule,
  StyleRule,
  createTheme as CreateTheme,
  globalStyle as GlobalStyle,
  style as Style,
} from "@vanilla-extract/css";
import { vars } from "../../../themes/contract.css";
import { globalTheme } from "../../../themes/globals.css";
import { inNorteUi } from "../../../themes/inNorteUi";
import { tableNorteui } from "../../../themes/tableNorteui";
import dark from "../../../themes/nimbus-theme-dark.css";
import next from "../../../themes/nimbus-theme-next.css";
import nextDark from "../../../themes/nimbus-theme-nextDark.css";
import nextNorteui from "../../../themes/nimbus-theme-nextNorteui.css";
import nextNorteuiDark from "../../../themes/nimbus-theme-nextNorteuiDark.css";
import { styles, tableSprinkle } from "./nimbus-table.css";
import { styles as linkStyles } from "../../atomic/link/nimbus-link.css";
import { styles as textStyles } from "../../atomic/text/nimbus-text.css";

type Captured = {
  themeTokens: Record<string, unknown>;
  styles: Record<string, StyleRule>;
  globals: Record<string, GlobalStyleRule>;
};

// jest.mock is hoisted above the imports, so the captured values live inside
// the mock factory and are read back with jest.requireMock.
jest.mock("@vanilla-extract/css", () => {
  const actual = jest.requireActual<{
    createTheme: typeof CreateTheme;
    style: typeof Style;
    globalStyle: typeof GlobalStyle;
  }>("@vanilla-extract/css");
  const captured: Captured = { themeTokens: {}, styles: {}, globals: {} };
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
    globalStyle: (selector: string, rule: GlobalStyleRule) => {
      captured.globals[selector] = rule;
      return actual.globalStyle(selector, rule);
    },
  };
});

const { captured } = jest.requireMock<{ captured: Captured }>(
  "@vanilla-extract/css"
);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const tableOf = (themeClassName: string): unknown => {
  const theme = captured.themeTokens[themeClassName];
  if (!isRecord(theme) || !isRecord(theme.components)) return undefined;
  return theme.components.table;
};

const tableVars = vars.components.table;

describe("GIVEN the Table theme values", () => {
  describe("WHEN reading the values for base, dark, next and next-dark", () => {
    it("THEN base keeps the values the Table had before", () => {
      expect(globalTheme.components.table).toEqual({
        row: { borderColor: vars.colors.neutral.surface },
        cell: { verticalAlign: "top" },
      });
    });

    it.each([
      ["dark", dark],
      ["next", next],
      ["next-dark", nextDark],
    ])("THEN %s keeps the base Table values", (_theme, themeClassName) => {
      expect(tableOf(themeClassName)).toEqual(globalTheme.components.table);
    });
  });

  describe("WHEN reading the values for Norte UI", () => {
    it.each([
      ["next-norteui", nextNorteui],
      ["next-norteui-dark", nextNorteuiDark],
    ])("THEN %s uses the Norte UI Table", (_theme, themeClassName) => {
      expect(tableOf(themeClassName)).toEqual({
        row: { borderColor: vars.colors.neutral.surfaceHighlight },
        cell: { verticalAlign: "middle" },
      });
    });
  });
});

describe("GIVEN the Table styles", () => {
  describe("WHEN reading the row and cell rules", () => {
    it("THEN the row divider color comes from the theme", () => {
      expect(captured.styles[styles.container__row].borderColor).toBe(
        tableVars.row.borderColor
      );
    });

    it("THEN the cell vertical alignment comes from the theme", () => {
      expect(captured.styles[styles.container__cell].verticalAlign).toBe(
        tableVars.cell.verticalAlign
      );
    });
  });

  describe("WHEN reading the row background colors", () => {
    it("THEN neutral-surfaceDisabled is available for a selected row", () => {
      expect(
        tableSprinkle.properties.backgroundColor["neutral-surfaceDisabled"]
      ).toBe(vars.colors.neutral.surfaceDisabled);
    });
  });

  describe("WHEN reading the body link rules", () => {
    const bodyLink = `${linkStyles.base}:not(:disabled)`;
    const inBody = (link: string) =>
      inNorteUi(link, ` ${styles.container__body} `);

    it("THEN an enabled link is neutral.textHigh only under Norte UI", () => {
      expect(captured.globals[inBody(bodyLink)]).toEqual({
        color: vars.colors.neutral.textHigh,
      });
    });

    it("THEN a Text inside the link follows the link color", () => {
      expect(
        captured.globals[inBody(`${bodyLink} ${textStyles.base}`)]
      ).toEqual({ color: "inherit" });
    });

    it("THEN a link is underlined on hover and when pressed", () => {
      expect(
        captured.globals[
          [inBody(`${bodyLink}:hover`), inBody(`${bodyLink}:active`)].join(", ")
        ]
      ).toEqual({ textDecoration: "underline" });
    });
  });

  describe("WHEN reading the head rules", () => {
    it("THEN the head row is neutral.surface only under Norte UI", () => {
      expect(
        captured.globals[
          inNorteUi(styles.container__row, ` ${styles.container__head} > `)
        ]
      ).toEqual({ backgroundColor: tableNorteui.head.background });
      expect(tableNorteui.head.background).toBe(vars.colors.neutral.surface);
    });

    it("THEN the fixed head cells get the same background", () => {
      expect(
        captured.globals[
          inNorteUi(styles.container__cell_fixed, ` ${styles.container__head} `)
        ]
      ).toEqual({ backgroundColor: tableNorteui.head.background });
    });
  });
});
