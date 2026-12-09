import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { ThemeProvider, alert } from "@nimbus-ds/styles";

import { Alert } from "./Alert";
import { type AlertProps } from "./alert.types";

const alertChildren = "myAlertChildren";
const alertTitle = "myAlertTitle";
const mockedRemoveAlert = jest.fn();

const makeSut = (
  rest?: Omit<AlertProps, "children">,
  children = alertChildren
) => {
  render(
    <Alert {...rest} data-testid="alert-element">
      {children}
    </Alert>
  );
};

describe("GIVEN <Alert />", () => {
  it("THEN should correctly render the title", () => {
    makeSut({ title: alertTitle });
    expect(screen.getByRole("heading").textContent).toBe(alertTitle);
  });

  it("THEN should correctly render the children", () => {
    makeSut();
    expect(screen.getByText(alertChildren).textContent).toBe(alertChildren);
  });

  it("THEN should correctly execute the onRemove function", () => {
    makeSut({ onRemove: mockedRemoveAlert });
    const dismissButton = screen.getByTestId("dismiss-alert-button");
    fireEvent.click(dismissButton);
    expect(mockedRemoveAlert).toBeCalled();
  });

  describe("THEN should correctly render the appearance", () => {
    it("THEN should correctly render the appearance base", () => {
      makeSut();
      expect(screen.getByRole("status").getAttribute("class")).toContain(
        "appearance_neutral"
      );
    });

    it("THEN should correctly render the appearance neutral", () => {
      makeSut({ appearance: "neutral" });
      expect(screen.getByRole("status").getAttribute("class")).toContain(
        "appearance_neutral"
      );
    });

    it("THEN should correctly render the appearance primary", () => {
      makeSut({ appearance: "primary" });
      expect(screen.getByRole("status").getAttribute("class")).toContain(
        "appearance_primary"
      );
    });

    it("THEN should correctly render the appearance success", () => {
      makeSut({ appearance: "success" });
      expect(screen.getByRole("status").getAttribute("class")).toContain(
        "appearance_success"
      );
    });

    it("THEN should correctly render the appearance warning", () => {
      makeSut({ appearance: "warning" });
      expect(screen.getByRole("alert").getAttribute("class")).toContain(
        "appearance_warning"
      );
    });

    it("THEN should correctly render the appearance danger", () => {
      makeSut({ appearance: "danger" });
      expect(screen.getByRole("alert").getAttribute("class")).toContain(
        "appearance_danger"
      );
    });
  });

  describe("THEN should correctly render or not based on the show property", () => {
    it("THEN should correctly render if show is true", () => {
      makeSut({ show: true });
      expect(screen.getByRole("status")).toBeTruthy();
    });

    it("THEN should not render if show is false", () => {
      makeSut({ show: false });
      expect(screen.queryByRole("status")).toBeNull();
    });
  });

  describe("WHEN it renders inside a theme", () => {
    const renderInTheme = (
      theme: React.ComponentProps<typeof ThemeProvider>["theme"],
      props: Omit<AlertProps, "children"> = { title: alertTitle }
    ) =>
      render(
        <ThemeProvider theme={theme}>
          <Alert {...props} data-testid="alert-element">
            {alertChildren}
          </Alert>
        </ThemeProvider>
      );
    // The icon sits right before the body, in its own column.
    const iconColumn = () =>
      screen.getByText(alertChildren).parentElement
        ?.previousElementSibling as HTMLElement | null;

    it.each(["next-norteui", "next-norteui-dark"] as const)(
      "THEN in %s the icon sits in a row with the title",
      (theme) => {
        renderInTheme(theme);
        const row = screen.getByRole("heading").parentElement as HTMLElement;
        expect(row.getAttribute("class")).toContain("container__title");
        expect(row.firstElementChild?.querySelector("svg")).toBeTruthy();
        expect(row.contains(screen.getByText(alertChildren))).toBe(false);
      }
    );

    it.each(["base", "dark", "next", "next-dark"] as const)(
      "THEN in %s the icon stays in its own column beside the title",
      (theme) => {
        renderInTheme(theme);
        const body = screen.getByRole("heading").parentElement as HTMLElement;
        expect(body.getAttribute("class")).toContain("container__body");
        expect(body.previousElementSibling?.querySelector("svg")).toBeTruthy();
      }
    );

    describe.each(["next-norteui", "next-norteui-dark"] as const)(
      "AND the theme is %s",
      (theme) => {
        it("THEN renders the icon once", () => {
          renderInTheme(theme);
          expect(
            screen.getByTestId("alert-element").querySelectorAll("svg")
          ).toHaveLength(1);
        });

        it("THEN keeps the role and aria-live", () => {
          renderInTheme(theme);
          const element = screen.getByRole("status");
          expect(element.getAttribute("aria-live")).toBe("polite");
          expect(element.getAttribute("data-testid")).toBe("alert-element");
        });

        it("THEN the dismiss button calls onRemove", () => {
          const onRemove = jest.fn();
          renderInTheme(theme, { title: alertTitle, onRemove });
          fireEvent.click(screen.getByTestId("dismiss-alert-button"));
          expect(onRemove).toHaveBeenCalledTimes(1);
        });

        it("THEN does not render when show is false", () => {
          renderInTheme(theme, { title: alertTitle, show: false });
          expect(screen.queryByRole("status")).toBeNull();
        });

        it("THEN without a title the icon stays in its own column and there is no title row", () => {
          renderInTheme(theme, {});
          const element = screen.getByTestId("alert-element");
          expect(screen.queryByRole("heading")).toBeNull();
          expect(
            element.querySelector('[class*="container__title"]')
          ).toBeNull();
          expect(iconColumn()?.querySelector("svg")).toBeTruthy();
          expect(element.querySelectorAll("svg")).toHaveLength(1);
        });
      }
    );

    describe("AND @nimbus-ds/styles does not have the title row class", () => {
      const rowClass = "container__title";
      const classnames = alert.classnames as Record<string, unknown>;
      const original = classnames[rowClass];

      beforeEach(() => {
        classnames[rowClass] = undefined;
      });

      afterEach(() => {
        classnames[rowClass] = original;
      });

      it("THEN in next-norteui the icon stays in its own column beside the title", () => {
        renderInTheme("next-norteui");
        const body = screen.getByRole("heading").parentElement as HTMLElement;
        expect(body.getAttribute("class")).toContain("container__body");
        expect(iconColumn()?.querySelector("svg")).toBeTruthy();
      });
    });
  });

  describe("WHEN it renders without a theme provider", () => {
    it("THEN the icon stays in its own column beside the title", () => {
      makeSut({ title: alertTitle });
      const body = screen.getByRole("heading").parentElement as HTMLElement;
      expect(body.getAttribute("class")).toContain("container__body");
      expect(body.previousElementSibling?.querySelector("svg")).toBeTruthy();
    });
  });
});
