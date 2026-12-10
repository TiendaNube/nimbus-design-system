import type { Compiler } from "webpack";

import { cssHashRemoverPlugin } from "./cssHashRemoverPlugin";

// Runs the plugin on an index.css source with a minimal compiler double and
// returns the styles.css it emits.
const removeHashes = (indexCss: string): string => {
  let emitted = "";
  class RawSource {
    value: string;

    constructor(value: string) {
      this.value = value;
    }

    source() {
      return this.value;
    }
  }
  const compiler = {
    webpack: {
      Compilation: { PROCESS_ASSETS_STAGE_SUMMARIZE: 0 },
      sources: { RawSource },
    },
    hooks: {
      thisCompilation: {
        tap: (_name: string, onCompilation: (compilation: unknown) => void) =>
          onCompilation({
            hooks: {
              processAssets: {
                tap: (
                  _options: unknown,
                  onAssets: (assets: Record<string, unknown>) => void
                ) => onAssets({ "./index.css": { source: () => indexCss } }),
              },
            },
            emitAsset: (_file: string, source: RawSource) => {
              emitted = source.source();
            },
          }),
      },
    },
  };
  cssHashRemoverPlugin.apply(compiler as unknown as Compiler);
  return emitted;
};

const norteUi =
  ":is(.nimbus-theme-nextNorteui_variables__cu7bv0,.nimbus-theme-nextNorteuiDark_variables__1f4gnxx0)";
const otherTheme =
  ":is(.nimbus-theme-dark_variables__1l9k5vd0,.nimbus-theme-next_variables__43pcul0,.nimbus-theme-nextDark_variables__1ou5m8q0)";
const row = ".nimbus-card_container__header__withTitle__tid0fo2";
const title = ".nimbus-card_container__header__title__tid0fo3";

describe("GIVEN the cssHashRemoverPlugin", () => {
  describe("WHEN a rule selector ends in the class", () => {
    it("THEN removes the hash from that class", () => {
      const css = removeHashes(
        ".nimbus-button_base__epefcs0{display:flex}.nimbus-button_base__epefcs0:hover{opacity:1}"
      );
      expect(css).toBe(
        ".nimbus-button_base{display:flex}.nimbus-button_base:hover{opacity:1}"
      );
    });
  });

  describe("WHEN reading the Norte UI Card.Header rules", () => {
    // Same shape as the build output: the theme :not() sits before the class,
    // so every selector still ends in a Card class.
    const indexCss = [
      `${norteUi} :not(${norteUi} ${otherTheme} *)${row}{display:flex}`,
      `${norteUi} div>:not(${norteUi} ${otherTheme} *)${title}{font-size:1rem}`,
      `${norteUi} ${row}>:not(${norteUi} ${otherTheme} *)${title}{flex:1 1 10rem}`,
    ].join("");

    it("THEN removes the hash from both header classes", () => {
      const css = removeHashes(indexCss);
      expect(css).toContain(".nimbus-card_container__header__withTitle{");
      expect(css).toContain(".nimbus-card_container__header__title{");
      expect(css).not.toContain("__tid0fo2");
      expect(css).not.toContain("__tid0fo3");
    });
  });

  describe("WHEN reading the Accordion global rules that end in :not()", () => {
    const content = ".nimbus-accordion_header__content__y3v9ic4";
    const description = ".nimbus-accordion_header__description__y3v9ic5";
    const titleClass = ".nimbus-accordion_header__title__y3v9ic6";
    // Same shape as the build output: each class has its own rule, and the
    // global rules use them inside :not().
    const ownRules = [
      `${content}{display:flex}`,
      `${description}{width:100%}`,
      `${titleClass}{display:flex}`,
    ].join("");
    const globalRules = [
      `${description}>:not(${titleClass}){color:red}`,
      `${titleClass}>:not(h5){line-height:1}`,
      `${content}>:last-child:not(${description}){color:red}`,
    ].join("");

    it("THEN removes every hash, including the ones inside :not()", () => {
      const css = removeHashes(ownRules + globalRules);
      expect(css).not.toMatch(/__y3v9ic\d/);
      expect(css).toContain(
        ".nimbus-accordion_header__description>:not(.nimbus-accordion_header__title)"
      );
      expect(css).toContain(
        ".nimbus-accordion_header__content>:last-child:not(.nimbus-accordion_header__description)"
      );
    });

    it("THEN keeps the hash inside :not() when the class has no rule of its own", () => {
      const css = removeHashes(globalRules);
      expect(css).toContain("__y3v9ic6");
    });
  });

  describe("WHEN a class only appears before a pseudo-class it does not know", () => {
    it("THEN keeps its hash, which is why Card writes the :not() first", () => {
      const css = removeHashes(
        `${norteUi} ${row}:not(${norteUi} ${otherTheme} *){display:flex}`
      );
      expect(css).toContain("__tid0fo2");
    });
  });
  describe("WHEN reading the Norte UI Pagination page hover rule", () => {
    const page = ".nimbus-pagination_button__page__tid0fo4";
    const current = ".nimbus-pagination_button__current__tid0fo5";
    // Same shape as the build output: the theme :not() sits before the class,
    // and the hover rule ends in a single :hover.
    const hover = (target: string) =>
      `${norteUi} :not(${norteUi} ${otherTheme} *)${target}:hover{background:red}`;

    it("THEN removes the hash from the page button class", () => {
      const css = removeHashes(hover(page));
      expect(css).toContain(".nimbus-pagination_button__page:hover{");
      expect(css).not.toContain("__tid0fo4");
    });

    it("THEN removes the hash from the current page class through its hover rule", () => {
      const css = removeHashes(hover(current));
      expect(css).toContain(".nimbus-pagination_button__current:hover{");
      expect(css).not.toContain("__tid0fo5");
    });

    it("AND keeps the hash when the hover rule ends in :hover:not(:disabled)", () => {
      // The reason the Pagination hover rules end in a single :hover.
      const css = removeHashes(
        `${norteUi} :not(${norteUi} ${otherTheme} *)${page}:hover:not(:disabled){background:red}`
      );
      expect(css).toContain("__tid0fo4");
    });
  });
});
