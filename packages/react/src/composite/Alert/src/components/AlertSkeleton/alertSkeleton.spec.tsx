import React from "react";
import { render, screen } from "@testing-library/react";

import { AlertSkeleton } from "./AlertSkeleton";
import { type AlertSkeletonProps } from "./alertSkeleton.types";
import { getSkeletonSize } from "./alertSkeleton.definitions";

const makeSut = (props?: AlertSkeletonProps) => {
  render(<AlertSkeleton {...props} data-testid="skeleton-element" />);
};

describe("GIVEN <Alert.Skeleton />", () => {
  describe("WHEN rendered", () => {
    it("THEN should render skeleton base", () => {
      makeSut();
      const skeleton = screen.getByTestId("skeleton-element");
      expect(skeleton.getAttribute("style")).toMatch(/--width__\w{0,9}: 100%;/);
      // The size comes from the theme, so Norte UI can make it 104px tall.
      expect(skeleton.getAttribute("style")).toMatch(
        /--height__\w{0,9}: var\(--nimbus-components-alert-skeleton-height\);/
      );
      expect(skeleton.getAttribute("style")).toMatch(
        /--borderRadius__\w{0,9}: var\(--nimbus-components-alert-skeleton-borderRadius\);/
      );
    });
  });

  describe("WHEN rendered with width and height", () => {
    it("THEN the props win over the theme size", () => {
      makeSut({ width: "10rem", height: "3rem" });
      const skeleton = screen.getByTestId("skeleton-element");
      expect(skeleton.getAttribute("style")).toMatch(
        /--width__\w{0,9}: 10rem;/
      );
      expect(skeleton.getAttribute("style")).toMatch(
        /--height__\w{0,9}: 3rem;/
      );
    });
  });

  describe("WHEN @nimbus-ds/styles has no Alert theme values", () => {
    it("THEN should keep the previous height and border radius", () => {
      expect(getSkeletonSize({})).toEqual({
        height: "4.875rem",
        borderRadius: "0.5rem",
      });
    });
  });

  describe("WHEN @nimbus-ds/styles does not export the theme variables", () => {
    it("THEN should keep the previous height and border radius", () => {
      expect(getSkeletonSize(undefined)).toEqual({
        height: "4.875rem",
        borderRadius: "0.5rem",
      });
    });
  });

  describe("WHEN the theme has Alert skeleton values", () => {
    it("THEN should use them", () => {
      expect(
        getSkeletonSize({
          components: {
            alert: { skeleton: { height: "6.5rem", borderRadius: "0.75rem" } },
          },
        })
      ).toEqual({ height: "6.5rem", borderRadius: "0.75rem" });
    });
  });
});
