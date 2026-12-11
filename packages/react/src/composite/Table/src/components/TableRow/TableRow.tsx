import React, { useMemo } from "react";
import { table, useTheme } from "@nimbus-ds/styles";

import { type TableRowProps } from "./tableRow.types";

type RowBackgroundColor = NonNullable<TableRowProps["backgroundColor"]>;

const defaultBackgroundColor: RowBackgroundColor = {
  rest: "neutral-background",
  active: "primary-surface",
  hover: "neutral-surface",
};

/** Norte UI keeps every row state neutral: the pressed row is not primary. */
const norteUiActive = "neutral-surfaceDisabled";

const norteUiBackgroundColor: RowBackgroundColor = {
  ...defaultBackgroundColor,
  active: norteUiActive,
};

/**
 * The row background for the current theme. Without the prop, each theme uses its default. In
 * Norte UI a background given per state without a pressed color gets the neutral pressed one; a
 * single color for every state, or an explicit pressed color, is kept as given.
 */
const resolveBackgroundColor = (
  backgroundColor: TableRowProps["backgroundColor"],
  isNorteUi: boolean
): RowBackgroundColor => {
  if (backgroundColor === undefined) {
    return isNorteUi ? norteUiBackgroundColor : defaultBackgroundColor;
  }
  if (
    isNorteUi &&
    typeof backgroundColor === "object" &&
    backgroundColor.active === undefined
  ) {
    return { ...backgroundColor, active: norteUiActive };
  }
  return backgroundColor;
};

const TableRow: React.FC<TableRowProps> = ({
  className,
  style: _style,
  children,
  id,
  onClick,
  backgroundColor: backgroundColorProp,
  ...rest
}: TableRowProps) => {
  const { currentTheme } = useTheme();
  const isNorteUi =
    currentTheme === "next-norteui" || currentTheme === "next-norteui-dark";
  const backgroundColor = useMemo(
    () => resolveBackgroundColor(backgroundColorProp, isNorteUi),
    [backgroundColorProp, isNorteUi]
  );

  const {
    className: classNameStyles,
    style,
    otherProps,
  } = table.sprinkle({
    ...(rest as Parameters<typeof table.sprinkle>[0]),
    backgroundColor,
  });

  const rowStyle = useMemo(() => {
    const bgProps = table.properties.backgroundColor;
    type BgColorKey = keyof typeof bgProps;

    const isStringBg = typeof backgroundColor === "string";
    const restKey = isStringBg ? backgroundColor : backgroundColor?.rest;
    const hoverKey = isStringBg ? undefined : backgroundColor?.hover;
    const activeKey = isStringBg ? undefined : backgroundColor?.active;

    const getBgValue = (key: string | undefined): string | undefined =>
      key && key in bgProps ? bgProps[key as BgColorKey] : undefined;

    const cssVars: Record<string, string> = {};
    const restBg = getBgValue(restKey);
    const hoverBg = getBgValue(hoverKey);
    const activeBg = getBgValue(activeKey);

    if (restBg) cssVars["--nimbus-table-row-bg"] = restBg;
    if (hoverBg) cssVars["--nimbus-table-row-bg-hover"] = hoverBg;
    if (activeBg) cssVars["--nimbus-table-row-bg-active"] = activeBg;

    return Object.keys(cssVars).length > 0
      ? ({ ...style, ...cssVars } as React.CSSProperties)
      : style;
  }, [style, backgroundColor]);

  return (
    <tr
      className={[className, table.classnames.container__row, classNameStyles]
        .filter(Boolean)
        .join(" ")}
      style={rowStyle}
      {...otherProps}
      id={id}
      onClick={onClick}
    >
      {children}
    </tr>
  );
};

export { TableRow };
