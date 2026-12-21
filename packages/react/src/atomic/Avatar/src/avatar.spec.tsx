import React from "react";
import { render, screen } from "@testing-library/react";

import { Avatar } from "./Avatar";
import { type AvatarProps } from "./avatar.types";

const makeSut = (props: Partial<AvatarProps> = {}) => {
  render(
    <Avatar data-testid="avatar-element" {...props}>
      {props.children ?? "R"}
    </Avatar>
  );
};

describe("GIVEN <Avatar />", () => {
  describe("WHEN rendered without props", () => {
    it("THEN should show its initial", () => {
      makeSut();
      expect(screen.getByTestId("avatar-element").textContent).toBe("R");
    });

    it("THEN should use the medium size", () => {
      makeSut();
      expect(screen.getByTestId("avatar-element").className).toContain(
        "size_medium"
      );
    });

    it("THEN should use the neutral appearance", () => {
      makeSut();
      expect(screen.getByTestId("avatar-element").className).toContain(
        "appearance_neutral"
      );
    });
  });

  describe("WHEN rendered with size small", () => {
    it("THEN should use the small size", () => {
      makeSut({ size: "small" });
      expect(screen.getByTestId("avatar-element").className).toContain(
        "size_small"
      );
    });
  });

  describe("WHEN rendered with size large", () => {
    it("THEN should use the large size", () => {
      makeSut({ size: "large" });
      expect(screen.getByTestId("avatar-element").className).toContain(
        "size_large"
      );
    });
  });

  describe("WHEN rendered with appearance ai", () => {
    it("THEN should use the ai appearance", () => {
      makeSut({ appearance: "ai" });
      expect(screen.getByTestId("avatar-element").className).toContain(
        "appearance_ai"
      );
    });
  });

  describe("WHEN rendered with an icon", () => {
    it("THEN should render the icon inside the avatar", () => {
      makeSut({ children: <svg data-testid="avatar-icon" /> });
      expect(
        screen
          .getByTestId("avatar-element")
          .contains(screen.getByTestId("avatar-icon"))
      ).toBe(true);
    });
  });

  describe("WHEN rendered without an accessible name", () => {
    it("THEN should be hidden from assistive technologies", () => {
      makeSut();
      expect(
        screen.getByTestId("avatar-element").getAttribute("aria-hidden")
      ).toBe("true");
    });
  });

  describe("WHEN rendered with an accessible name", () => {
    it("THEN should be exposed as an image with that name", () => {
      makeSut({ "aria-label": "Avatar" });
      expect(screen.getByRole("img", { name: "Avatar" })).toBeDefined();
    });
  });

  describe("WHEN rendered with aria-labelledby", () => {
    it("THEN should be exposed as an image named by that element", () => {
      render(
        <>
          <span id="avatar-name">Avatar</span>
          <Avatar aria-labelledby="avatar-name">A</Avatar>
        </>
      );
      const element = screen.getByRole("img", { name: "Avatar" });
      expect(element.getAttribute("aria-hidden")).toBeNull();
    });
  });

  describe("WHEN a wrapper forwards tabIndex", () => {
    it("THEN should not make the avatar focusable", () => {
      const attrs: React.HTMLAttributes<HTMLElement> = { tabIndex: 0 };
      render(
        <Avatar data-testid="avatar-element" {...(attrs as AvatarProps)}>
          A
        </Avatar>
      );
      expect(
        screen.getByTestId("avatar-element").hasAttribute("tabindex")
      ).toBe(false);
    });
  });

  describe("WHEN rendered with appearance primary", () => {
    it("THEN should use the primary appearance", () => {
      makeSut({ appearance: "primary" });
      expect(screen.getByTestId("avatar-element").className).toContain(
        "appearance_primary"
      );
    });
  });

  describe.each(["medium", "large"] as const)(
    "WHEN rendered with a badge and size %s",
    (size) => {
      it("THEN should show the badge inside the avatar", () => {
        makeSut({ size, badge: <svg data-testid="badge-icon" /> });
        expect(
          screen
            .getByTestId("avatar-element")
            .contains(screen.getByTestId("badge-icon"))
        ).toBe(true);
      });

      it("THEN should not clip the badge", () => {
        makeSut({ size, badge: <svg data-testid="badge-icon" /> });
        expect(screen.getByTestId("avatar-element").className).toContain(
          "withBadge"
        );
      });

      it("THEN should use the badge size of the avatar", () => {
        makeSut({ size, badge: <svg data-testid="badge-icon" /> });
        expect(
          screen.getByTestId("badge-icon").parentElement?.className
        ).toContain(`badgeSize_${size}`);
      });
    }
  );

  describe("WHEN rendered with a badge and size small", () => {
    it("THEN should not render the badge", () => {
      makeSut({ size: "small", badge: <svg data-testid="badge-icon" /> });
      expect(screen.queryByTestId("badge-icon")).toBeNull();
    });

    it("THEN should render only its content", () => {
      makeSut({ size: "small", badge: <svg data-testid="badge-icon" /> });
      const element = screen.getByTestId("avatar-element");
      expect(element.childNodes.length).toBe(1);
      expect(element.className).not.toContain("withBadge");
    });
  });

  describe("WHEN rendered with a badge and no size", () => {
    it("THEN should use the medium badge size", () => {
      makeSut({ badge: <svg data-testid="badge-icon" /> });
      expect(
        screen.getByTestId("badge-icon").parentElement?.className
      ).toContain("badgeSize_medium");
    });
  });

  describe.each(["medium", "large"] as const)(
    "WHEN rendered with badgeVariant dot and size %s",
    (size) => {
      it("THEN should use the smaller dot size", () => {
        makeSut({
          size,
          badgeVariant: "dot",
          badge: <span data-testid="badge-dot" />
        });
        const className =
          screen.getByTestId("badge-dot").parentElement?.className;
        expect(className).toContain(`badgeDot_${size}`);
        expect(className).not.toContain("badgeSize_");
      });
    }
  );

  describe("WHEN rendered with outlined", () => {
    it("THEN should add the outline", () => {
      makeSut({ outlined: true });
      expect(screen.getByTestId("avatar-element").className).toContain(
        "outlined"
      );
    });
  });

  describe("WHEN rendered without outlined", () => {
    it("THEN should not add the outline", () => {
      makeSut();
      expect(screen.getByTestId("avatar-element").className).not.toContain(
        "outlined"
      );
    });
  });

  describe("WHEN rendered with badgeVariant logo", () => {
    it("THEN should use the logo badge size", () => {
      makeSut({
        badgeVariant: "logo",
        badge: <svg data-testid="badge-icon" />
      });
      const className =
        screen.getByTestId("badge-icon").parentElement?.className;
      expect(className).toContain("badgeSize_medium");
      expect(className).not.toContain("badgeDot_");
    });
  });

  describe("WHEN rendered with a badge and an aria-label", () => {
    it("THEN should hide the badge from assistive technologies", () => {
      makeSut({
        "aria-label": "Avatar",
        badge: <svg data-testid="badge-icon" />
      });
      expect(
        screen
          .getByTestId("badge-icon")
          .parentElement?.getAttribute("aria-hidden")
      ).toBe("true");
    });

    it("THEN should keep the avatar name", () => {
      makeSut({
        "aria-label": "Avatar",
        badge: <svg data-testid="badge-icon" />
      });
      expect(screen.getByRole("img", { name: "Avatar" })).toBeDefined();
    });
  });

  describe.each([undefined, null, false, true, "", []])(
    "WHEN rendered with badge %s",
    (badge) => {
      it("THEN should render only its content", () => {
        makeSut({ badge });
        const element = screen.getByTestId("avatar-element");
        expect(element.childNodes.length).toBe(1);
        expect(element.className).not.toContain("withBadge");
      });
    }
  );

  describe("WHEN rendered with badge 0", () => {
    it("THEN should keep 0 as badge content", () => {
      makeSut({ badge: 0 });
      expect(screen.getByTestId("avatar-element").className).toContain(
        "withBadge"
      );
    });

    it("THEN should render 0 inside the hidden badge", () => {
      makeSut({ badge: 0 });
      const badge = screen
        .getByTestId("avatar-element")
        .querySelector('[aria-hidden="true"]');
      expect(badge?.textContent).toBe("0");
    });
  });

  describe("WHEN rendered with a className", () => {
    it("THEN should keep it next to the avatar classes", () => {
      makeSut({ className: "custom-class" });
      expect(screen.getByTestId("avatar-element").className).toContain(
        "custom-class"
      );
    });
  });
});
