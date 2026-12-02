import React from "react";

import { Skeleton } from "@nimbus-ds/skeleton";
import { themeVars } from "@nimbus-ds/styles";
import { type AlertSkeletonProps } from "./alertSkeleton.types";

// The optional access keeps the previous size (4.875rem / 0.5rem) if an older
// @nimbus-ds/styles without `components.alert` is installed (for example, an
// Alert RC published alone).
const skeleton = (
  themeVars as {
    components?: { alert?: typeof themeVars.components.alert };
  }
).components?.alert?.skeleton;

const AlertSkeleton: React.FC<AlertSkeletonProps> = ({
  className,
  width,
  height,
  "data-testid": dataTestId,
}) => (
  <Skeleton
    className={className}
    width={width ?? "100%"}
    height={height ?? skeleton?.height ?? "4.875rem"}
    borderRadius={skeleton?.borderRadius ?? "0.5rem"}
    data-testid={dataTestId}
  />
);

export { AlertSkeleton };
