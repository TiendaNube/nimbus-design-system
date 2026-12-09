import React from "react";
import { render, screen } from "@testing-library/react";
import { SegmentedControlButtonSkeleton } from ".";

describe("SegmentedControlButtonSkeleton", () => {
  it("should render skeleton with default props", () => {
    render(<SegmentedControlButtonSkeleton data-testid="skeleton" />);
    const skeleton = screen.getByTestId("skeleton");

    expect(skeleton).toBeInTheDocument();
    expect(skeleton.className).toContain("nimbus-skeleton_base");
  });

  it("should read its height and radius from the theme", () => {
    render(<SegmentedControlButtonSkeleton data-testid="skeleton" />);
    const style = screen.getByTestId("skeleton").getAttribute("style");

    // The size comes from the theme, so Norte UI can make it 20px tall.
    expect(style).toMatch(
      /--height__\w{0,9}: var\(--nimbus-components-segmentedControl-skeleton-height\);/
    );
    expect(style).toMatch(
      /--borderRadius__\w{0,9}: var\(--nimbus-components-segmentedControl-skeleton-borderRadius\);/
    );
  });

  it("should keep a height passed by the consumer", () => {
    render(
      <SegmentedControlButtonSkeleton data-testid="skeleton" height="40px" />
    );

    expect(screen.getByTestId("skeleton").getAttribute("style")).toMatch(
      /--height__\w{0,9}: 40px;/
    );
  });

  it("should apply additional props to skeleton element", () => {
    render(<SegmentedControlButtonSkeleton data-testid="custom-skeleton" />);
    const skeleton = screen.getByTestId("custom-skeleton");

    expect(skeleton).toBeInTheDocument();
  });
});
