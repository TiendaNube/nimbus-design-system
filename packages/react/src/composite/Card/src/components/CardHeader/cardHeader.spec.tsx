import React from "react";
import { render, screen } from "@testing-library/react";
import { card } from "@nimbus-ds/styles";

import { CardHeader } from "./CardHeader";
import { type CardHeaderProps } from "./cardHeader.types";

const makeSut = (props?: CardHeaderProps) => {
  render(<CardHeader {...props} data-testid="header-element" />);
};

describe("GIVEN <Card.Header />", () => {
  describe("WHEN rendered", () => {
    it("THEN should render the submitted title", () => {
      makeSut({ title: "My Title" });
      expect(screen.getByText("My Title")).toBeDefined();
      expect(screen.getByTestId("header-title")).toBeDefined();
    });
    it("THEN should not render the submitted title", () => {
      makeSut();
      expect(screen.queryByTestId("header-title")).toBeNull();
    });
    it("THEN should give the title the header title class", () => {
      makeSut({ title: "My Title" });
      expect(screen.getByTestId("header-title").className).toContain(
        card.classnames.container__header__title
      );
    });
  });

  describe("WHEN rendered with a title and children", () => {
    it("THEN should apply the title row class", () => {
      makeSut({ title: "My Title", children: <button type="button">Action</button> });
      expect(screen.getByTestId("header-element").className).toContain(
        card.classnames.container__header__withTitle
      );
    });
  });

  describe("WHEN rendered with a title and a numeric zero as children", () => {
    it("THEN should apply the title row class", () => {
      makeSut({ title: "Count", children: 0 });
      expect(screen.getByTestId("header-element").className).toContain(
        card.classnames.container__header__withTitle
      );
    });
  });

  describe("WHEN rendered with a title and children that render nothing", () => {
    it("THEN should not apply the title row class", () => {
      makeSut({ title: "My Title", children: false });
      expect(screen.getByTestId("header-element").className).not.toContain(
        card.classnames.container__header__withTitle
      );
    });
  });

  describe("WHEN rendered with only a title or only children", () => {
    it("THEN should not apply the title row class", () => {
      makeSut({ title: "My Title" });
      expect(screen.getByTestId("header-element").className).not.toContain(
        card.classnames.container__header__withTitle
      );
    });
    it("THEN should not apply the title row class without a title", () => {
      makeSut({ children: <button type="button">Action</button> });
      expect(screen.getByTestId("header-element").className).not.toContain(
        card.classnames.container__header__withTitle
      );
    });
  });
});
