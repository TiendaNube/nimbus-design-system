import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

import { TimePicker } from "./TimePicker";

// `@nimbus-ds/styles` <= 9.77.0 has no `dropdownColumnWrapper` class.
jest.mock("@nimbus-ds/styles", () => {
  const actual = jest.requireActual("@nimbus-ds/styles");
  return {
    ...actual,
    timePicker: {
      ...actual.timePicker,
      classnames: {
        ...actual.timePicker.classnames,
        dropdownColumnWrapper: undefined,
      },
    },
  };
});

const { timePicker } = jest.requireActual("@nimbus-ds/styles");

describe("GIVEN <TimePicker /> with a version of styles without dropdownColumnWrapper", () => {
  describe("WHEN opening the dropdown mode", () => {
    it("THEN the column falls back to the column wrapper class", async () => {
      render(<TimePicker mode="dropdown" />);

      fireEvent.click(screen.getByRole("combobox"));

      await waitFor(() => {
        expect(
          document.getElementsByClassName(timePicker.classnames.columnWrapper)
            .length
        ).toBeGreaterThan(0);
      });
      expect(document.querySelector('[class="undefined"]')).toBeNull();
    });
  });
});
