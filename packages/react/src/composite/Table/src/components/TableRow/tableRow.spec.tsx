import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { ThemeProvider, table } from "@nimbus-ds/styles";

import { TableRow } from "./TableRow";
import { type TableRowProps } from "./tableRow.types";

const mockedClickFunction = jest.fn();

const cellChildren = <td>My content</td>;

const makeSut = (
  rest?: Omit<TableRowProps, "children">,
  children = cellChildren
) => {
  render(
    <table>
      <tbody>
        <TableRow {...rest} data-testid="table-element">
          {children}
        </TableRow>
      </tbody>
    </table>
  );
};

describe("GIVEN <TableRow />", () => {
  describe("WHEN rendered", () => {
    it("THEN should correctly render the submitted content", () => {
      makeSut();
      expect(screen.getByText("My content")).toBeDefined();
    });

    it("THEN should correctly execute the onClick function", () => {
      makeSut({
        onClick: mockedClickFunction,
      });
      const rowClick = screen.getByRole<HTMLTableRowElement>("row");
      fireEvent.click(rowClick);
      expect(mockedClickFunction).toBeCalled();
    });

    it("THEN should correctly render the id", () => {
      makeSut({
        id: "myId",
      });
      expect(screen.getByRole<HTMLTableRowElement>("row").id).toContain("myId");
    });
  });
});

type Theme = NonNullable<React.ComponentProps<typeof ThemeProvider>["theme"]>;

const activeBackground = (theme: Theme, rest?: Partial<TableRowProps>) => {
  render(
    <ThemeProvider theme={theme}>
      <table>
        <tbody>
          <TableRow {...rest}>{cellChildren}</TableRow>
        </tbody>
      </table>
    </ThemeProvider>
  );
  return screen
    .getByRole<HTMLTableRowElement>("row")
    .style.getPropertyValue("--nimbus-table-row-bg-active");
};

describe("GIVEN <TableRow /> pressed background", () => {
  describe("WHEN no backgroundColor is passed", () => {
    it.each<Theme>(["base", "dark", "next", "next-dark"])(
      "THEN %s keeps primary-surface",
      (theme) => {
        expect(activeBackground(theme)).toBe(
          table.properties.backgroundColor["primary-surface"]
        );
      }
    );

    it.each<Theme>(["next-norteui", "next-norteui-dark"])(
      "THEN %s uses neutral-surfaceDisabled",
      (theme) => {
        expect(activeBackground(theme)).toBe(
          table.properties.backgroundColor["neutral-surfaceDisabled"]
        );
      }
    );
  });

  describe("WHEN backgroundColor is passed without a pressed color", () => {
    const backgroundColor = {
      rest: "neutral-background",
      hover: "neutral-surface",
    } as const;

    it.each<Theme>(["next-norteui", "next-norteui-dark"])(
      "THEN %s adds neutral-surfaceDisabled",
      (theme) => {
        expect(activeBackground(theme, { backgroundColor })).toBe(
          table.properties.backgroundColor["neutral-surfaceDisabled"]
        );
      }
    );

    it.each<Theme>(["base", "dark", "next", "next-dark"])(
      "THEN %s adds no pressed color",
      (theme) => {
        expect(activeBackground(theme, { backgroundColor })).toBe("");
      }
    );

    it("THEN a single color for every state is kept under Norte UI", () => {
      expect(
        activeBackground("next-norteui", { backgroundColor: "neutral-surface" })
      ).toBe("");
    });
  });

  describe("WHEN backgroundColor is passed under Norte UI", () => {
    it("THEN the given pressed color is kept", () => {
      expect(
        activeBackground("next-norteui", {
          backgroundColor: {
            rest: "neutral-background",
            active: "primary-surface",
          },
        })
      ).toBe(table.properties.backgroundColor["primary-surface"]);
    });
  });
});
