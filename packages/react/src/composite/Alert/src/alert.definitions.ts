import {
  InfoCircleIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
} from "@nimbus-ds/icons";

export const alertVariants = {
  neutral: {
    icon: InfoCircleIcon,
    role: "status",
  },
  primary: {
    icon: InfoCircleIcon,
    role: "status",
  },
  success: {
    icon: CheckCircleIcon,
    role: "status",
  },
  warning: {
    icon: ExclamationCircleIcon,
    role: "alert",
  },
  danger: {
    icon: ExclamationTriangleIcon,
    role: "alert",
  },
};

/**
 * True only for the Norte UI themes. Compares exact theme names: `next` and
 * `next-dark` must keep the current Alert.
 */
export const isNorteUiTheme = (currentTheme?: string): boolean =>
  currentTheme === "next-norteui" || currentTheme === "next-norteui-dark";
