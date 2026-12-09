import React from "react";
import { render, screen } from "@testing-library/react";

// Renders the component against an older @nimbus-ds/styles: one without the
// container class and without `components.segmentedControl` theme values.
jest.mock("@nimbus-ds/styles", () => {
  const actual = jest.requireActual("@nimbus-ds/styles");
  const { segmentedControl: _, ...components } = actual.themeVars.components;
  return {
    ...actual,
    themeVars: { ...actual.themeVars, components },
    segmentedControl: {
      sprinkle: actual.segmentedControl.sprinkle,
      subcomponents: actual.segmentedControl.subcomponents,
    },
  };
});

// eslint-disable-next-line import/first
import { SegmentedControl } from "./SegmentedControl";

describe("<SegmentedControl /> with an older @nimbus-ds/styles", () => {
  it("renders the container without the container class", () => {
    render(
      <SegmentedControl className="custom-class">
        <SegmentedControl.Button id="option1" label="Option 1">
          Option 1
        </SegmentedControl.Button>
      </SegmentedControl>
    );
    const container = screen.getByTestId("segmented-control-container");

    expect(container).toHaveClass("custom-class");
    expect(container.className).not.toContain("undefined");
    expect(container.className).not.toContain(
      "nimbus-segmented-control_container"
    );
  });

  it("keeps the previous skeleton size", () => {
    render(<SegmentedControl.ButtonSkeleton data-testid="skeleton" />);
    const style = screen.getByTestId("skeleton").getAttribute("style");

    expect(style).toMatch(/--height__\w{0,9}: 2rem;/);
    expect(style).toMatch(/--borderRadius__\w{0,9}: 0.5rem;/);
  });
});
