type SkeletonSize = { height: string; borderRadius: string };

type ThemeVarsWithAlert = {
  components?: { alert?: { skeleton?: SkeletonSize } };
};

/**
 * Height and border radius of Alert.Skeleton, from the theme. Falls back to
 * the previous size (4.875rem / 0.5rem) if an older @nimbus-ds/styles without
 * `components.alert` is installed (for example, an Alert RC published alone),
 * or one so old that it does not export the theme variables at all.
 */
export const getSkeletonSize = (vars?: ThemeVarsWithAlert): SkeletonSize => {
  const skeleton = vars?.components?.alert?.skeleton;
  return {
    height: skeleton?.height ?? "4.875rem",
    borderRadius: skeleton?.borderRadius ?? "0.5rem",
  };
};
