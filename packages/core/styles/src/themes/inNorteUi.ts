import { variables as dark } from "./nimbus-theme-dark.css";
import { variables as next } from "./nimbus-theme-next.css";
import { variables as nextDark } from "./nimbus-theme-nextDark.css";
import { variables as nextNorteui } from "./nimbus-theme-nextNorteui.css";
import { variables as nextNorteuiDark } from "./nimbus-theme-nextNorteuiDark.css";

const norteUiTheme = `:is(${nextNorteui}, ${nextNorteuiDark})`;
const otherTheme = `:is(${dark}, ${next}, ${nextDark})`;

/**
 * Builds the selector list for a Norte UI rule: `target` (the class the rule
 * styles, written last) only matches when the closest theme around it is Norte
 * UI. Each entry walks a chain of nested themes that ends in Norte UI, and the
 * :not() drops the element when a dark, next or next-dark theme sits after that
 * chain. So Norte UI > next keeps the next look, and Norte UI > next >
 * Norte UI gets the Norte UI look again. Chains cover up to three Norte UI
 * levels. The base theme adds no class, so a base provider nested in Norte UI
 * cannot be told apart.
 *
 * The :not() goes before `target` so every selector still ends in the class:
 * cssHashRemoverPlugin only strips hashes from classes right before the
 * declaration block when it writes the hash-free styles.css.
 */
export const inNorteUi = (target: string, combinator = " ") =>
  [0, 1, 2]
    .map((nested) => {
      const chain = [
        norteUiTheme,
        ...new Array<string>(nested).fill(`${otherTheme} ${norteUiTheme}`),
      ].join(" ");
      return `${chain}${combinator}:not(${chain} ${otherTheme} *)${target}`;
    })
    .join(", ");
