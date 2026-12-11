// Utility function to join class names, filtering out empty strings
export const joinClassNames = (
  ...classNames: (string | false | undefined)[]
): string => classNames.filter(Boolean).join(" ");

export enum StepperItemState {
  STARTED = "started",
  COMPLETED = "completed",
  SELECTED = "selected",
  PENDING = "pending",
}

/**
 * True only for the Norte UI themes. Compares exact theme names: `next` and
 * `next-dark` must keep the current Stepper.
 */
export const isNorteUiTheme = (currentTheme?: string): boolean =>
  currentTheme === "next-norteui" || currentTheme === "next-norteui-dark";
