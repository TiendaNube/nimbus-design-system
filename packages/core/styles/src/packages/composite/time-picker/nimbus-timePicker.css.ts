import { style, styleVariants } from "@vanilla-extract/css";
import { varsThemeBase } from "../../../themes";

const PANEL_HEIGHT = "160px";
const ITEM_HEIGHT = varsThemeBase.spacing[8];

/* -------------------------------------------------------------------------------------------------
 * Style - Panel
 * -----------------------------------------------------------------------------------------------*/

const panel = style({
  display: "flex",
  flexDirection: "row",
  backgroundColor: varsThemeBase.colors.neutral.background,
  borderRadius: varsThemeBase.shape.border.radius[2],
  boxShadow: varsThemeBase.components.timePicker.panel.boxShadow,
  padding: varsThemeBase.components.timePicker.panel.padding,
  gap: varsThemeBase.spacing[1],
  boxSizing: "border-box",
  zIndex: varsThemeBase.zIndex[800],
});

const panelDropdown = style({
  padding: varsThemeBase.spacing[1],
});

/* -------------------------------------------------------------------------------------------------
 * Style - Buttons
 * -----------------------------------------------------------------------------------------------*/

const buttonBase = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: varsThemeBase.components.timePicker.option.minWidth,
  padding: varsThemeBase.components.timePicker.option.padding,
  fontFamily: varsThemeBase.fontFamily.sans,
  fontSize: varsThemeBase.components.timePicker.option.fontSize,
  fontWeight: varsThemeBase.fontWeight.regular,
  height: ITEM_HEIGHT,
});

/* -------------------------------------------------------------------------------------------------
 * Style - Column (Scroll Mode)
 * -----------------------------------------------------------------------------------------------*/

const column = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: varsThemeBase.components.timePicker.column.gap,
  height: varsThemeBase.components.timePicker.column.height,
});

const columnLabel = style({
  padding: `${varsThemeBase.spacing[1]} ${varsThemeBase.spacing[2]}`,
  fontFamily: varsThemeBase.fontFamily.sans,
  fontSize: varsThemeBase.fontSize.body.caption,
  fontWeight: varsThemeBase.fontWeight.medium,
  color: varsThemeBase.colors.neutral.textLow,
  backgroundColor: varsThemeBase.colors.neutral.background,
  textAlign: "center",
});

/* -------------------------------------------------------------------------------------------------
 * Style - Option (Time Items)
 * -----------------------------------------------------------------------------------------------*/

const optionBase = style([
  buttonBase,
  {
    borderRadius: varsThemeBase.shape.border.radius[1],
    scrollSnapAlign: "center",
    cursor: "pointer",
    transition: `background-color ${varsThemeBase.motion.speed.fast} ease, color ${varsThemeBase.motion.speed.fast} ease`,
    userSelect: "none",
    boxSizing: "border-box",
    border: "none",
    outline: "none",
    selectors: {
      "&:focus-visible": {
        boxShadow: varsThemeBase.utils.focus,
      },
    },
  },
]);

const optionState = styleVariants({
  default: [
    optionBase,
    {
      backgroundColor: "transparent",
      color: varsThemeBase.components.timePicker.option.color,
      selectors: {
        "&:hover": {
          backgroundColor: varsThemeBase.components.timePicker.option.hover.backgroundColor,
          color: varsThemeBase.components.timePicker.option.hover.color,
        },
        "&:active": {
          backgroundColor: varsThemeBase.colors.neutral.surfaceHighlight,
        },
      },
    },
  ],
  current: [
    optionBase,
    {
      backgroundColor: varsThemeBase.components.timePicker.option.current.backgroundColor,
      border: `${varsThemeBase.shape.border.width[1]} solid ${varsThemeBase.components.timePicker.option.current.borderColor}`,
      color: varsThemeBase.colors.neutral.textHigh,
      selectors: {
        "&:hover": {
          backgroundColor: varsThemeBase.components.timePicker.option.current.hoverBackgroundColor,
        },
      },
    },
  ],
  selected: [
    optionBase,
    {
      backgroundColor: varsThemeBase.colors.primary.interactive,
      color: varsThemeBase.colors.neutral.background,
      fontWeight: varsThemeBase.components.timePicker.option.selected.fontWeight,
      cursor: varsThemeBase.components.timePicker.option.selected.cursor,
      selectors: {
        "&:hover": {
          backgroundColor:
            varsThemeBase.components.timePicker.option.selected
              .hoverBackgroundColor,
        },
        "&:active": {
          backgroundColor:
            varsThemeBase.components.timePicker.option.selected
              .pressedBackgroundColor,
        },
      },
    },
  ],
  disabled: [
    optionBase,
    {
      backgroundColor: "transparent",
      color: varsThemeBase.colors.neutral.textDisabled,
      cursor: "default",
      selectors: {
        "&:hover": {
          backgroundColor: "transparent",
        },
      },
    },
  ],
});

/* -------------------------------------------------------------------------------------------------
 * Style - Dropdown List (Dropdown Mode)
 * -----------------------------------------------------------------------------------------------*/

const dropdownList = style({
  display: "flex",
  flexDirection: "column",
});

/* -------------------------------------------------------------------------------------------------
 * Style - AM/PM Toggle
 * -----------------------------------------------------------------------------------------------*/

const ampmContainer = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: varsThemeBase.components.timePicker.column.gap,
  height: varsThemeBase.components.timePicker.column.height,
});

/* -------------------------------------------------------------------------------------------------
 * Style - Divider
 * -----------------------------------------------------------------------------------------------*/

const divider = style({
  alignContent: "center",
  ":after": {
    content: ":",
    display: varsThemeBase.components.timePicker.divider.display,
    margin: `${varsThemeBase.spacing[2]} 0`,
  },
});

/* -------------------------------------------------------------------------------------------------
 * Style - Gradient Overlays (for scroll indication)
 * -----------------------------------------------------------------------------------------------*/

const gradientOverlay = style({
  position: "absolute",
  left: 0,
  right: 0,
  height: varsThemeBase.spacing[6],
  pointerEvents: "none",
  zIndex: varsThemeBase.zIndex[100],
});

const gradientPosition = styleVariants({
  top: [
    gradientOverlay,
    {
      top: 0,
      background: `linear-gradient(to bottom, ${varsThemeBase.colors.neutral.background}, transparent)`,
    },
  ],
  bottom: [
    gradientOverlay,
    {
      bottom: 0,
      background: `linear-gradient(to top, ${varsThemeBase.colors.neutral.background}, transparent)`,
    },
  ],
});

/* -------------------------------------------------------------------------------------------------
 * Style - Column Wrapper (with gradients)
 * -----------------------------------------------------------------------------------------------*/

const columnWrapper = style({
  display: "flex",
  flexDirection: "column",
  height: varsThemeBase.components.timePicker.column.height,
});

// The dropdown mode has no Norte UI design yet: it keeps the panel height.
const dropdownColumnWrapper = style([
  columnWrapper,
  {
    height: PANEL_HEIGHT,
  },
]);

/* -------------------------------------------------------------------------------------------------
 * Style - Dropdown Wrapper
 * -----------------------------------------------------------------------------------------------*/

const dropdownWrapper = style({
  display: "flex",
  flexDirection: "column",
  height: PANEL_HEIGHT,
  minWidth: "100px",
  overflowY: "auto",
});

const dropdownScrollContainer = style({
  position: "relative",
  display: "flex",
  flexDirection: "row",
  height: PANEL_HEIGHT,
  overflowY: "auto",
  gap: varsThemeBase.spacing[1],
  scrollbarWidth: "thin",
  scrollbarColor: `${varsThemeBase.colors.neutral.surfaceHighlight} transparent`,
});

const dropdownAmPm = style({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  height: PANEL_HEIGHT,
});

/* -------------------------------------------------------------------------------------------------
 * Style - Dropdown Columns Wrapper
 * -----------------------------------------------------------------------------------------------*/

const dropdownColumnsWrapper = style({
  position: "relative",
  display: "flex",
  flex: 1,
});

/* -------------------------------------------------------------------------------------------------
 * Style - Scroll Pane Item Wrapper
 * -----------------------------------------------------------------------------------------------*/

const scrollPaneItemWrapper = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

/* -------------------------------------------------------------------------------------------------
 * Style - Input Cursor
 * -----------------------------------------------------------------------------------------------*/

const inputCursor = styleVariants({
  enabled: {
    cursor: "pointer",
  },
  disabled: {
    cursor: "default",
  },
});

/* -------------------------------------------------------------------------------------------------
 * Export
 * -----------------------------------------------------------------------------------------------*/

export const timePickerStyles = {
  classnames: {
    panel,
    panelDropdown,
    column,
    columnLabel,
    columnWrapper,
    dropdownColumnWrapper,
    dropdownWrapper,
    dropdownScrollContainer,
    dropdownAmPm,
    dropdownColumnsWrapper,
    scrollPaneItemWrapper,
    inputCursor,
    optionState,
    dropdownList,
    ampmContainer,
    divider,
    gradientPosition,
  },
  ITEM_HEIGHT,
};
