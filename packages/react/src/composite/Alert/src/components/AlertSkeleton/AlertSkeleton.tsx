import React from "react";

import { Skeleton } from "@nimbus-ds/skeleton";
import { themeVars } from "@nimbus-ds/styles";
import { type AlertSkeletonProps } from "./alertSkeleton.types";
import { getSkeletonSize } from "./alertSkeleton.definitions";

const skeleton = getSkeletonSize(themeVars);

const AlertSkeleton: React.FC<AlertSkeletonProps> = ({
  className,
  width,
  height,
  "data-testid": dataTestId,
}) => (
  <Skeleton
    className={className}
    width={width ?? "100%"}
    height={height ?? skeleton.height}
    borderRadius={skeleton.borderRadius}
    data-testid={dataTestId}
  />
);

export { AlertSkeleton };
