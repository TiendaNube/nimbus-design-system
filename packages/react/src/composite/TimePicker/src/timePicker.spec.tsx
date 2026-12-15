import React, { useState } from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ThemeProvider, timePicker } from "@nimbus-ds/styles";

import { TimePicker } from "./TimePicker";
import type { TimePickerProps } from "./timePicker.types";

const makeSut = (props: Partial<TimePickerProps> = {}) =>
  render(<TimePicker data-testid="timepicker-element" {...props} />);

const ControlledTimePicker = (props: Partial<TimePickerProps> = {}) => {
  const [time, setTime] = useState<string | null>(props.value as string | null);
  return (
    <TimePicker
      data-testid="controlled-timepicker"
      {...props}
      value={time}
      onChange={(value) => setTime(value)}
    />
  );
};

describe("GIVEN <TimePicker />", () => {
  describe("WHEN rendered with default props", () => {
    it("THEN should display the input with placeholder", () => {
      makeSut({ placeholder: "Select time" });
      expect(screen.getByPlaceholderText("Select time")).toBeDefined();
    });

    it("THEN should display the clock icon", () => {
      makeSut();
      expect(screen.getByRole("combobox")).toBeDefined();
    });

    it("THEN should have aria-haspopup attribute", () => {
      makeSut();
      expect(screen.getByRole("combobox").getAttribute("aria-haspopup")).toBe(
        "listbox"
      );
    });
  });

  describe("WHEN clicking the input", () => {
    it("THEN should open the picker panel", async () => {
      makeSut();
      const input = screen.getByRole("combobox");

      fireEvent.click(input);

      await waitFor(() => {
        expect(screen.getAllByRole("listbox").length).toBeGreaterThan(0);
      });
    });

    it("THEN should update aria-expanded attribute", async () => {
      makeSut();
      const input = screen.getByRole("combobox");

      expect(input.getAttribute("aria-expanded")).toBe("false");

      fireEvent.click(input);

      await waitFor(() => {
        expect(input.getAttribute("aria-expanded")).toBe("true");
      });
    });
  });

  describe("WHEN rendered with a value in 24h format", () => {
    it("THEN should display the formatted time in the input", () => {
      makeSut({ value: "14:30", format: "24h" });
      expect(screen.getByDisplayValue("14:30")).toBeDefined();
    });
  });

  describe("WHEN rendered with a value in 12h format", () => {
    it("THEN should display the formatted time with AM/PM", () => {
      makeSut({ value: "09:30 AM", format: "12h" });
      expect(screen.getByDisplayValue("09:30 AM")).toBeDefined();
    });
  });

  describe("WHEN rendered with 12h format", () => {
    it("THEN should show AM/PM selector when panel is open", async () => {
      makeSut({ format: "12h" });
      const input = screen.getByRole("combobox");

      fireEvent.click(input);

      await waitFor(() => {
        expect(
          screen.getByRole("radiogroup", { name: "AM/PM selector" })
        ).toBeDefined();
      });
    });
  });

  describe("WHEN rendered as dropdown variant", () => {
    it("THEN should show time options in the dropdown", async () => {
      makeSut({ mode: "dropdown", step: 30 });
      const input = screen.getByRole("combobox");

      fireEvent.click(input);

      await waitFor(() => {
        expect(screen.getByRole("listbox")).toBeDefined();
        expect(screen.getByText("00:00")).toBeDefined();
        expect(screen.getByText("00:30")).toBeDefined();
      });
    });
  });

  describe("WHEN selecting a time in dropdown variant", () => {
    it("THEN should call onChange with the selected value only on panel close", async () => {
      const handleChange = jest.fn();
      makeSut({ mode: "dropdown", step: 60, onChange: handleChange });
      const input = screen.getByRole("combobox");

      fireEvent.click(input);

      await waitFor(() => {
        const option = screen.getByText("10:00");
        fireEvent.click(option);
      });

      expect(handleChange).not.toHaveBeenCalled();

      fireEvent.keyDown(input, { key: "Escape" });

      await waitFor(() => {
        expect(handleChange).toHaveBeenCalledWith("10:00", expect.any(Date));
      });
    });

    it("THEN should close the panel and commit value on escape", async () => {
      makeSut({ mode: "dropdown", step: 60 });
      const input = screen.getByRole("combobox");

      fireEvent.click(input);

      await waitFor(() => {
        const option = screen.getByText("10:00");
        fireEvent.click(option);
      });

      fireEvent.keyDown(input, { key: "Escape" });

      await waitFor(() => {
        expect(input.getAttribute("aria-expanded")).toBe("false");
      });
    });
  });

  describe("WHEN disabled", () => {
    it("THEN should not open the panel on click", async () => {
      makeSut({ disabled: true });
      const input = screen.getByRole("combobox");

      fireEvent.click(input);

      await waitFor(() => {
        expect(input.getAttribute("aria-expanded")).toBe("false");
      });
    });

    it("THEN should have disabled attribute on input", () => {
      makeSut({ disabled: true });
      expect(screen.getByRole("combobox")).toBeDisabled();
    });
  });

  describe("WHEN pressing Escape key", () => {
    it("THEN should close the panel", async () => {
      makeSut();
      const input = screen.getByRole("combobox");

      fireEvent.click(input);

      await waitFor(() => {
        expect(input.getAttribute("aria-expanded")).toBe("true");
      });

      fireEvent.keyDown(input, { key: "Escape" });

      await waitFor(() => {
        expect(input.getAttribute("aria-expanded")).toBe("false");
      });
    });
  });

  describe("WHEN rendered with controlled open state", () => {
    it("THEN should respect the open prop", async () => {
      const { rerender } = render(
        <TimePicker data-testid="controlled-open" open={false} />
      );

      const input = screen.getByRole("combobox");
      expect(input.getAttribute("aria-expanded")).toBe("false");

      rerender(<TimePicker data-testid="controlled-open" open />);

      await waitFor(() => {
        expect(input.getAttribute("aria-expanded")).toBe("true");
      });
    });

    it("THEN should call onOpenChange when interaction occurs", async () => {
      const handleOpenChange = jest.fn();
      makeSut({ onOpenChange: handleOpenChange });

      const input = screen.getByRole("combobox");
      fireEvent.click(input);

      expect(handleOpenChange).toHaveBeenCalledWith(true);
    });
  });

  describe("WHEN rendered with controlled value", () => {
    it("THEN should update display when value changes", () => {
      render(<ControlledTimePicker value="10:00" />);
      expect(screen.getByDisplayValue("10:00")).toBeDefined();
    });
  });

  describe("WHEN rendered with accessibility attributes", () => {
    it("THEN should apply aria-label", () => {
      makeSut({ "aria-label": "Select appointment time" });
      expect(screen.getByRole("combobox").getAttribute("aria-label")).toBe(
        "Select appointment time"
      );
    });
  });

  describe("WHEN rendered with name and id", () => {
    it("THEN should apply name to the input", () => {
      makeSut({ name: "appointment-time" });
      expect(screen.getByRole("combobox").getAttribute("name")).toBe(
        "appointment-time"
      );
    });

    it("THEN should apply id to the input", () => {
      makeSut({ id: "time-input" });
      expect(screen.getByRole("combobox").getAttribute("id")).toBe(
        "time-input"
      );
    });
  });

  describe("WHEN rendered with required", () => {
    it("THEN should apply required attribute", () => {
      makeSut({ required: true });
      expect(screen.getByRole("combobox")).toBeRequired();
    });
  });

  describe("WHEN step prop is set in dropdown variant", () => {
    it("THEN should display options at correct intervals", async () => {
      makeSut({ mode: "dropdown", step: 15 });
      const input = screen.getByRole("combobox");

      fireEvent.click(input);

      await waitFor(() => {
        expect(screen.getByText("00:00")).toBeDefined();
        expect(screen.getByText("00:15")).toBeDefined();
        expect(screen.getByText("00:30")).toBeDefined();
        expect(screen.getByText("00:45")).toBeDefined();
      });
    });
  });

  describe("WHEN rendered inside a ThemeProvider", () => {
    it("THEN the panel renders inside the ThemeProvider root, not in document.body", async () => {
      const { container } = render(
        <ThemeProvider theme="next-norteui">
          <TimePicker data-testid="timepicker-element" />
        </ThemeProvider>
      );

      fireEvent.click(screen.getByRole("combobox"));

      await waitFor(() => {
        expect(screen.getAllByRole("listbox").length).toBeGreaterThan(0);
      });
      const providerRoot = container.firstElementChild as HTMLElement;
      screen.getAllByRole("listbox").forEach((listbox) => {
        expect(providerRoot.contains(listbox)).toBe(true);
      });
    });

    it("THEN the panel keeps rendering in document.body when there is no ThemeProvider", async () => {
      const { container } = makeSut();

      fireEvent.click(screen.getByRole("combobox"));

      await waitFor(() => {
        expect(screen.getAllByRole("listbox").length).toBeGreaterThan(0);
      });
      screen.getAllByRole("listbox").forEach((listbox) => {
        expect(container.contains(listbox)).toBe(false);
        expect(document.body.contains(listbox)).toBe(true);
      });
    });
  });

  describe("WHEN choosing the column wrapper class", () => {
    const { classnames } = timePicker;

    it("THEN the dropdown mode uses the dropdown column wrapper", async () => {
      makeSut({ mode: "dropdown" });

      fireEvent.click(screen.getByRole("combobox"));

      await waitFor(() => {
        expect(
          document.getElementsByClassName(classnames.dropdownColumnWrapper)
            .length
        ).toBeGreaterThan(0);
      });
    });

    it("THEN the scroll mode uses the scroll column wrapper", async () => {
      makeSut({ mode: "scroll" });

      fireEvent.click(screen.getByRole("combobox"));

      await waitFor(() => {
        expect(
          document.getElementsByClassName(classnames.columnWrapper).length
        ).toBeGreaterThan(0);
      });
      expect(
        document.getElementsByClassName(classnames.dropdownColumnWrapper).length
      ).toBe(0);
    });
  });
});
