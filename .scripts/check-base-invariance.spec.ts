import {
  collectAssignmentsByPath,
  compareThemeFile,
  isInvarianceException,
  type InvarianceException,
} from "./check-base-invariance";

const file = "packages/core/styles/src/themes/globals.css.ts";

const theme = (mediumSize: string, smallSize = "vars.spacing[5]"): string =>
  [
    "export const globalTheme = {",
    "  components: {",
    "    avatar: {",
    "      small: {",
    `        size: ${smallSize},`,
    "      },",
    "      medium: {",
    `        size: ${mediumSize},`,
    "      },",
    "    },",
    "  },",
    "};",
  ].join("\n");

const exception = (
  overrides: Partial<InvarianceException> = {}
): InvarianceException => ({
  file,
  path: "components.avatar.medium.size",
  from: "vars.spacing[6]",
  to: "vars.spacing[8]",
  reason: "Avatar medium grows to 32px.",
  pr: "https://github.com/TiendaNube/nimbus-design-system/pull/741",
  ...overrides,
});

describe("GIVEN check-base-invariance", () => {
  describe("WHEN collecting assignments by path", () => {
    it("THEN should key every value by its object path", () => {
      expect(collectAssignmentsByPath(theme("vars.spacing[6]"))).toEqual({
        "components.avatar.small.size": ["vars.spacing[5]"],
        "components.avatar.medium.size": ["vars.spacing[6]"],
      });
    });

    it("THEN should keep every value of a repeated path", () => {
      const content = [
        "const first = {",
        "  size: vars.spacing[1],",
        "};",
        "const second = {",
        "  size: vars.spacing[2],",
        "};",
      ].join("\n");
      expect(collectAssignmentsByPath(content)).toEqual({
        size: ["vars.spacing[1]", "vars.spacing[2]"],
      });
    });
  });

  describe("WHEN validating an exception entry", () => {
    it("THEN should accept an entry with every field", () => {
      expect(isInvarianceException(exception())).toBe(true);
    });

    it.each(["file", "path", "from", "to", "reason", "pr"])(
      "THEN should reject an entry with an empty %s",
      (field) => {
        expect(isInvarianceException({ ...exception(), [field]: "" })).toBe(
          false
        );
      }
    );
  });

  describe("WHEN a protected value changes without an exception", () => {
    it("THEN should report it", () => {
      const result = compareThemeFile(
        file,
        theme("vars.spacing[6]"),
        theme("vars.spacing[8]"),
        []
      );
      expect(result.errors).toEqual(
        expect.arrayContaining([
          expect.stringContaining("components.avatar.medium.size changed"),
        ])
      );
    });

    it("THEN should report it even when the old line appears elsewhere", () => {
      const result = compareThemeFile(
        file,
        theme("vars.spacing[6]", "vars.spacing[6]"),
        theme("vars.spacing[8]", "vars.spacing[6]"),
        []
      );
      expect(result.errors).toEqual([
        expect.stringContaining("components.avatar.medium.size changed"),
      ]);
    });
  });

  describe("WHEN an exception matches the change", () => {
    it("THEN should allow it and report it as applied", () => {
      const result = compareThemeFile(
        file,
        theme("vars.spacing[6]"),
        theme("vars.spacing[8]"),
        [exception()]
      );
      expect(result.errors).toEqual([]);
      expect(result.warnings).toEqual([]);
      expect(result.allowed).toEqual([
        expect.stringContaining("components.avatar.medium.size"),
      ]);
    });

    it("THEN should still report other changes", () => {
      const result = compareThemeFile(
        file,
        theme("vars.spacing[6]"),
        theme("vars.spacing[8]", "vars.spacing[4]"),
        [exception()]
      );
      expect(result.errors).toEqual(
        expect.arrayContaining([
          expect.stringContaining("components.avatar.small.size changed"),
        ])
      );
    });
  });

  describe("WHEN an exception does not match the change", () => {
    it("THEN should report the exception and the change", () => {
      const result = compareThemeFile(
        file,
        theme("vars.spacing[6]"),
        theme("vars.spacing[8]"),
        [exception({ to: "vars.spacing[7]" })]
      );
      expect(result.allowed).toEqual([]);
      expect(result.errors).toEqual(
        expect.arrayContaining([
          expect.stringContaining("does not change from"),
          expect.stringContaining("components.avatar.medium.size changed"),
        ])
      );
    });
  });

  describe("WHEN the baseline already has the exception value", () => {
    it("THEN should warn that the exception is stale", () => {
      const result = compareThemeFile(
        file,
        theme("vars.spacing[8]"),
        theme("vars.spacing[8]"),
        [exception()]
      );
      expect(result.errors).toEqual([]);
      expect(result.allowed).toEqual([]);
      expect(result.warnings).toEqual([
        expect.stringContaining("Stale exception"),
      ]);
    });
  });
});
