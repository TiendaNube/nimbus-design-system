import { createTheme } from "@vanilla-extract/css";
import tokens from "@nimbus-ds/tokens/dist/js/tokens";

import { vars } from "./contract.css";
import { buttonNorteui } from "./buttonNorteui";
import { globalTheme } from "./globals.css";
import {
  createAiGenerativeGradientsNorteui,
  aiGenerativeLinearNorteui,
} from "./aiGenerativeGradients";
import { withToneSurfaceDisabled } from "./toneSurfaceDisabled";
import { aiGradientNorteui } from "./aiGradientNorteui";

interface TokenLeaf {
  value: unknown;
}

type ToneTokenMap = Record<string, TokenLeaf>;

const mapToneScale = (group: ToneTokenMap) => ({
  surface: String(group.surface.value),
  surfaceHighlight: String(group["surface-highlight"].value),
  interactive: String(group.interactive.value),
  interactiveHover: String(group["interactive-hover"].value),
  interactivePressed: String(group["interactive-pressed"].value),
  textLow: String(group["text-low"].value),
  textHigh: String(group["text-high"].value),
});

const colorDict = tokens.color as Record<string, Record<string, ToneTokenMap>>;
// There is no `next-norteui-dark` palette in `@nimbus-ds/tokens` yet, so this
// theme explicitly uses the `next-dark` palette. Switch to `next-norteui-dark`
// once that palette exists.
const nextNorteuiColors = colorDict["next-dark"];
const darkColors = colorDict.dark;
const surfaceDisabled = String(darkColors.neutral["surface-disabled"].value);
// Same colors the theme assigns to `vars`: the base AI text color, the
// `next-dark` primary and the dark neutral text as the overlay.
const aiGenerativeGradients = createAiGenerativeGradientsNorteui({
  textLow: globalTheme.colors.aiGenerative.textLow,
  primaryInteractive: String(nextNorteuiColors.primary.interactive.value),
  overlay: String(darkColors.neutral["text-high"].value),
  purpleHigh: aiGradientNorteui.purpleHigh,
  purpleLight: aiGradientNorteui.purpleLight,
  pinkHigh: aiGradientNorteui.pinkHigh,
  pinkLight: aiGradientNorteui.pinkLight,
});
const darkShadows = tokens.shadow.dark.level;
const readShadow = (level: "0" | "1" | "2" | "3" | "4" | "5"): string =>
  String(darkShadows[level].value);

const nextNorteuiDarkTheme = {
  ...globalTheme,
  fontWeight: {
    ...globalTheme.fontWeight,
    title: globalTheme.fontWeight.medium,
  },
  fontSize: {
    ...globalTheme.fontSize,
    body: {
      ...globalTheme.fontSize.body,
      base: tokens.font.size["3-25"].value as string,
    },
  },
  colors: withToneSurfaceDisabled(surfaceDisabled, {
    ...globalTheme.colors,
    primary: mapToneScale(nextNorteuiColors.primary),
    success: mapToneScale(darkColors.success),
    warning: mapToneScale(darkColors.warning),
    danger: mapToneScale(darkColors.danger),
    neutral: {
      ...mapToneScale(darkColors.neutral),
      background: String(darkColors.neutral.background.value),
      surfaceDisabled: String(darkColors.neutral["surface-disabled"].value),
      textDisabled: String(darkColors.neutral["text-disabled"].value),
    },
    aiGradient: aiGradientNorteui,
  }),
  utils: {
    focus: `0 0 0 3px ${String(
      nextNorteuiColors.primary["surface-highlight"].value
    )}`,
    aiFocus: `0 0 0 3px ${globalTheme.colors.aiGenerative.surfaceHighlight}`,
  },
  shadow: {
    level: {
      0: readShadow("0"),
      1: readShadow("1"),
      2: readShadow("2"),
      3: readShadow("3"),
      4: readShadow("4"),
      5: readShadow("5"),
    },
  },
  components: {
    progressBar: {
      background: vars.colors.neutral.surfaceHighlight,
    },
    slider: {
      // Norte UI Figma: neutral.interactive track; a 2px
      // primary.surfaceDisabled ring while pressed, and
      // hover reuses the 2px neutral.interactive focus/focus-state ring. The
      // track always stays neutral.interactive; disabled goes one step darker
      // (interactiveHover) and the neutral appearance two (interactivePressed),
      // so none of them matches the track or each other. The thumb border and
      // pressed ring follow the appearance of the fill.
      track: { background: vars.colors.neutral.interactive },
      fill: {
        neutral: vars.colors.neutral.interactivePressed,
        disabledBackground: vars.colors.neutral.interactiveHover,
      },
      thumb: {
        borderColor: {
          primary: vars.colors.primary.interactive,
          success: vars.colors.success.interactive,
          warning: vars.colors.warning.interactive,
          danger: vars.colors.danger.interactive,
          neutral: vars.colors.neutral.interactivePressed,
        },
        hover: {
          boxShadow: `0 0 0 ${vars.shape.border.width[2]} ${vars.colors.neutral.interactive}`,
        },
        pressed: {
          boxShadow: {
            primary: `0 0 0 ${vars.shape.border.width[2]} ${vars.colors.primary.surfaceDisabled}`,
            success: `0 0 0 ${vars.shape.border.width[2]} ${vars.colors.success.surfaceDisabled}`,
            warning: `0 0 0 ${vars.shape.border.width[2]} ${vars.colors.warning.surfaceDisabled}`,
            danger: `0 0 0 ${vars.shape.border.width[2]} ${vars.colors.danger.surfaceDisabled}`,
            neutral: `0 0 0 ${vars.shape.border.width[2]} ${vars.colors.neutral.surfaceHighlight}`,
          },
        },
        focus: {
          boxShadow: `0 0 0 ${vars.shape.border.width[2]} ${vars.colors.neutral.interactive}`,
        },
        disabled: { borderColor: vars.colors.neutral.interactiveHover },
      },
    },
    list: {
      markerColor: vars.colors.neutral.textDisabled,
    },
    popover: {
      borderRadius: vars.shape.border.radius[2],
      // No Norte UI dark shadow design yet: keep the default Popover shadow.
      filter: globalTheme.components.popover.filter,
      padding: { base: vars.spacing[3] },
    },
    // No Norte UI dark FileUploader design yet: the Norte UI color roles on
    // the dark palette. Input keeps its default dark colors here, so the
    // borders name the colors instead of reusing components.input.
    fileUploader: {
      borderWidth: vars.shape.border.width[1],
      padding: vars.spacing[2],
      background: vars.colors.neutral.surface,
      borderColor: vars.colors.neutral.interactiveHover,
      hover: {
        background: vars.colors.primary.surface,
        borderColor: vars.colors.primary.interactiveHover,
      },
      dragging: {
        background: vars.colors.primary.surface,
        borderColor: vars.colors.primary.interactiveHover,
      },
      disabled: {
        background: vars.colors.neutral.surfaceDisabled,
        borderColor: vars.colors.neutral.interactive,
      },
      overlay: { borderWidth: vars.shape.border.width[1] },
    },
    thumbnail: globalTheme.components.thumbnail,
    divider: {
      color: vars.colors.neutral.interactive,
    },
    // Norte UI dark keeps the base AI colors, whose glow is already light.
    button: buttonNorteui(vars.colors.aiGenerative.interactiveHover, "surface"),
    // No Norte UI dark Tag design yet: keep the default Tag look.
    tag: globalTheme.components.tag,
    // No Norte UI dark Chip design yet: keep the default Chip look.
    chip: globalTheme.components.chip,
    // No Norte UI dark Link design yet: keep the default neutral Link hover.
    link: globalTheme.components.link,
    // No Norte UI dark Input colors yet: keep the default Input colors with the
    // Norte UI measurements (28px total height, 6px radius).
    input: {
      ...globalTheme.components.input,
      height: "1.625rem",
      padding: `${vars.spacing[1]} ${vars.spacing[2]}`,
      borderRadius: vars.shape.border.radius.base,
      skeleton: {
        height: "1.75rem",
        borderRadius: vars.shape.border.radius.base,
      },
    },
    // No Norte UI dark Select colors yet: keep the default Select colors and
    // focus with the Norte UI measurements (28px medium, 24px small).
    select: {
      ...globalTheme.components.select,
      medium: {
        height: "1.75rem",
        paddingY: vars.spacing[1],
        borderRadius: vars.components.input.borderRadius,
      },
      small: {
        height: "1.5rem",
        paddingY: vars.spacing["0-5"],
        borderRadius: vars.components.input.borderRadius,
      },
      skeleton: {
        medium: vars.components.input.skeleton,
        small: {
          height: "1.5rem",
          borderRadius: vars.components.input.borderRadius,
        },
      },
    },
    // No Norte UI dark Textarea colors yet: keep the default colors and focus
    // with the Norte UI padding, line height and radius.
    textarea: {
      ...globalTheme.components.textarea,
      paddingY: vars.spacing["1-5"],
      paddingX: vars.spacing[2],
      lineHeight: vars.lineWeight.body.base,
      skeleton: {
        height: "3.375rem",
        borderRadius: vars.components.input.borderRadius,
      },
    },
    // No Norte UI dark Checkbox, Radio or Toggle colors yet: keep the default
    // colors with the Norte UI caption label.
    checkbox: {
      ...globalTheme.components.checkbox,
      label: { fontSize: vars.fontSize.body.caption },
    },
    radio: {
      ...globalTheme.components.radio,
      label: { fontSize: vars.fontSize.body.caption },
    },
    toggle: {
      ...globalTheme.components.toggle,
      label: { fontSize: vars.fontSize.body.caption },
    },
    // No Norte UI dark Badge design yet: keep the default Badge look.
    // Readable ai-generative contrast on dark surfaces; rest of Badge is the default look.
    badge: {
      ...globalTheme.components.badge,
      surface: {
        ...globalTheme.components.badge.surface,
        aiGenerative: {
          ...globalTheme.components.badge.surface.aiGenerative,
          // Dark surfaces need a light label over the ai-generative fill.
          color: vars.colors.neutral.textHigh,
        },
      },
      light: {
        ...globalTheme.components.badge.light,
        aiGenerative: {
          ...globalTheme.components.badge.light.aiGenerative,
          color: vars.colors.aiGenerative.surfaceHighlight,
        },
      },
    },
    // No Norte UI dark Toast design yet: Norte UI shape, default colors and shadow.
    toast: {
      ...globalTheme.components.toast,
      borderRadius: vars.shape.border.radius.full,
      gap: vars.spacing["1-5"],
      paddingInlineEnd: vars.spacing[3],
    },
  },
  gradients: {
    aiGenerative: aiGenerativeGradients,
    aiGenerativeLinear: aiGenerativeLinearNorteui,
  },
};

export const variables = createTheme(vars, nextNorteuiDarkTheme);

export default variables;
