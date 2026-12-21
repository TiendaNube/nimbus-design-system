import { vars } from "./contract.css";
import { globalTheme } from "./globals.css";

/**
 * Avatar values for next-norteui and next-norteui-dark: the same sizes, badge
 * and color roles as the other themes, resolved to the Norte UI palette.
 * Neutral uses interactiveHover: the transparent Button goes through
 * surfaceHighlight on hover and interactive when pressed, so the circle needs
 * the next step to stay visible inside it in every state.
 */
export const avatarNorteui = {
  ...globalTheme.components.avatar,
  neutral: {
    ...globalTheme.components.avatar.neutral,
    background: vars.colors.neutral.interactiveHover
  }
};

/**
 * next-norteui-dark: primary initials and icons use primary.textLow, because
 * primary.interactive on primary.surface stays under 4.5:1 there.
 */
export const avatarNorteuiDark = {
  ...avatarNorteui,
  primary: {
    ...avatarNorteui.primary,
    color: vars.colors.primary.textLow
  }
};
