import React from "react";
import { Skeleton } from "@nimbus-ds/skeleton";
import { themeVars } from "@nimbus-ds/styles";
import { type SegmentedControlButtonSkeletonProps } from "./SegmentedControlButtonSkeleton.types";

// The optional access keeps the previous size (2rem / 0.5rem) if an older
// @nimbus-ds/styles without `components.segmentedControl` is installed.
const skeleton = (
  themeVars as {
    components?: {
      segmentedControl?: typeof themeVars.components.segmentedControl;
    };
  }
).components?.segmentedControl?.skeleton;

/**
 * Skeleton loader for SegmentedControlButton component
 * @component
 * @example
 * <SegmentedControlButtonSkeleton width="100px" height="40px" />
 */
const SegmentedControlButtonSkeleton: React.FC<
  SegmentedControlButtonSkeletonProps
> = ({ width = "100%", height = skeleton?.height ?? "2rem", ...props }) => (
  <Skeleton
    width={width}
    height={height}
    borderRadius={skeleton?.borderRadius ?? "0.5rem"}
    {...props}
  />
);

export { SegmentedControlButtonSkeleton };
