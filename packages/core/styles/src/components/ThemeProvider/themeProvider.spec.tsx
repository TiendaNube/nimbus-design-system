import React from "react";
import { render, screen } from "@testing-library/react";

import { ThemeProvider, useTheme } from ".";
import { type ThemeProviderProps } from "./themeProvider.types";

const RootProbe: React.FC = () => {
  const { refThemeProvider } = useTheme();
  return (
    <span data-testid="root-probe">
      {refThemeProvider.current ? "root mounted" : "root missing"}
    </span>
  );
};

const makeSut = (props: ThemeProviderProps) => {
  render(<ThemeProvider {...props} data-testid="theme-provider-element" />);
};

describe("GIVEN <ThemeProvider />", () => {
  describe("WHEN rendered", () => {
    it("THEN should render the submitted children", () => {
      makeSut({ children: "My children" });
      expect(screen.getByText("My children")).toBeDefined();
    });
  });

  describe("WHEN a child reads the root during the first mount", () => {
    it("THEN re-renders the child once the root element exists", () => {
      makeSut({ children: <RootProbe /> });
      expect(screen.getByTestId("root-probe").textContent).toBe("root mounted");
    });

    it("THEN keeps the same refThemeProvider object across renders", () => {
      const seenRefs = new Set<unknown>();
      const RefCollector: React.FC = () => {
        seenRefs.add(useTheme().refThemeProvider);
        return null;
      };

      makeSut({ children: <RefCollector /> });

      expect(seenRefs.size).toBe(1);
    });
  });

  describe("THEN should correctly render the submitted theme", () => {
    it("THEN should correctly render the padding default", () => {
      makeSut({ children: "My children" });
      expect(
        screen.getByTestId("theme-provider-element").getAttribute("class")
      ).toEqual("");
    });

    it("THEN should correctly render the padding base", () => {
      makeSut({ children: "My children", theme: "base" });
      expect(
        screen.getByTestId("theme-provider-element").getAttribute("class")
      ).toEqual("");
    });

    it("THEN should correctly render the padding dark", () => {
      makeSut({ children: "My children", theme: "dark" });
      expect(
        screen.getByTestId("theme-provider-element").getAttribute("class")
      ).toContain("dark");
    });

    it("THEN should correctly render the theme next", () => {
      makeSut({ children: "My children", theme: "next" });
      expect(
        screen.getByTestId("theme-provider-element").getAttribute("class")
      ).toContain("next");
    });

    it("THEN should correctly render the theme next-dark", () => {
      makeSut({ children: "My children", theme: "next-dark" });
      expect(
        screen.getByTestId("theme-provider-element").getAttribute("class")
      ).toContain("nextDark");
    });

    it("THEN should correctly render the theme next-norteui", () => {
      makeSut({ children: "My children", theme: "next-norteui" });
      expect(
        screen.getByTestId("theme-provider-element").getAttribute("class")
      ).toContain("nextNorteui");
    });

    it("THEN should correctly render the theme next-norteui-dark", () => {
      makeSut({ children: "My children", theme: "next-norteui-dark" });
      expect(
        screen.getByTestId("theme-provider-element").getAttribute("class")
      ).toContain("nextNorteuiDark");
    });
  });
});
